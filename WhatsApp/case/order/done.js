/* Made By Lenwy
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
  name: "done",
  menu: ["done"],
  case: ["done"],
  description: "Membuat format transaksi berhasil dan menyimpan otomatis ke database testimoni",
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
  const {
    command,
    m,
    msg, 
    lenwyreply,
    isGroup
  } = leni;

  switch (command) {
    case "done":
      {
        // 1. Ambil konteks balasan pesan
        const type = Object.keys(msg.message)[0];
        const contextInfo = msg.message[type]?.contextInfo || msg.message?.extendedTextMessage?.contextInfo;
        const quotedMessage = contextInfo?.quotedMessage;

        if (!quotedMessage) {
          return lenwyreply("⚠️ Silakan reply (balas) pesan milik client terlebih dahulu, lalu ketik .done");
        }

        // 2. Ekstrak teks pesan yang di-reply
        let targetText = "";
        if (quotedMessage.conversation) {
          targetText = quotedMessage.conversation;
        } else if (quotedMessage.extendedTextMessage?.text) {
          targetText = quotedMessage.extendedTextMessage.text;
        } else if (quotedMessage.imageMessage?.caption) {
          targetText = quotedMessage.imageMessage.caption;
        } else if (quotedMessage.videoMessage?.caption) {
          targetText = quotedMessage.videoMessage.caption;
        }

        if (!targetText || targetText.trim() === "") {
          return lenwyreply("❌ Pesan yang kamu reply tidak mengandung teks atau catatan transaksi.");
        }

        try {
          const dbPath = path.join(process.cwd(), "WhatsApp", "database", "data", "testi.json");

          if (!fs.existsSync(path.dirname(dbPath))) {
            fs.mkdirSync(path.dirname(dbPath), { recursive: true });
          }

          let dataTesti = [];
          if (fs.existsSync(dbPath)) {
            const fileContent = fs.readFileSync(dbPath, "utf-8").trim();
            if (fileContent.length > 0) {
              try {
                dataTesti = JSON.parse(fileContent);
              } catch (jsonErr) {
                dataTesti = [];
              }
            }
          }

          if (!Array.isArray(dataTesti)) {
            dataTesti = [];
          }

          // 3. Atur Waktu & Tanggal Otomatis (WIB)
          const opsiWaktu = { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false };
          const opsiTanggal = { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" };
          
          const waktuSekarang = new Date();
          const formatJam = waktuSekarang.toLocaleTimeString("id-ID", opsiWaktu).replace(/\./g, ":");
          const formatTanggal = waktuSekarang.toLocaleDateString("id-ID", opsiTanggal);

          // 4. FIX NAMA GRUP: Ambil langsung dari server Baileys secara realtime via remoteJid
          let namaGrup = "Private Chat";
          if (isGroup) {
            try {
              const fetchMeta = await leni.lenwy.groupMetadata(msg.key.remoteJid);
              namaGrup = fetchMeta?.subject || "Grup Store";
            } catch (err) {
              namaGrup = "Grup Store"; // Cadangan jika server WA lambat merespon
            }
          }

          // 5. Ambil Info Identitas Client
          const targetSender = contextInfo.participant || msg.key.remoteJid;

          // 6. Susun Desain Output Transaksi Berhasil
          let caption = `*TRANSAKSI BERHASIL  [ ✅ ]*\n\n`;
          caption += `⏰  *Jam* : ${formatJam} WIB\n`;
          caption += `📅  *Tanggal* : ${formatTanggal}\n`;
          caption += `📁  *Grup* : ${namaGrup}\n`;
          caption += `📝  *Catatan* : ${targetText.trim()}\n\n`;
          caption += `@${targetSender.split("@")[0]} Terima kasih sudah order!`;

          // 7. Masukkan data ke array dan tulis ulang file JSON
          const dataBaru = {
            id_transaksi: "TRX-" + waktuSekarang.getTime(),
            tanggal: formatTanggal,
            jam: formatJam,
            grup: namaGrup,
            nomor_pembeli: targetSender.split("@")[0],
            catatan: targetText.trim(),
            status: "Berhasil"
          };

          dataTesti.push(dataBaru);
          fs.writeFileSync(dbPath, JSON.stringify(dataTesti, null, 2), "utf-8");

          // 8. Kirim ke WhatsApp dengan tag target client
          await leni.lenwy.sendMessage(msg.key.remoteJid, { 
            text: caption, 
            mentions: [targetSender] 
          }, { quoted: leni.len });

        } catch (error) {
          console.error(error);
          return lenwyreply("❌ Terjadi kesalahan internal saat memproses database atau menyusun teks transaksi.");
        }
      }
      break;
  }
}