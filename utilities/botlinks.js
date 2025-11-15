const Discord = require("discord.js");

exports.run = (client, message, args) => {
    message.delete()

    let bot = new Discord.MessageEmbed()
        .setAuthor("Celestia","https://cdn.discordapp.com/attachments/632238663094370366/632916675808854026/profile.png")
        .setTitle("Celestia - Quick Links")
        .setColor(`#FF0062`)
        .addField(`Website`,`[Website](https://Celestia.net/)`, true)
        .addField(`GitHub`,`[Github](https://github.com/Celestia/Celestia)`, true)
        .addField(`Wiki`,`[Wiki](https://wiki.Celestia.net/)`, true)
        .addField(`MC-Market`,`[MC Market](https://download.zeltux.net/)`, true)
        .addField(`Marketplace`,`[Marketplace](https://www.Celestia.net/resources/)`, true)
        .addField(`Discord`,`[Discord](https://discord.Celestia1.net/)`, true)
        .setFooter(`© Celestia | Owned by Matt | Developed by ! K & Kalon9a\nCommand ran by ${message.author.username}`,"https://cdn.discordapp.com/attachments/632238663094370366/632916675808854026/profile.png")

    message.channel.send(bot)

}

// © Celestia Discord Bot | Do Not Copy