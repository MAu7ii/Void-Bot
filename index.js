
const {
  Client,
  GatewayIntentBits,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.once(Events.ClientReady, bot => {
  console.log(`Void Bot Online: ${bot.user.tag}`);
});

client.on(Events.MessageCreate, async message => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    await message.reply("Pong! Void Bot is Online.");
  }

  if (message.content.toLowerCase().includes("spam")) {
    console.log(`Spam alert: ${message.author.tag}`);
  }
});

client.login(process.env.DISCORD_TOKEN);
