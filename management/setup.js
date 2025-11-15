const Discord = require("discord.js");

exports.run = async (client, message, args) => {
    
    // التحقق من وجود message و message.guild
    if (!message || !message.guild) {
        console.error('❌ Invalid message or guild');
        return;
    }

    let ownerID = message.guild.ownerID;

    // التحقق من وجود client.config
    if (!client.config) {
        console.error('❌ client.config is not defined');
        try {
            await message.channel.send('❌ Configuration error: client.config is not defined');
        } catch (e) {
            console.error('Cannot send message:', e);
        }
        return;
    }

    let ownerOnly = new Discord.MessageEmbed()
        .setAuthor("Celestia Setup", "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmM1bGt3MzNvdHpibm92c3YxOHpiN3YxYXRxMHExb3FtdWx3aTNheSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/soKOGBhjTsUaGfIEhF/giphy.gif")
        .setColor(`#FF0062`)
        .setTitle(`🚫 Only The Owner Of The Server Can Run This Command! 🚫`)
        .setFooter(`© Celestia | Owned by Kazawa | Developed by !K & Kalon9a\n${client.config.serverName || 'Server'} Utilities ➤ Command ran by ${message.author.username}`, "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmM1bGt3MzNvdHpibm92c3YxOHpiN3YxYXRxMHExb3FtdWx3aTNheSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/soKOGBhjTsUaGfIEhF/giphy.gif");

    if (message.author.id !== ownerID) {
        try {
            await message.channel.send({ embeds: [ownerOnly] });
        } catch (error) {
            console.error('Error sending owner only message:', error);
        }
        return;
    }

    let setUp = new Discord.MessageEmbed()
        .setAuthor("Celestia Setup", "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmM1bGt3MzNvdHpibm92c3YxOHpiN3YxYXRxMHExb3FtdWx3aTNheSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/soKOGBhjTsUaGfIEhF/giphy.gif")
        .setColor(`#FF0062`)
        .setTitle(`Thanks for purchasing Celestia`)
        .setDescription(`Make sure to checkout the [setup guide](https://discord.gg/5mBmnFQSfH) to see what I create/remove!`)
        .setFooter(`© Celestia | Owned by Kazawa | Developed by !K & Kalon9a\n${client.config.serverName || 'Server'} Utilities ➤ Command ran by ${message.author.username}`, "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmM1bGt3MzNvdHpibm92c3YxOHpiN3YxYXRxMHExb3FtdWx3aTNheSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/soKOGBhjTsUaGfIEhF/giphy.gif");

    // إصلاح المشكلة الرئيسية - التأكد من أن الـ Embed يحتوي على محتوى
    try {
        // أولاً إرسال رسالة نصية بسيطة
        const loadingMsg = await message.channel.send('🔄 Starting Celestia setup process...');
        
        // ثم إرسال الـ embed
        await message.channel.send({ embeds: [setUp] });
        console.log('✅ Setup message sent successfully');
    } catch (error) {
        console.error('❌ Error sending setup message:', error);
        // محاولة إرسال رسالة بديلة بسيطة
        try {
            await message.channel.send('🚀 Starting Celestia setup... Please wait while I create all necessary roles and channels.');
        } catch (fallbackError) {
            console.error('❌ Error sending fallback message:', fallbackError);
        }
    }

    // Create Roles
    let rolesMade = [];

    let createBasicRole = async function(roleName) {
        if (!roleName || typeof roleName !== 'string') {
            console.error('❌ Invalid role name:', roleName);
            return;
        }

        try {
            const role = await message.guild.roles.create({
                name: roleName,
                permissions: ["SEND_MESSAGES", "VIEW_CHANNEL", "READ_MESSAGE_HISTORY", "CONNECT", "SPEAK"]
            });
            console.log(`✅ Created role: ${roleName}`);
            return role;
        } catch (error) {
            console.error(`❌ Error creating role ${roleName}:`, error.message);
            return null;
        }
    };

    let c = client.config;


    // تعريف الأدوار المطلوبة مع التحقق من وجودها
    let rolesNeeded = [
        ["L", c.autoRoles || [], null],
        ["S", c.verificationRole, c.verificationSystem],
        ["S", c.mutedRole, null],
        ["L", c.viewVerifyChannel || [], c.verificationSystem],
        ["L", c.talkInVerifyChannel || [], c.verificationSystem],
        ["L", c.viewLogsChannel || [], null],
        ["L", c.exemptFromPunishments || [], null],
        ["L", c.canSeeApplication || [], c.applicationSystem],
        ["L", c.swearBypassRoles || [], c.swearFilterEnabled],
        ["L", c.inviteBypassRoles || [], c.inviteFilterEnabled],
        ["L", c.spamBypassRoles || [], c.antiSpamEnabled],
        ["L", c.canSeeTicket || [], c.enabledFeatures?.tickets],
        ["L", c.canSeeRaisedTicket || [], c.enabledFeatures?.tickets],
        ["L", c.canSeeClosedTicket || [], c.enabledFeatures?.tickets],
        ["L", c.replyToSuggestions || [], null]
    ];

    let checkRoleList = async function(roles, req) {
        if (roles && Array.isArray(roles)) {
            for (const role of roles) {
                if (req === null || req === true) {
                    if (role && typeof role === 'string' && !client.findRole(role) && !rolesMade.includes(role)) {
                        await createBasicRole(role);
                        rolesMade.push(role);
                    }
                }
            }
        }
    };

    let checkRoleSingle = async function(role, req) {
        if (req === null || req === true) {
            if (role && typeof role === 'string' && !client.findRole(role) && !rolesMade.includes(role)) {
                await createBasicRole(role);
                rolesMade.push(role);
            }
        }
    };

    // إنشاء الأدوار
    for (const role of rolesNeeded) {
        try {
            if (role[0] === "L") await checkRoleList(role[1], role[2]);
            if (role[0] === "S") await checkRoleSingle(role[1], role[2]);
        } catch (error) {
            console.error('❌ Error processing role:', error);
        }
    }

    // إنشاء أدوار التذاكر إذا كان النظام مفعلاً
    if (c.enabledFeatures?.tickets === true && c.enableCategories === true && c.ticketCategories) {
        for (const cat of c.ticketCategories) {
            if (cat.roles && Array.isArray(cat.roles)) {
                for (const role of cat.roles) {
                    if (role && typeof role === 'string' && !client.findRole(role) && !rolesMade.includes(role)) {
                        await createBasicRole(role);
                    }
                }
            }
        }
    }

   // إنشاء أدوار الأوامر
    if (client.cmds) {
        for (const key in client.cmds) {
            if (key !== "example1" && key !== "example2") {
                const cmd = client.cmds[key];
                if (cmd && cmd.permissions && Array.isArray(cmd.permissions)) {
                    for (const role of cmd.permissions) {
                        if (role && typeof role === 'string' && !client.findRole(role) && !rolesMade.includes(role)) { 
                            await createBasicRole(role);
                        }
                    }
                }
            }
        }
    }
    
    // تعريف القنوات المطلوبة
    let channelsNeeded = [
        ["L", c.commandChannels || [], null, true, true],
        ["S", c.joinChannel, c.joinMessage, true, false],
        ["S", c.leaveChannel, c.leaveMessage, true, false],
        ["S", c.verificationChannel, c.verificationSystem, true, true],
        ["S", c.logChannel, null, false, false],
        ["S", c.suggestionChannel, null, true, false],
        ["S", c.reportChannel, null, false, false],
        ["S", c.bugChannel, null, false, false],
        ["C", c.ticketCategory, c.enabledFeatures?.tickets, false, false],
        ["C", c.applicationCategory, c.applicationSystem, false, false],
        ["S", c.applicationChannel, c.applicationSystem, false, false],
        ["S", c.levelChannel, c.enabledFeatures?.levels, true, false],
        ["S", c.youtubeUpdatesChannel, c.youtubeUpdatesSystemEnabled, true, false],
        ["L", c.swearBypassChannels || [], c.swearFilterEnabled, true, true],
        ["L", c.inviteBypassChannels || [], c.inviteFilterEnabled, true, true],
        ["L", c.spamBypassChannels || [], c.antiSpamEnabled, true, true]
    ];

    const everyone = message.guild.roles.cache.find(x => x.name === "@everyone");
    if (!everyone) {
        console.error('❌ Could not find @everyone role');
        return;
    }

    let channelsMade = [];
    let categoriesMade = [];

    let createChannel = async function(channelName, view, send) {
        if (!channelName || channelsMade.includes(channelName)) {
            return;
        }

        try {
            const newChannel = await message.guild.channels.create(channelName, { 
                type: 'text',
                permissionOverwrites: [
                    {
                        id: everyone.id,
                        allow: [view ? 'VIEW_CHANNEL' : null, send ? 'SEND_MESSAGES' : null].filter(Boolean),
                        deny: [!view ? 'VIEW_CHANNEL' : null, !send ? 'SEND_MESSAGES' : null].filter(Boolean)
                    }
                ]
            });
            console.log(`✅ Created channel: ${channelName}`);
            channelsMade.push(channelName);
            return newChannel;
        } catch (error) {
            console.error(`❌ Error creating channel ${channelName}:`, error.message);
            return null;
        }
    };

    let createCategory = async function(categoryName, view, send) {
        if (!categoryName || categoriesMade.includes(categoryName)) {
            return;
        }

        try {
            const newCategory = await message.guild.channels.create(categoryName, { 
                type: 'category',
                permissionOverwrites: [
                    {
                        id: everyone.id,
                        allow: [view ? 'VIEW_CHANNEL' : null, send ? 'SEND_MESSAGES' : null].filter(Boolean),
                        deny: [!view ? 'VIEW_CHANNEL' : null, !send ? 'SEND_MESSAGES' : null].filter(Boolean)
                    }
                ]
            });
            console.log(`✅ Created category: ${categoryName}`);
            categoriesMade.push(categoryName);
            return newCategory;
        } catch (error) {
            console.error(`❌ Error creating category ${categoryName}:`, error.message);
            return null;
        }
    };

    let checkChannelList = async function(channels, req, view, send) {
        if (channels && Array.isArray(channels)) {
            for (const channel of channels) {
                if (req === null || req === true) {
                    if (channel && !client.findChannel(channel)) {
                        await createChannel(channel, view, send);
                    }
                }
            }
        }
    };

    let checkChannelSingle = async function(channel, req, view, send) {
        if (req === null || req === true) {
            if (channel && !client.findChannel(channel) && channel !== "") {
                await createChannel(channel, view, send);
            }
        }
    };

    let checkCategorySingle = async function(category, req, view, send) {
        if (req === null || req === true) {
            if (category && !client.findCategory(category)) {
                await createCategory(category, view, send);
            }
        }
    };

    // إنشاء القنوات والفئات
    console.log('🔄 Creating channels and categories...');
    for (const channel of channelsNeeded) {
        try {
            if (channel[0] === "L") await checkChannelList(channel[1], channel[2], channel[3], channel[4]);
            if (channel[0] === "S") await checkChannelSingle(channel[1], channel[2], channel[3], channel[4]);
            if (channel[0] === "C") await checkCategorySingle(channel[1], channel[2], channel[3], channel[4]);
        } catch (error) {
            console.error('❌ Error processing channel:', error);
        }
    }

    // إنشاء فئات التذاكر الإضافية
    if (c.enabledFeatures?.tickets === true && c.enableCategories === true && c.ticketCategories) {
        for (const cat of c.ticketCategories) {
            if (cat.category && typeof cat.category === 'string' && !client.findCategory(cat.category)) {
                await createCategory(cat.category, true, false);
            }
        }
    }

    // إعداد نظام التحقق
    if (client.config.verificationSystemEnabled === true) {
        try {
            const verificationRole = client.findRole(client.config.verificationRole);
            const verificationChannel = client.findChannel(client.config.verificationChannel);
            
            if (verificationRole && verificationChannel) {
                // تحديث صلاحيات دور التحقق
                await verificationRole.setPermissions([
                    "SEND_MESSAGES", "VIEW_CHANNEL", "READ_MESSAGE_HISTORY", 
                    "USE_EXTERNAL_EMOJIS", "ADD_REACTIONS", "CONNECT", "SPEAK"
                ]);

                console.log("✅ Verification system setup completed");
            } else {
                console.log('⚠️ Verification role or channel not found, skipping verification setup');
            }
        } catch (error) {
            console.error('❌ Error setting up verification system:', error.message);
        }
    }

    // إعداد دور المكتوم
    try {
        const mutedRole = client.findRole(client.config.mutedRole);
        if (mutedRole) {
            await mutedRole.setPermissions([
                "VIEW_CHANNEL", "READ_MESSAGE_HISTORY", "CONNECT"
            ]);
            
            console.log("✅ Muted role setup completed");
        } else {
            console.log('⚠️ Muted role not found, skipping muted role setup');
        }
    } catch (error) {
        console.error('❌ Error setting up muted role:', error.message);
    }

    // إرسال رسالة الإكمال
    const completionEmbed = new Discord.MessageEmbed()
        .setColor("#00FF00")
        .setTitle("✅ Setup Completed!")
        .setDescription("All roles and channels have been created successfully.\n\n**What was created:**\n• All necessary roles\n• Required channels\n• Category structures\n• Permission setups")
        .addField("Next Steps", "1. Configure your settings in config.js\n2. Set up your welcome message\n3. Customize filter settings\n4. Test the bot commands")
        .setFooter(`Celestia Setup | ${client.config.serverName || 'Server'} | ${new Date().toLocaleDateString()}`)
        .setTimestamp();

    try {
        await message.channel.send({ embeds: [completionEmbed] });
        console.log('✅ Setup completed successfully');
    } catch (error) {
        console.error('❌ Error sending completion message:', error.message);
        // محاولة إرسال رسالة نصية بديلة
        try {
            await message.channel.send('✅ Setup completed successfully! All roles and channels have been created.');
        } catch (fallbackError) {
            console.error('❌ Error sending fallback completion message:', fallbackError.message);
        }
    }
};

// © Celestia Discord Bot | Do Not Copy