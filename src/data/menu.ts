import nasgor from "@/assets/menu-nasgor.jpg";
import mieayam from "@/assets/menu-mieayam.jpg";
import geprek from "@/assets/menu-geprek.jpg";
import esteh from "@/assets/menu-esteh.jpg";
import gorengan from "@/assets/menu-gorengan.jpg";
import bakso from "@/assets/menu-bakso.jpg";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  toko: string;
  tokoId: string;
  category: "Makanan" | "Minuman" | "Snack";
  rating: number;
  desc: string;
};

export const tokoList = [
  { id: "t1", name: "Warung Bu Tini", desc: "Masakan rumahan favorit mahasiswa", emoji: "🍳" },
  { id: "t2", name: "Mie Ayam Pak Joko", desc: "Mie ayam legendaris UIKA", emoji: "🍜" },
  { id: "t3", name: "Geprek Bensu Mini", desc: "Ayam geprek pedas nampol", emoji: "🌶️" },
  { id: "t4", name: "Kios Minuman Segar", desc: "Es teh, kopi, jus segar", emoji: "🥤" },
  { id: "t5", name: "Bakso Mas Bro", desc: "Bakso urat & bakso telur", emoji: "🍲" },
];

export const menuItems: MenuItem[] = [
  { id: "m1", name: "Nasi Goreng Spesial", price: 18000, image: nasgor, toko: "Warung Bu Tini", tokoId: "t1", category: "Makanan", rating: 4.8, desc: "Nasi goreng dengan telur mata sapi, ayam suwir, dan kerupuk." },
  { id: "m2", name: "Mie Ayam Bakso", price: 15000, image: mieayam, toko: "Mie Ayam Pak Joko", tokoId: "t2", category: "Makanan", rating: 4.9, desc: "Mie ayam dengan tambahan bakso sapi dan pangsit." },
  { id: "m3", name: "Ayam Geprek Sambal Matah", price: 20000, image: geprek, toko: "Geprek Bensu Mini", tokoId: "t3", category: "Makanan", rating: 4.7, desc: "Ayam crispy digeprek dengan sambal matah segar." },
  { id: "m4", name: "Es Teh Manis Jumbo", price: 5000, image: esteh, toko: "Kios Minuman Segar", tokoId: "t4", category: "Minuman", rating: 4.6, desc: "Es teh manis ukuran jumbo, segar di siang hari." },
  { id: "m5", name: "Gorengan Mix (5pcs)", price: 7000, image: gorengan, toko: "Warung Bu Tini", tokoId: "t1", category: "Snack", rating: 4.5, desc: "Tahu, tempe, bakwan, pisang molen, risol." },
  { id: "m6", name: "Bakso Urat Komplit", price: 17000, image: bakso, toko: "Bakso Mas Bro", tokoId: "t5", category: "Makanan", rating: 4.8, desc: "Bakso urat dengan mie, bihun, tahu, dan pangsit." },
  { id: "m7", name: "Nasi Ayam Goreng", price: 16000, image: geprek, toko: "Warung Bu Tini", tokoId: "t1", category: "Makanan", rating: 4.6, desc: "Nasi putih dengan ayam goreng, lalapan, dan sambal." },
  { id: "m8", name: "Es Jeruk Peras", price: 6000, image: esteh, toko: "Kios Minuman Segar", tokoId: "t4", category: "Minuman", rating: 4.7, desc: "Es jeruk peras asli tanpa pengawet." },
];
