const Discord = require('discord.js');
const client = new Discord.Client({ intents: [Discord.GatewayIntentBits.Guilds, Discord.GatewayIntentBits.GuildMessages, Discord.GatewayIntentBits.MessageContent, Discord.GatewayIntentBits.DirectMessages] });

const TOKEN = '';
const TARGET_USER_ID = '1284981680796602542'; // ID الشخص اللي تبي يستقبل الرسائل

client.on('ready', () => {
    console.log(`✅ البوت شغال: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const content = message.content.trim();

    // تحقق إذا الرسالة Copy ID
    if (content.match(/^\d+$/)) {
        try {
            const targetUser = await client.users.fetch(TARGET_USER_ID);
            await targetUser.send(`🔗 **Copy ID:** \`${content}\``);
            await message.reply('✅ تم الإرسال!');
        } catch (error) {
            console.error(error);
            await message.reply('❌ خطأ في الإرسال');
        }
    }
});

client.login(TOKEN);
