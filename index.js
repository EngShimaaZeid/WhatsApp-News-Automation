const qrcode = require('qrcode-terminal');
const { Client, LocalAuth } = require('whatsapp-web.js');
const fetch = require('node-fetch');

const NEWSDATA_API_KEY = "pub_79c1fc13ba8a414cac433e37746b2823";
const userStates = {};

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true, args: ['--no-sandbox'] }
});

client.on('qr', qr => {
    console.log('🔍 Scan this QR code:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => console.log('✅ Bot is online!'));

client.on('message', async (message) => {
    const userId = message.from;
    const text = message.body.trim().toLowerCase();

    if (!userStates[userId]) {
        userStates[userId] = true;
        await message.reply("📰 What topic would you like news about?");
    } else {
        const news = await getNewsByTopic(text);
        await message.reply(news);
        delete userStates[userId];
    }
});

async function getNewsByTopic(topic) {
    try {
        const url = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API_KEY}&q=${encodeURIComponent(topic)}&language=en`;
        const res = await fetch(url);
        const data = await res.json();

        if (!data.results?.length) {
            return `❌ No news found about "${topic}". Try another topic.`;
        }

        return data.results.slice(0, 3).map((item, i) => 
            `${i + 1}. ${item.title}\n${item.link}`
        ).join('\n\n');
    } catch (error) {
        console.error('API Error:', error);
        return "⚠️ Failed to fetch news. Please try again later.";
    }
}

client.initialize().catch(console.error);