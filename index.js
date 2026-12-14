require("dotenv").config();

const { App } = require("@slack/bolt");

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

app.event("member_joined_channel", async ({event, client}) => {
  if (event.channel === `C0BPRKH1EUR`) {
    await client.chat.postMessage ({
      channel : event.channel,
      text: `*WELCOME TO <#C0BPRKH1EUR>* :shard: <@${event.user}> :hii:\n_Make sure to give a read to the <canvas!|https://hackclub.enterprise.slack.com/docs/T0266FRGM/F0CT5DN4TT2>_ :3c:\n* _Ping me in a message to know more about Lucknow!_`
    })
  };
});

(async () => {
  await app.start();
  console.log("Up!")
})();