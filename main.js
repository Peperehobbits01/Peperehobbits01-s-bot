const Discord = require("discord.js")
const {ActivityType} = require("discord.js");
const loadCommands = require("./src/Loaders/loadCommands")
const loadEvents = require("./src/Loaders/loadEvents")
const os = require("node:os");
const botLogsFile = require("./src/Fonctions/botLogsFile.js");
require("dotenv").config({ quiet: true });
const bot = new Discord.Client({
	intents: 3276799,
	presence: {
		activities: [{
			name: process.env.BOT_STATUS,
			type: ActivityType.Watching
		}],
		status: "online"
	}
})

bot.commands = new Discord.Collection()
bot.buttons = new Discord.Collection()
bot.function = {
	bigNumberFormatter: require("./src/Fonctions/bigNumberFormatter.js"),
	botLogsFile: require("./src/Fonctions/botLogsFile"),
	checkAllYouTubeChannels: require("./src/Fonctions/checkNewYouTubeVideos"),
	processExpiredBans: require("./src/Fonctions/checkTempBanUsers"),
	checkAllTwitchChannels: require("./src/Fonctions/checkTwitchChannelsLive.js"),
	createId: require("./src/Fonctions/createId.js"),
	levenshteinDistance: require("./src/Fonctions/levenshteinDistance.js"),
	executeQuery: require("./src/Fonctions/databaseConnect.js"),
	getMessageImage: require("./src/Fonctions/getMessageImage.js"),
	secondsToHms: require("./src/Fonctions/secondsToHms"),
	shuffleArray: require("./src/Fonctions/shuffleArray.js"),
	voiceCallXpCalculation: require("./src/Fonctions/voiceCallXpCalculation.js"),
}

botLogsFile.debug("Le mode débogage est actif !")
botLogsFile.info(`Tourne sur ${os.type()} ${os.release()} sur l'architecture : ${os.arch()}.`)

loadEvents(bot);
loadCommands(bot).then(() =>
	bot.login(process.env.DISCORD_TOKEN)
);

process.on("unhandledRejection", (reason) => {
	botLogsFile.error("Unhandled promise rejection", reason);
});

process.on("uncaughtException", (error) => {
	botLogsFile.error("Uncaught exception", error);
	process.exit(1);
});

process.on('SIGINT', () => {
	botLogsFile.info('Réception de SIGINT. Déconnexion du bot...');
	bot.destroy().then(() => {
		botLogsFile.info('Réception de SIGINT. Déconnexion du bot réussie.')
		process.exit(0);
	})
});

process.on('SIGTERM', () => {
	botLogsFile.info('Réception de SIGTERM. Déconnexion du bot...');
	bot.destroy().then(() => {
		botLogsFile.info('Réception de SIGTERM. Déconnexion du bot réussie.')
		process.exit(1);
	});
});
