# Lucknow 
A welcomer slackbot for [#lucknow](https://hackclub.enterprise.slack.com/archives/C0BPRKH1EUR) for the hackclub workspace! Based on Gemini 3.5/3.1 flash lite models for an AI overview and experience! (works really good at a chatterbox lol).  
Utilises events, commands, api fetches and pre-formatted responses using app.message too.
## Key points Include-
+ **/welcome-to-lucknow** : Tells basic information about the slackbot!
+ **/welcome-to-lucknow-help** : Tells user about this section in live chat.
+ **Welcome Message** : Checks the *member_joined_channel* event and welcomes user!
+ **Pre-Formatted Replies** :  Automatically responds to basic queries like "What is Lucknow"(case insensitive)
+ **App Mentions (AI)** : Auto responds using *GoogleGenAI* with suitable models! (base = gemini 3.5 flash lite)

## Project in Action-
<img src="./VIEWME/image.png">

## Local Setup Instructions-
1. Create a app from api.slack.com/apps.
2. Make sure your bot has the following enabled-
    + Bot Events - app_mention, member_joined_channel, message.channels, message.groups, message.im
    + Bot Token Scopes - app_mentions:read, channels:history, channels:read, chat:write, commands, groups:history, groups:read, im:history, mpim:read, users:read  

3. In a appropriate repo folder, open terminal/powershell and run the following commands-  
```
git clone https://github.com/Mk1A-Falcon/Lucknow.git
cd Lucknow
cp .env.example .env 
# ^^ add your own tokens from googlestudio
cp config.example.js .js
# ^^ add a appropriate system prompt for your own bot!
npm install
# ^^ installs all dependencies
node index.js
```


### Random Links-
