
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName("visend")
    .setDescription("Hitung harga Robux Auto Visend")
    .addIntegerOption(option =>
      option.setName("jumlah")
        .setDescription("Jumlah Robux")
        .setRequired(true)
        .setMinValue(1)
    ),

  new SlashCommandBuilder()
    .setName("gamepass")
    .setDescription("Hitung harga Robux Gamepass")
    .addIntegerOption(option =>
      option.setName("jumlah")
        .setDescription("Jumlah Robux")
        .setRequired(true)
        .setMinValue(1)
    ),

  new SlashCommandBuilder()
    .setName("apk")
    .setDescription("Lihat daftar harga aplikasi premium")
].map(command => command.toJSON());

const rupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

client.once("ready", async () => {
  console.log(`Bot aktif: ${client.user.tag}`);

  const rest = new REST({ version: "10" })
    .setToken(process.env.DISCORD_TOKEN);

  await rest.put(
    Routes.applicationGuildCommands(
      process.env.CLIENT_ID,
      process.env.GUILD_ID
    ),
    { body: commands }
  );

  console.log("Slash commands berhasil dipasang!");
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "visend") {
    const jumlah = interaction.options.getInteger("jumlah");
    const total = jumlah * 160;

    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("#268BFF")
          .setTitle("⚡ LUPISSTOREID — AUTO VISEND")
          .addFields(
            { name: "Robux", value: `${jumlah} R$`, inline: true },
            { name: "Rate", value: "160", inline: true },
            { name: "TOTAL", value: rupiah(total) }
          )
          .setFooter({ text: "by: lupisstoreid" })
      ]
    });
  }

  if (interaction.commandName === "gamepass") {
    const jumlah = interaction.options.getInteger("jumlah");
    const total = jumlah * 110;

    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("#268BFF")
          .setTitle("🎮 LUPISSTOREID — GAMEPASS")
          .addFields(
            { name: "Robux", value: `${jumlah} R$`, inline: true },
            { name: "Rate", value: "110", inline: true },
            { name: "TOTAL", value: rupiah(total) }
          )
          .setFooter({ text: "by: lupisstoreid" })
      ]
    });
  }

  if (interaction.commandName === "apk") {
    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("#268BFF")
          .setTitle("💎 LUPISSTOREID — APK PREMIUM")
          .setDescription(
            "**SPOTIFY**\n" +
            "Famplan: 1 bulan Rp25.000 | 2 bulan Rp40.000\n" +
            "Indplan: 1 bulan Rp25.000 | 2 bulan Rp40.000\n\n" +
            "**NETFLIX**\n" +
            "Sharing 1P1U: 3 hari Rp10.000 | 1 minggu Rp17.000 | 1 bulan Rp25.000\n" +
            "Sharing 1P2U: 3 hari Rp7.000 | 1 minggu Rp17.000 | 1 bulan Rp25.000\n" +
            "Semiprivate: 7 hari Rp15.000 | 1 bulan Rp25.000\n\n" +
            "**CAPCUT**\n" +
            "Sharing: 1 minggu Rp10.000 | 1 bulan Rp20.000\n" +
            "Private: 1 minggu Rp15.000 | 1 bulan manual Rp26.000 | 1 bulan autorenew Rp35.000\n\n" +
            "**CANVA**\n" +
            "Member: 1 minggu Rp5.000 | 1 bulan Rp10.000 | 1 tahun Rp20.000\n" +
            "Designer: 1 bulan Rp10.000 | 3 bulan Rp15.500\n" +
            "Owner: 1 bulan Rp20.000 | Lifetime Edu Rp15.000\n\n" +
            "**BSTATION**\n" +
            "Sharing: 1 bulan Rp12.000 | 3 bulan Rp18.000 | 1 tahun Rp20.000\n" +
            "Private: 1 bulan Rp36.000\n\n" +
            "by: lupisstoreid"
          )
      ]
    });
  }
});

client.login(process.env.DISCORD_TOKEN);
