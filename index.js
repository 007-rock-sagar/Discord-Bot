import 'dotenv/config';
import { Client, Events, GatewayIntentBits } from 'discord.js';
import { start } from 'node:repl';



const client = new Client({
  intents: [GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent],
});

client.on("messageCreate", (message) => {
    console.log(`Message info : ${message.content}`);
  console.log(message);
  if(message.author.bot)return;

  if(message.content.startsWith("createurl")){
    return message.reply({
       content:"Generating Short Id for "+url,
    });
  }


 else{ message.reply({
    content:"Hi from your supportBot",
  })
};
});


client.on('interactionCreate',async(interaction)=>{
    if(!interaction.isChatInputCommand())return;

    if(interaction.commandName==='ping')console.log(interaction);
      await  interaction.reply("Pong from Bot")

})


client.login("process.env.DISCORD_TOKEN");