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
  name: "listptpt",
  menu: ["listptpt"],
  case: ["listptpt", "ptpt"],
  description: "Menampilkan layout list slot PTPT saat ini",
  hidden: false,
  owner: false,
  premium: false,
  group: true,
  private: false,
  admin: false, // Diubah ke false agar seluruh member group bisa cek list slot
  botAdmin: false,
  allowPrivate: false,
};

export default async function handler(leni) {
  const { lenwyreply } = leni;

  const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "ptpt.json");

  // Jika file belum ada, set 20 slot kosong secara default
  if (!fs.existsSync(dbPath)) {
    const emptySlots = Array(20).fill("");
    fs.writeFileSync(dbPath, JSON.stringify(emptySlots, null, 2));
  }

  try {
    const slots = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

    // 1. Bagian Atas Template
    let caption = `🎮 *PTPT X8 24jam MINGGU 21 juni 2026* 🎮\n`;
    caption += `💰 Harga:  17k/akun\n\n`;
    caption += `Cara list (.addptpt usernamemu)\n\n`;
    caption += `✨ *SLOT PEMAIN:* ✨\n`;

    // 2. Loop Mengisi Slot 1 sampai 20 secara dinamis
    slots.forEach((player, index) => {
      // Menambahkan spasi tambahan untuk angka satuan (1-9) agar lurus sejajar rapi dengan puluhan
      const dynamicSpace = (index + 1) < 10 ? " " : "";
      caption += `${index + 1}.${dynamicSpace} ${player}\n`;
    });

    // 3. Bagian Bawah Template
    caption += `\n📌 *NOTE:*\n`;
    caption += `#bukti tf kirim ke etmin\n`;
    caption += `#sudah bayar (✅)\n`;
    caption += `⚠️ *Wajib add:* @seloscz ⚠️\n`;
    caption += `🔥 *Gas kuras lautan talon kikir itu* 🔥`;

    // 4. Kirim ke grup
    await lenwyreply(caption);
  } catch (error) {
    console.error(error);
    return lenwyreply("❌ Gagal memuat data susunan PTPT.");
  }
}