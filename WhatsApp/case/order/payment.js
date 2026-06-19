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
import fs from "fs";

// Metadata
export const info = {
  name: "QRIS & E-Wallet Payment",
  menu: ["payment"],
  case: ["pay", "payment", "qr", "qris"], // Ditambahkan qr dan qris agar sinkron
  description: "Menampilkan QRIS/Dana untuk pembayaran",
  hidden: false,
  owner: false,
  premium: false,
  group: false,
  private: false,
  admin: false,
  botAdmin: false,
  allowPrivate: true,
};

// Handler Utama
export default async function handler(leni) {
  const {
    command,
    LenwyText,
    LenwyImage,
  } = leni;

  // Path file gambar QRIS
  const imagePath = "WhatsApp/database/image/qris.jpeg";

  switch (command) {
    case "pay":
    case "payment":
    case "qr":
    case "qris": 
      {
        if (fs.existsSync(imagePath)) {
          // Teks pembayaran dibuat lebih rapi menggunakan template literals
          const caption = `*─「 PAYMENT DANA / QRIS 」─*\n\n` +
                          `Silahkan lakukan pembayaran melalui detail di bawah ini:\n\n` +
                          `➔ *E-Wallet DANA:* 082124867102\n` +
                          `➔ *Atas Nama:* RANDI GILANG RAMADHAN\n\n` +
                          `_Scan barcode di atas atau transfer manual ke nomor DANA yang tertera._\n` +
                          `Terima kasih! ✨`;

          await LenwyImage(imagePath, caption);
        } else {
          // Proteksi jika file gambar tidak ditemukan
          await LenwyText("❌ Maaf, gambar QRIS tidak ditemukan di database. Silahkan hubungi owner.");
        }
      }
      break;
  }
}