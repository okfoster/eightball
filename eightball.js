require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const yesAnswers = [
    "# Nat 20 levels of yes.",
    "# Yes.",
    "# Oh yeah. Ohhhhhh yeah.",
    "# It is certain.",
	"# Without a doubt.",
	"# You may depend on it.",
	"# Yes. But the future is troubled.",
	"# Most likely.",
	"# Probably.",
	"# More likely than not.",
];

const maybeAnswers = [
    "# Maybe.",
    "# Outlook unclear.",
    "# Unsure.",
	"# Maybe not."
];

const noAnswers = [
	"# Nat 1 levels of no.",
	"# NO. No, absolutely not, holy shit.",
    "# No.",
    "# Absolutely not.",
	"# Certainly not.",
	"# More unlikely than not.",
	"# Outlook not good.",
	"# Probably not.",
	"# Most likely not.",
	"# Not yet, but the future is bright.",
	"# No, definitely not.",
];

const whyAnswers = [
    "Sorry. I don’t make the rules.",
	"I don’t know, I’m just a piece of plastic floating in alcohol dude.",
	"Funny",
	"Because I hate you.",
	"Because I love you :) <3",
	"I am homophobic.",
	"Idk",
	"I mean, do you want to ask again?",
	"You’re the one who asked random generation, don’t pin this on me.",
];

function randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
}

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;
	
	if (interaction.commandName === 'shakeshake') {
    await interaction.reply(`
**EightBot Commands**
 **/eightball**
→ Ask the magic 8 ball a question!

**/eightball modifier:adv**
→ More likely to receive a positive response

**/eightball modifier:dis**
→ More likely to receive a negative response

**/why**
→ Dare to question the logic of the 8 ball

**/shakeshake**
→ Shows the help menu
    `);
    return;
}

if (interaction.commandName === 'why') {
    const response = randomChoice(whyAnswers);
    await interaction.reply(response);
    return;
}

    if (interaction.commandName === 'eightball') {
		const modifier = interaction.options.getString('modifier');
		const question = interaction.options.getString('question');
		
		if (!question) {
		await interaction.reply('Ask a question.');
		return;
}

        let responsePool = [
            ...yesAnswers,
            ...maybeAnswers,
            ...noAnswers
        ];

        if (modifier === 'adv') {
            responsePool = [
                ...yesAnswers,
                ...yesAnswers,
                ...maybeAnswers,
                ...noAnswers
            ];
        }

        if (modifier === 'dis') {
            responsePool = [
                ...yesAnswers,
                ...maybeAnswers,
                ...noAnswers,
                ...noAnswers
            ];
        }

        const response = randomChoice(responsePool);
        await interaction.reply(response);
    }
});

client.login(process.env.TOKEN);