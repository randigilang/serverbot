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

import { downloadContentFromMessage } from "@whiskeysockets/baileys";

export const info = {
  name: "Sticker",
  menu: ["Sticker"],
  case: ["s", "stiker", "sticker"],
  description: "Membuat Sticker Dari Gambar atau Video",

  hidden: false,
  owner: false,
  premium: false,
  group: true,
  private: false,
  admin: false,
  botAdmin: false,
  allowPrivate: true,
};

async function downloadMedia(message, type) {
  const stream = await downloadContentFromMessage(message, type);
  let buffer = Buffer.from([]);

  for await (const chunk of stream) {
    buffer = Buffer.concat([buffer, chunk]);
  }

  return buffer;
}

export default async function handler(leni) {
  const { command, msg, len, lenwy, replyJid, LenwyText } = leni;

  switch (command) {
    case "s":
    case "stiker":
    case "sticker":
      {
        const message = msg.message;

        const quoted = message?.extendedTextMessage?.contextInfo?.quotedMessage;

        let media = null;
        let type = null;

        if (message?.imageMessage) {
          media = message.imageMessage;
          type = "image";
        } else if (message?.videoMessage) {
          media = message.videoMessage;
          type = "video";
        } else if (quoted?.imageMessage) {
          media = quoted.imageMessage;
          type = "image";
        } else if (quoted?.videoMessage) {
          media = quoted.videoMessage;
          type = "video";
        }

        if (!media) {
          return LenwyText(
            "⚠️ Kirim atau Reply Gambar/Video Dengan Caption *Sticker*",
          );
        }

        try {
          if (type === "image") {
            const buffer = await downloadMedia(media, "image");

            await lenwy.sendImageAsSticker(replyJid, buffer, len, {
              packname: globalThis.spackname,
              author: globalThis.sauthor,
            });
          } else if (type === "video") {
            const seconds = media.seconds || 0;

            if (seconds > 5)
              return LenwyText("❌ Maksimal Durasi Video 5 Detik!");

            const buffer = await downloadMedia(media, "video");

            await lenwy.sendVideoAsSticker(replyJid, buffer, len, {
              packname: globalThis.spackname,
              author: globalThis.sauthor,
            });
          }
        } catch (err) {
          console.error("Sticker Error:", err);

          return LenwyText("❌ Gagal Membuat Sticker.");
        }
      }
      break;
  }
}
