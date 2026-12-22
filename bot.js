const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true, args: ['--no-sandbox','--disable-setuid-sandbox','--disable-gpu'] }
});

client.on('qr', (qr) => { qrcode.generate(qr, { small: true }); });
client.on('ready', () => console.log('البوت جاهز ✅ ارسل رسالة في القروب'));

client.on('message', async (msg) => {
    // يطبع ID أي قروب أو خاص توصله رسالة
    console.log('GROUP ID هو:', msg.from);
    console.log('المرسل:', msg.author || msg.from);
    console.log('الرسالة:', msg.body);
    console.log('----------------');

    // ويرد عليك في القروب بالـ ID عشان تنسخه من الواتساب نفسه
    if (msg.from.endsWith('@g.us')) {
        await msg.reply(`ID هذا القروب هو:\n${msg.from}\n\nانسخه وارسله لي`);
    }
});

client.initialize();
