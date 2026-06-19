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

export const info = {
  name: "order",
  menu: ["order"],
  case: ["order"],
  description: "Mengirimkan format orderan kosong",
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
  const { lenwyreply } = leni;

  // Format kosong sesuai request
  let formatOrder = `FORMAT ORDER  \nusername: \ndisplay-username: \norder: `;

  await lenwyreply(formatOrder);
}