const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const puppeteer = require('puppeteer');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        executablePath: puppeteer.executablePath(),
        args: ['--no-sandbox','--disable-setuid-sandbox','--disable-gpu','--disable-dev-shm-usage']
    }
});

client.on('qr', (qr) => { qrcode.generate(qr, { small: true }); });
client.on('ready', () => console.log('البوت جاهز ✅ ارسل رسالة في القروب'));

client.on('message', async (msg) => {
    console.log('GROUP ID هو:', msg.from);
    console.log('المرسل:', msg.author || msg.from);
    console.log('الرسالة:', msg.body);
    console.log('----------------');
    if (msg.from.endsWith('@g.us')) {
        await msg.reply(`ID هذا القروب هو:\n${msg.from}\n\nانسخه وارسله لي`);
    }
});

client.initialize();
