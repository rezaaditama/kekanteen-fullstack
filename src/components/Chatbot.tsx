import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, MessageCircle, Plus, Send, Trash2, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";

type Thread = { id: string; title: string; updated_at: string };
type Msg = { id: string; role: "user" | "assistant" | "system"; content: string };

export const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // auth bootstrap
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserId(session?.user.id ?? null);
    });
    supabase.auth.getSession().then(({ data }) => setUserId(data.session?.user.id ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  // load threads
  useEffect(() => {
    if (!userId || !open) return;
    supabase.from("chat_threads").select("id,title,updated_at").order("updated_at", { ascending: false }).then(({ data }) => {
      setThreads(data ?? []);
      if (!activeId && data && data.length > 0) setActiveId(data[0].id);
    });
  }, [userId, open]);

  // load messages
  useEffect(() => {
    if (!activeId) { setMessages([]); return; }
    supabase.from("chat_messages").select("id,role,content").eq("thread_id", activeId).order("created_at", { ascending: true })
      .then(({ data }) => setMessages((data as Msg[]) ?? []));
  }, [activeId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  const newThread = async () => {
    if (!userId) return;
    const { data, error } = await supabase.from("chat_threads").insert({ user_id: userId, title: "Percakapan baru" }).select().single();
    if (error) return toast.error(error.message);
    setThreads((t) => [data as Thread, ...t]);
    setActiveId(data!.id);
    setMessages([]);
  };

  const deleteThread = async (id: string) => {
    await supabase.from("chat_threads").delete().eq("id", id);
    setThreads((t) => t.filter((x) => x.id !== id));
    if (activeId === id) { setActiveId(null); setMessages([]); }
  };

  const send = async () => {
    const text = input.trim();
    if (!text || sending || !userId) return;
    let tid = activeId;
    if (!tid) {
      const { data } = await supabase.from("chat_threads").insert({ user_id: userId, title: "Percakapan baru" }).select().single();
      tid = data!.id;
      setActiveId(tid);
      setThreads((t) => [data as Thread, ...t]);
    }
    setInput("");
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", content: text }]);
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke("chatbot", { body: { threadId: tid, message: text } });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: data.reply }]);
      // refresh thread title if it was the first message
      supabase.from("chat_threads").select("id,title,updated_at").order("updated_at", { ascending: false }).then(({ data }) => setThreads(data ?? []));
    } catch (e: any) {
      toast.error(e.message ?? "Gagal mengirim pesan");
      setMessages((m) => m.slice(0, -1));
      setInput(text);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-soft hover:scale-105 transition-base flex items-center justify-center"
        aria-label="Buka chatbot"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[680px] h-[70vh] sm:h-[560px] rounded-2xl border border-border bg-card shadow-soft flex overflow-hidden">
          {!userId ? (
            <LoginPrompt />
          ) : (
            <>
              {/* Threads sidebar */}
              <aside className="hidden sm:flex flex-col w-52 border-r border-border bg-muted/30">
                <div className="p-3 border-b border-border">
                  <Button size="sm" className="w-full" onClick={newThread}><Plus className="h-4 w-4" /> Baru</Button>
                </div>
                <ScrollArea className="flex-1">
                  <div className="p-2 flex flex-col gap-1">
                    {threads.length === 0 && <p className="text-xs text-muted-foreground p-2">Belum ada percakapan.</p>}
                    {threads.map((t) => (
                      <div key={t.id} className={`group flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm cursor-pointer ${activeId === t.id ? "bg-primary-soft text-primary" : "hover:bg-muted"}`}>
                        <button onClick={() => setActiveId(t.id)} className="flex-1 truncate text-left">{t.title}</button>
                        <button onClick={() => deleteThread(t.id)} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-destructive" aria-label="Hapus">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="p-2 border-t border-border">
                  <Button size="sm" variant="ghost" className="w-full text-xs" onClick={() => supabase.auth.signOut()}>Keluar chat</Button>
                </div>
              </aside>

              {/* Chat panel */}
              <div className="flex-1 flex flex-col min-w-0">
                <header className="px-4 py-3 border-b border-border flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary-soft text-primary flex items-center justify-center"><Bot className="h-4 w-4" /></div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm">MinTin</p>
                    <p className="text-[11px] text-muted-foreground">Asisten ke.kantin</p>
                  </div>
                  <Button size="sm" variant="outline" className="ml-auto sm:hidden" onClick={newThread}><Plus className="h-3.5 w-3.5" /></Button>
                </header>

                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.length === 0 && (
                    <div className="text-center py-8">
                      <div className="h-12 w-12 mx-auto rounded-full bg-primary-soft text-primary flex items-center justify-center mb-3"><Bot className="h-6 w-6" /></div>
                      <p className="text-sm font-medium">Halo! Aku MinTin 👋</p>
                      <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">Tanya aja menu, rekomendasi, atau cara pesan di ke.kantin.</p>
                      <div className="flex flex-wrap gap-2 justify-center mt-4">
                        {["Rekomendasi makan siang di bawah 20rb", "Menu pedas apa aja?", "Cara pesan gimana?"].map((s) => (
                          <button key={s} onClick={() => setInput(s)} className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-secondary">{s}</button>
                        ))}
                      </div>
                    </div>
                  )}
                  {messages.map((m) => (
                    <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                        {m.role === "assistant" ? (
                          <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1">
                            <ReactMarkdown>{m.content}</ReactMarkdown>
                          </div>
                        ) : m.content}
                      </div>
                    </div>
                  ))}
                  {sending && (
                    <div className="flex justify-start"><div className="bg-muted rounded-2xl px-3.5 py-2 text-sm flex items-center gap-2"><Loader2 className="h-3.5 w-3.5 animate-spin" /> MinTin sedang mengetik...</div></div>
                  )}
                </div>

                <form onSubmit={(e) => { e.preventDefault(); send(); }} className="border-t border-border p-3 flex gap-2">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                    placeholder="Tanya apa aja seputar ke.kantin..."
                    className="min-h-[40px] max-h-32 resize-none"
                    rows={1}
                  />
                  <Button type="submit" size="icon" disabled={sending || !input.trim()}>
                    {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  </Button>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

const LoginPrompt = () => (
  <div className="flex-1 p-6 flex flex-col justify-center items-center text-center">
    <div className="h-12 w-12 mx-auto rounded-full bg-primary-soft text-primary flex items-center justify-center mb-3"><Bot className="h-6 w-6" /></div>
    <h3 className="font-bold">Masuk dulu untuk ngobrol dengan MinTin</h3>
    <p className="text-xs text-muted-foreground mt-1 max-w-xs">Riwayat percakapanmu akan tersimpan otomatis setelah kamu masuk.</p>
    <Button asChild className="mt-4"><Link to="/login">Masuk sekarang</Link></Button>
  </div>
);