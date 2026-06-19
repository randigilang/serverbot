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
  name: "deljoki",
  menu: ["deljoki"],
  case: ["deljoki", "unjoki"],
  description: "Menghapus data joki berdasarkan nama, nomor list, atau massal menggunakan koma",
  hidden: false,
  owner: false,
  premium: false,
  group: true,
  private: false,
  admin: true, 
  botAdmin: false,
  allowPrivate: false,
};

export default async function handler(leni) {
  const { command, lenwyreply, q, text, args } = leni;

  const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "joki.json");

  if (!fs.existsSync(dbPath)) {
    return lenwyreply("❌ Database joki tidak ditemukan.");
  }

  // Gabungkan semua kemungkinan variabel teks dari base Lenwy agar tidak kosong
  const inputTarget = (q || text || (args && args.join(" ")) || "").trim();

  if (!inputTarget) {
    return lenwyreply(`⚠️ *Format salah!*\nGunakan: .${command} username atau nomor list\n\nContoh Tunggal: .${command} ndott\nContoh Nomor: .${command} 1\nContoh Banyak: .${command} 1,2`);
  }

  try {
    const rawData = fs.readFileSync(dbPath, "utf-8");
    let dataJoki = JSON.parse(rawData);

    if (!Array.isArray(dataJoki) || dataJoki.length === 0) {
      return lenwyreply("📋 Database masih kosong, tidak ada data joki yang bisa dihapus.");
    }

    const targets = inputTarget.split(",").map(item => item.trim().toLowerCase());
    
    let deletedUsers = [];
    let initialLength = dataJoki.length;

    dataJoki = dataJoki.filter((user, index) => {
      const currentNo = String(user.no).toLowerCase();
      const currentUsername = String(user.username).toLowerCase();
      const currentListIndex = String(index + 1);

      const isTarget = targets.includes(currentUsername) || 
                       targets.includes(currentNo) || 
                       targets.includes(currentListIndex);

      if (isTarget) {
        deletedUsers.push(user.username || user.no);
        return false;
      }
      return true;
    });

    if (dataJoki.length === initialLength) {
      return lenwyreply(`❌ Data joki *"${inputTarget}"* tidak ditemukan di dalam list.`);
    }

    fs.writeFileSync(dbPath, JSON.stringify(dataJoki, null, 2));

    await lenwyreply(`🗑️ *BERHASIL MENGHAPUS JOKI*\n\nBerhasil menghapus *${deletedUsers.length}* user:\n• ${deletedUsers.join("\n• ")}\n\nDatabase joki telah diperbarui.`);

  } catch (error) {
    console.error(error);
    return lenwyreply("❌ Terjadi kesalahan internal saat memproses penghapusan data.");
  }
}