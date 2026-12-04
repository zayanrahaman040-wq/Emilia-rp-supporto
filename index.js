const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ]
});

const STAFF_IDS = [
  "1543324063987015765",
  "1519784923307835543",
  "1490731167123509459"
];

client.once('ready', () => {
  console.log(`✅ Bot online come ${client.user.tag}`);
});

client.on('channelCreate', async (channel) => {
  if (!channel.name || !channel.name.startsWith("ticket-")) return;

  for (const staffId of STAFF_IDS) {
    try {
      const staff = await client.users.fetch(staffId);
      await staff.send(
        `📩 **NUOVO TICKET!**\n` +
        `👤 Utente: ${channel.name}\n` +
        `💬 Canale: <#${channel.id}>\n` +
        `⚡ Corri a rispondere!`
      );
    } catch (e) {}
  }
});

client.login(process.env.TOKEN);
