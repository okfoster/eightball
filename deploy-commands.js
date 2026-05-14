require('dotenv').config();
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
    new SlashCommandBuilder()
        .setName('eightball')
        .setDescription('Ask the Better Magic 8 Ball a question!')
        .addStringOption(option =>
            option
                .setName('question')
                .setDescription('OoOOooooO...')
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName('modifier')
                .setDescription('Add a modifier')
                .setRequired(false)
                .addChoices(
					{ name: 'adv', value: 'adv' },
					{ name: 'dis', value: 'dis' }
					)
        ),
		
		 new SlashCommandBuilder()
        .setName('shakeshake')
        .setDescription('Shows all bot commands'),
		
		new SlashCommandBuilder()
		.setName('why')
		.setDescription('Dare to question the logic of the magic 8 ball.')
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

rest.put(
    Routes.applicationCommands('1503947656240824351'),
    { body: commands }
).then(() => console.log('Commands registered'));