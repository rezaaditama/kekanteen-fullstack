// @ts-nocheck
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';

const MENU_CONTEXT = `Daftar toko & menu ke.kantin (kantin UIKA):
- Warung Bu Tini (masakan rumahan): Nasi Goreng Spesial Rp18.000, Gorengan Mix 5pcs Rp7.000, Nasi Ayam Goreng Rp16.000.
- Mie Ayam Pak Joko: Mie Ayam Bakso Rp15.000.
- Geprek Bensu Mini: Ayam Geprek Sambal Matah Rp20.000.
- Kios Minuman Segar: Es Teh Manis Jumbo Rp5.000, Es Jeruk Peras Rp6.000.
- Bakso Mas Bro: Bakso Urat Komplit Rp17.000.`;

const SYSTEM_PROMPT = `Kamu adalah "MinTin", asisten AI resmi aplikasi ke.kantin (kantin kampus UIKA).
Tugasmu: bantu pembeli memilih menu, jelaskan toko, beri rekomendasi sesuai selera/budget, jawab FAQ alur pesan (Pesan → Bayar → Disiapkan → Siap Ambil), dan bantu jika ada masalah pesanan.
Gunakan Bahasa Indonesia yang ramah, singkat, dan to-the-point. Format harga dengan "Rp" titik ribuan.
Jika user nanya menu/toko, jawab berdasarkan data berikut. Jangan mengarang menu yang tidak ada.

${MENU_CONTEXT}`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } },
    );
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    const { threadId, message } = await req.json();
    if (!threadId || !message || typeof message !== 'string') {
      return new Response(JSON.stringify({ error: 'threadId dan message wajib' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // verify thread ownership
    const { data: thread, error: threadErr } = await supabase.from('chat_threads').select('id, title').eq('id', threadId).maybeSingle();
    if (threadErr || !thread) return new Response(JSON.stringify({ error: 'Thread tidak ditemukan' }), { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // load last 20 messages
    const { data: history } = await supabase
      .from('chat_messages').select('role, content')
      .eq('thread_id', threadId).order('created_at', { ascending: true }).limit(20);

    // save user message
    await supabase.from('chat_messages').insert({ thread_id: threadId, user_id: user.id, role: 'user', content: message });

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...(history ?? []).map((m: any) => ({ role: m.role, content: m.content })),
      { role: 'user', content: message },
    ];

    const aiRes = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${Deno.env.get('LOVABLE_API_KEY')}`,
      },
      body: JSON.stringify({ model: 'google/gemini-2.5-flash', messages }),
    });

    if (!aiRes.ok) {
      const text = await aiRes.text();
      if (aiRes.status === 429) return new Response(JSON.stringify({ error: 'Terlalu banyak permintaan, coba lagi sebentar.' }), { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      if (aiRes.status === 402) return new Response(JSON.stringify({ error: 'Kredit AI habis. Hubungi admin.' }), { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      return new Response(JSON.stringify({ error: 'AI error', detail: text }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const aiJson = await aiRes.json();
    const reply: string = aiJson.choices?.[0]?.message?.content ?? 'Maaf, tidak ada jawaban.';

    await supabase.from('chat_messages').insert({ thread_id: threadId, user_id: user.id, role: 'assistant', content: reply });

    // auto-title from first user message
    if (thread.title === 'Percakapan baru') {
      const title = message.slice(0, 50);
      await supabase.from('chat_threads').update({ title, updated_at: new Date().toISOString() }).eq('id', threadId);
    } else {
      await supabase.from('chat_threads').update({ updated_at: new Date().toISOString() }).eq('id', threadId);
    }

    return new Response(JSON.stringify({ reply }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});