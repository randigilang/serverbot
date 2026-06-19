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
  name: "addjoki",
  menu: ["addjoki"],
  case: ["addjoki"],
  description: "Menambahkan data joki baru ke database",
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
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
  }

  // Gabungkan semua kemungkinan variabel teks dari base Lenwy agar tidak kosong
  const inputTeks = (q || text || (args && args.join(" ")) || "").trim();

  if (!inputTeks) {
    return lenwyreply(`⚠️ Format salah!\nGunakan: .${command} nomor|username|tanggal_selesai\n\nContoh: .${command} 1|ndott|15 Juni`);
  }

  // Pecah menggunakan tanda "|"
  const parts = inputTeks.split("|");
  if (parts.length < 3) {
    return lenwyreply(`❌ Data kurang lengkap.\nPastikan menggunakan pemisah '|' untuk memisahkan nomor, username, dan tanggal.\n\nContoh: .${command} 1|piomons|30 Juni`);
  }

  const noJoki = parts[0].trim();
  const usernameJoki = parts[1].trim();
  const endJoki = parts[2].trim();

  try {
    const rawData = fs.readFileSync(dbPath, "utf-8");
    let dataJoki = JSON.parse(rawData);

    if (!Array.isArray(dataJoki)) {
      dataJoki = [];
    }

    // Cek duplikat username
    const isExist = dataJoki.some(user => user.username?.toLowerCase() === usernameJoki.toLowerCase());
    if (isExist) {
      return lenwyreply(`⚠️ Username *${usernameJoki}* sudah terdaftar di list joki.`);
    }

    const newJoki = {
      no: noJoki,
      username: usernameJoki,
      end_joki: endJoki
    };

    dataJoki.push(newJoki);
    fs.writeFileSync(dbPath, JSON.stringify(dataJoki, null, 2));

    await lenwyreply(`✅ Berhasil menambahkan joki baru!\n\nID/No: ${noJoki}\nUsername: ${usernameJoki}\nSelesai: ${endJoki}`);

  } catch (error) {
    console.error(error);
    return lenwyreply("❌ Terjadi kesalahan saat menyimpan data ke database.");
  }
}