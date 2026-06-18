require('dotenv').config({ path: 'token.env' });
const {
    Client,
    GatewayIntentBits,
    ContextMenuCommandBuilder,
    ApplicationCommandType,
    AttachmentBuilder
} = require('discord.js');
const { createCanvas, loadImage } = require('canvas');

// Connect to Discord 
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
    rest: { timeout: 60_000 }   // ← raise ceiling for PNG file uploads
});

client.once('clientReady', async () => {    // ← 'clientReady' silences the v15 deprecation in my pc for some resason
    console.log(` App is live as ${client.user.tag}!`);

    const quoteAppCommand = new ContextMenuCommandBuilder()
        .setName('Make into deep quote')
        .setType(ApplicationCommandType.Message);

    try {
        await client.application.commands.set([quoteAppCommand]);
        console.log(' App UI Right-Click Context Menu injected successfully.');
    } catch (error) {
        console.error(' Error deploying UI command:', error);
    }
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isMessageContextMenuCommand()) return;

    if (interaction.commandName === 'Make into deep quote') {
        const targetMessage = interaction.targetMessage;

        if (!targetMessage.content || targetMessage.content.trim() === '') {
            return interaction.reply({
                content: ' There is no text in this message to turn into a quote!',
                ephemeral: true
            });
        }

        await interaction.deferReply();

        const quoteText    = `"${targetMessage.content}"`;
        const displayName  = targetMessage.member?.displayName
                          || targetMessage.author.displayName
                          || targetMessage.author.username;
        const usernameTag  = `@${targetMessage.author.username}`;
        const avatarUrl    = targetMessage.author.displayAvatarURL({ extension: 'png', size: 512 });

        try {
            const canvas = createCanvas(1200, 675);
            const ctx    = canvas.getContext('2d');

            // 1. Pitch-black backdrop for the whole canvas 
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // 2. Avatar drawing part
            try {
                const userAvatarImg = await loadImage(avatarUrl);

                const leftWidth  = Math.floor(canvas.width / 2); // 600
                const leftHeight = canvas.height;               // 675

                const imgW = userAvatarImg.width;
                const imgH = userAvatarImg.height;
                const scale = Math.max(leftWidth / imgW, leftHeight / imgH);
                const srcW = Math.floor(leftWidth / scale);
                const srcH = Math.floor(leftHeight / scale);
                const srcX = Math.floor((imgW - srcW) / 2);
                const srcY = Math.floor((imgH - srcH) / 2);

                // to only mask avatar
                const avatarCanvas = createCanvas(leftWidth, leftHeight);
                const actx = avatarCanvas.getContext('2d');
                actx.drawImage(userAvatarImg, srcX, srcY, srcW, srcH, 0, 0, leftWidth, leftHeight);

                // create gradient mask thingy
                const fadeWidth = 300; // wider seam (cricket reference)
                const maskStart = Math.max(0, leftWidth - fadeWidth);
                const maskGrad = actx.createLinearGradient(maskStart, 0, leftWidth, 0);
                maskGrad.addColorStop(0.00, 'rgba(255,255,255,1)');
                maskGrad.addColorStop(0.35, 'rgba(255,255,255,0.95)');
                maskGrad.addColorStop(0.60, 'rgba(255,255,255,0.75)');
                maskGrad.addColorStop(0.80, 'rgba(255,255,255,0.45)');
                maskGrad.addColorStop(0.92, 'rgba(255,255,255,0.18)');
                maskGrad.addColorStop(1.00, 'rgba(255,255,255,0)');

                actx.globalCompositeOperation = 'destination-in';
                actx.fillStyle = maskGrad;
                actx.fillRect(0, 0, leftWidth, leftHeight);
                actx.globalCompositeOperation = 'source-over';

                
                ctx.drawImage(avatarCanvas, 0, 0);

                // the blend shit
                const overlay = ctx.createLinearGradient(leftWidth - fadeWidth, 0, leftWidth + fadeWidth, 0);
                overlay.addColorStop(0.00, 'rgba(0,0,0,0)');
                overlay.addColorStop(0.20, 'rgba(0,0,0,0.04)');
                overlay.addColorStop(0.45, 'rgba(0,0,0,0.12)');
                overlay.addColorStop(0.70, 'rgba(0,0,0,0.28)');
                overlay.addColorStop(1.00, 'rgba(0,0,0,0.70)');
                ctx.fillStyle = overlay;
                ctx.fillRect(leftWidth - fadeWidth, 0, fadeWidth * 2, leftHeight);

            } catch (avatarError) {
                console.error(' Failed to load user avatar, skipping image step:', avatarError);
            }

            // 3. Quote text (right zone)
            ctx.fillStyle  = '#ffffff';
            ctx.textAlign  = 'center';
            ctx.font       = '45px sans-serif';
            wrapText(ctx, quoteText, 900, 260, 450, 55);

            // 4. Display name
            ctx.font       = 'bold 36px sans-serif';
            ctx.fillStyle  = '#ffffff';
            ctx.fillText(`- ${displayName}`, 900, 460);

            // 5. Handle sub-caption
            ctx.font       = '28px sans-serif';
            ctx.fillStyle  = '#777777';
            ctx.fillText(usernameTag, 900, 505);

            // 6. Ship it
            const buffer        = canvas.toBuffer('image/png');
            const fileAttachment = new AttachmentBuilder(buffer, { name: 'deep-quote.png' });
            await interaction.editReply({ files: [fileAttachment] });

        } catch (error) {
            console.error('Canvas compilation error:', error);
            await interaction.editReply({
                content: ' Failed to render quote due to an internal graphics exception.'
            });
        }
    }
});

function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';

    for (let n = 0; n < words.length; n++) {
        const testLine  = line + words[n] + ' ';
        const testWidth = context.measureText(testLine).width;
        if (testWidth > maxWidth && n > 0) {
            context.fillText(line, x, y);
            line = words[n] + ' ';
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    context.fillText(line, x, y);
}

client.login(process.env.DISCORD_TOKEN);