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
  name: "editptpt",
  menu: ["editptpt"],
  case: ["editptpt", "ceklisptpt", "payptpt"],
  description: "Mengubah status pembayaran (ceklis ✅) pemain PTPT",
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
  const { command, args, lenwyreply } = leni;

  const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "ptpt.json");

  if (!fs.existsSync(dbPath)) {
    return lenwyreply("❌ Database PTPT belum dibuat atau masih kosong.");
  }

  // Validasi input argumen (Membutuhkan nomor slot dan status)
  if (!args || args.length < 2) {
    return lenwyreply(`⚠️ Format salah!\nContoh:\n*.${command} 3 lunas* (Untuk ceklis ✅)\n*.${command} 3 belum* (Untuk hapus ceklis)`);
  }

  const slotNumber = parseInt(args[0]);
  const status = args[1].toLowerCase();

  if (isNaN(slotNumber) || slotNumber < 1 || slotNumber > 20) {
    return lenwyreply("⚠️ Masukkan nomor slot yang valid antara 1 - 20!");
  }

  try {
    let slots = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    const targetIndex = slotNumber - 1;

    // Cek apakah slot tersebut ada pemainnya
    if (slots[targetIndex] === "") {
      return lenwyreply(`❌ Slot nomor ${slotNumber} masih kosong, tidak ada pemain yang bisa diedit.`);
    }

    let currentPlayer = slots[targetIndex];

    if (status === "lunas" || status === "ceklis") {
      // Jika belum ada centang, tambahkan centang
      if (!currentPlayer.includes("✅")) {
        slots[targetIndex] = `${currentPlayer}✅`;
        fs.writeFileSync(dbPath, JSON.stringify(slots, null, 2));
        await lenwyreply(`✅ Berhasil mengubah status slot ${slotNumber} menjadi *LUNAS* (✅).`);
      } else {
        await lenwyreply(`ℹ️ Slot nomor ${slotNumber} memang sudah berstatus lunas.`);
      }
    } else if (status === "belum" || status === "un豐富" || status === "batal") {
      // Jika ada centang, hapus centangnya
      if (currentPlayer.includes("✅")) {
        slots[targetIndex] = currentPlayer.replace("✅", "").trim();
        fs.writeFileSync(dbPath, JSON.stringify(slots, null, 2));
        await lenwyreply(`🗑️ Berhasil menghapus status lunas dari slot nomor ${slotNumber}.`);
      } else {
        await lenwyreply(`ℹ️ Slot nomor ${slotNumber} memang belum berstatus lunas.`);
      }
    } else {
      return lenwyreply("⚠️ Status salah! Gunakan kata kunci *lunas* atau *belum*.");
    }

  } catch (error) {
    console.error(error);
    return lenwyreply("❌ Terjadi kesalahan saat mengedit data slot.");
  }
}