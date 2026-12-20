require("dotenv").config();

const { App } = require("@slack/bolt");

const { GoogleGenAI } = require("@google/genai");

const { systeminstructions } = require("./config.js");

const ai = new GoogleGenAI({
  apiKey : process.env.GEMINI_API_KEY,
});

// function for google-genAI
async function gemaicall(model,prompt,systeminstructions) { // https://aistudio.google.com/docs/api-key?codelanguage=javascript
  const output = await ai.models.generateContent ({
    model: model,
    contents: prompt,
    config: {
      systemInstruction :systeminstructions
    }
  });

  return output.text;
};

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/welcome-to-lucknow", async({command,ack,respond}) => {
  await ack();
  const wikipedia_url = "https://en.wikipedia.org/wiki/Lucknow";
  const github_url = "https://github.com/Mk1A-Falcon/Lucknow"; 
  await respond({
    text:`Hiya :hii: Welcome to <#C0BPRKH1EUR>\n* Check out <${wikipedia_url}|Wikipedia> to learn more about Lucknow!\n* Check out <@U0CSDTHGS3W>'s Repo <${github_url}|here!>`
  });
});

app.command("/welcome-to-lucknow-help", async ({command,ack,respond}) => {
  await ack();
  await respond ({
    text: `Oooo a docs reader :3c:\n* */welcome-to-lucknow* : Tells basic information about the slackbot!
    * *Welcome Message* : Checks the *member_joined_channel* event and welcomes user!
    * *Pre-Formatted Replies* :  Automatically responds to basic queries like "What is Lucknow"(case insensitive)
    * *App Mentions (AI)* : Auto responds using *GoogleGenAI* with suitable models! (base = gemini 3.5 flash lite)`
      });
});

app.message(/What is Lucknow/i, async ({message,say}) => {
  try{
    if(message.subtype === "bot_message") return;
    await say ({
      text: `Consider reading the <https://hackclub.enterprise.slack.com/docs/T0266FRGM/F0CT5DN4TT2|canvas>! :3c:`,
      thread_ts: message.ts,
    });
  }
  catch (errrrr){
    console.log(errrrr);
    await say ({
      text: "Just google it vro :wilted-rose:\n\n*Error:* Slack Api failed to connect. :3d-sad-emoji:"
    })
  };
});

app.event("app_mention", async({event,client,say}) => {
  const prompt = event.text;
  const thread_ts = event.thread_ts;
  let result;
  try {
    await client.chat.postEphemeral ({
      text: `*Loading* :thinkies:`,
      channel: event.channel,
      user: event.user,
      thread_ts: thread_ts,
    });
    try {
      result = await gemaicall("gemini-3.5-flash-lite", prompt, systeminstructions);
      await say ({
        text: result,
        thread_ts: thread_ts
      });
    }
    catch (err) {
      console.log(err);
      result = await gemaicall("gemini-3.1-flash-lite", prompt, systeminstructions);
      await say ({
        text:  result,
        thread_ts: thread_ts
      });
    }
  }
  catch (err) {
    console.log(err);
    await say ({
      text: `bot was unable to send messages :3d-sad-emoji:\n\nPlease contact <@U0AE3R4FR3R> if you feel this is an error. :pf:`
    })
  };
});

app.event("member_joined_channel", async ({event, client}) => {
  if (event.channel === `C0BPRKH1EUR`) {
    await client.chat.postMessage ({
      channel : event.channel,
      text: `*WELCOME TO <#C0BPRKH1EUR>*:shard: <@${event.user}> :hii:\nMake sure to give a read to the <https://hackclub.enterprise.slack.com/docs/T0266FRGM/F0CT5DN4TT2|canvas!>\n\n• _Ping me in a message to know more about Lucknow! :3c:_`
    })
  };
});

(async () => {
  await app.start();
  console.log("Up!")
})();