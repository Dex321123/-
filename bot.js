const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({ 
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.DirectMessages] 
});

const TOKEN = '';
const TARGET_USER_ID = '1284981680796602542';
const ALLOWED_USERS = ['1284981680796602542', '1058107732584050879'];
const CLIENT_ID = ''; // ضع Client ID من Developer Portal

// Slash Command
const commands = [
    new SlashCommandBuilder()
        .setName('send')
        .setDescription('أرسل Copy ID')
        .addStringOption(option =>
            option.setName('copyid')
                .setDescription('أدخل Copy ID')
                .setRequired(true))
        .toJSON(),
];

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        console.log('🔄 تحديث Slash Commands...');
        await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
        console.log('✅ تم تحديث الأوامر');
    } catch (error) {
        console.error(error);
    }
})();

client.on('ready', () => {
    console.log(`✅ البوت شغال: ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    // تحقق من الأذونات
    if (!ALLOWED_USERS.includes(interaction.user.id)) {
        return await interaction.reply({ content: '❌ ليس لديك صلاحية استخدام هذا الأمر', ephemeral: true });
    }

    if (interaction.commandName === 'send') {
        const copyId = interaction.options.getString('copyid');

        try {
            const targetUser = await client.users.fetch(TARGET_USER_ID);
            await targetUser.send(`🔗 **Copy ID:** \`${copyId}\``);
            await interaction.reply({ content: `✅ تم الإرسال: ${copyId}`, ephemeral: true });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ خطأ في الإرسال', ephemeral: true });
        }
    }
});

client.login(TOKEN);
