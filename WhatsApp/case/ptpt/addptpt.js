/*  
  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

  Mohon Untuk Tidak Menghapus Watermark Di Dalam Kode Ini
*/

import fs from "fs";
import path from "path";

export const info = {
  name: "addptpt",
  menu: ["addptpt"],
  case: ["addptpt", "isiptpt"],
  description: "Menambahkan pemain ke dalam slot PTPT",
  hidden: false,
  owner: false,
  premium: false,
  group: true,
  private: false,
  admin: false,
  botAdmin: false,
  allowPrivate: false,
};

export default async function handler(leni) {
  const { command, q, lenwyreply } = leni;

  const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "ptpt.json");

  // Inisialisasi file JSON jika belum ada (20 slot kosong)
  if (!fs.existsSync(dbPath)) {
    const emptySlots = Array(20).fill("");
    fs.writeFileSync(dbPath, JSON.stringify(emptySlots, null, 2));
  }

  if (!q) return lenwyreply(`⚠️ Format salah!\nContoh: *.${command} username* atau *.${command} username --lunas*`);

  try {
    let slots = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    
    // Cek apakah ada parameter lunas
    let isLunas = q.includes("--lunas");
    let username = q.replace("--lunas", "").trim();

    // Cari indeks slot yang masih kosong
    const emptyIndex = slots.findIndex(slot => slot === "");

    if (emptyIndex === -1) {
      return lenwyreply("❌ Maaf, semua slot PTPT (20/20) sudah penuh!");
    }

    // Masukkan ke slot
    slots[emptyIndex] = `${username}${isLunas ? "✅" : ""}`;
    fs.writeFileSync(dbPath, JSON.stringify(slots, null, 2));

    await lenwyreply(`✅ Berhasil menambahkan *${username}* ke dalam slot nomor ${emptyIndex + 1}.`);
  } catch (error) {
    console.error(error);
    return lenwyreply("❌ Terjadi kesalahan saat menyimpan data.");
  }
}