/* Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

  Mohon Untuk Tidak Menghapus Watermark Di Dalam Kode Ini

*/

// Import Dependency
import axios from "axios";
import fs from "fs"; 
import path from "path"; 

// Metadata
export const info = {
  name: "listjoki",

  menu: ["listjoki"],
  case: ["listjoki", "joki", "list"],

  description: "Menampilkan daftar database joki aktif",
  hidden: false,

  owner: false,
  premium: false,
  group: true,
  private: false,
  admin: false,
  botAdmin: false,

  allowPrivate: false,
};

// Handler Utama
export default async function handler(leni) {
  // 1. PASTIKAN 'command' DAN 'lenwyreply' DIMASUKKAN DI SINI
  const {
    command,
    lenwyreply,
    LenwyText,
    LenwyWait,
    LenwyImage,
    LenwyAudio,
    LenwyFile,
    isGroup,
    isAdmin,
    isBotAdmin,
    isPremium,
    isLenwy,
  } = leni;

  // 2. SESUAIKAN PATH DENGAN STRUKTUR SIDERBAR (Masuk ke WhatsApp dulu)
  const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "joki.json");

  switch (command) {
    case "listjoki":
    case "joki":
    case "list":
      {
        // 1. Cek apakah file database ada di lokasi tersebut
        if (!fs.existsSync(dbPath)) {
          return lenwyreply("❌ Database joki tidak ditemukan di folder WhatsApp/database/data/");
        }

        try {
          // 2. Baca file joki.json
          const rawData = fs.readFileSync(dbPath, "utf-8");
          
          // 3. Parsing data JSON array
          const dataJoki = JSON.parse(rawData);

          if (!Array.isArray(dataJoki) || dataJoki.length === 0) {
            return lenwyreply("📋 Belum ada data joki yang terdaftar saat ini.");
          }

          // 4. Susun susunan text output untuk WhatsApp
          let caption = `*── 「 DAFTAR JOKI AKTIF 」 ──*\n\n`;
          
          dataJoki.forEach((user, index) => {
            caption += `*${index + 1}. No:* ${user.no || "-"}\n`;
            caption += `   *Username:* ${user.username || "-"}\n`;
            caption += `   *End Joki:* ${user.end_joki || "-"}\n`;
            caption += `───────────────────\n`;
          });

          caption += `\n*Total Joki:* ${dataJoki.length} user`;

          // 5. Kirim balasan ke chat
          await lenwyreply(caption);

        } catch (error) {
          console.error(error);
          return lenwyreply("❌ Gagal membaca database. Pastikan format JSON di joki.json valid.");
        }
      }
      break;
  }
}