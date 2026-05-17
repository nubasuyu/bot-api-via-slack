require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

// Respond to /hello command
app.command('/hello', async ({ command, ack, say }) => {
  await ack(); // Acknowledge command receipt
  await say(`👋 Hello, <@${command.user_id}>! Welcome to the Slack Bot Exercise.`);
});

// Listen for messages in channels
app.message(async ({ event, say, logger }) => {
  // Avoid responding to bot messages or own messages
  if (event.subtype || event.bot_id || event.user === app.botUserId) return;
  
  logger.info(`Message received: ${event.text} from user ${event.user}`);
  
  // Optional: Echo with prefix (customize as needed)
  // await say(`You said: ${event.text}`);
});

// Error handler
app.error(async (error) => {
  console.error('Bot error:', error);
});

// Start the bot
(async () => {
  await app.start(process.env.PORT || 3000);
  console.log('✅ Slack bot is running!');
})();