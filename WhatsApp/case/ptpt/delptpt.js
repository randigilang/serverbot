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
  name: "delptpt",
  menu: ["delptpt"],
  case: ["delptpt", "hapusptpt"],
  description: "Menghapus/mengosongkan slot pemain PTPT",
  hidden: false,
  owner: false,
  premium: false,
  group: false,
  private: false,
  admin: true,
  botAdmin: false,
  allowPrivate: false,
};

export default async function handler(leni) {
  const { command, q, lenwyreply } = leni;

  const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "ptpt.json");

  if (!fs.existsSync(dbPath)) {
    return lenwyreply("❌ Database PTPT belum dibuat atau masih kosong.");
  }

  const slotNumber = parseInt(q);
  if (isNaN(slotNumber) || slotNumber < 1 || slotNumber > 20) {
    return lenwyreply(`⚠️ Masukkan nomor slot yang valid antara 1 - 20!\nContoh: *.${command} 3*`);
  }

  try {
    let slots = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    const targetIndex = slotNumber - 1;

    if (slots[targetIndex] === "") {
      return lenwyreply(`ℹ️ Slot nomor ${slotNumber} memang sudah kosong.`);
    }

    const removedUser = slots[targetIndex];
    slots[targetIndex] = ""; // Kosongkan slot
    
    fs.writeFileSync(dbPath, JSON.stringify(slots, null, 2));

    await lenwyreply(`🗑️ Berhasil menghapus *${removedUser}* dari slot nomor ${slotNumber}.`);
  } catch (error) {
    console.error(error);
    return lenwyreply("❌ Terjadi kesalahan saat menghapus data.");
  }
}