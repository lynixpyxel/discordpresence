const express = require("express");
const { Client, SpotifyRPC, RichPresence } = require("discord.js-selfbot-v13");

const app = express();
const PORT = process.env.PORT || 3000;


const client = new Client();

client.on("ready", async () => {
  console.log(`${client.user.username} is ready!`);

  
  const getExtendURL = await RichPresence.getExternal(
    client,
    "216749007226642432", // Roblox Application ID
    "https://i.pinimg.com/736x/e4/ae/61/e4ae61a9804eeda0dda506c0b43a552a.jpg"
  );
  //Roblox
  const status = new RichPresence(client)
    .setApplicationId("216749007226642432")
    .setType("PLAYING")
    .setURL("https://www.roblox.com/games/537413528/Build-A-Boat-For-Treasure")
    .setState("Playing with her")
    .setName("Roblox")
    .setDetails("Love u forever")
    .setParty({ max: 999999, current: 1 })
    .setStartTimestamp(Date.now())
    .setAssetsLargeImage(getExtendURL[0].external_asset_path)
    .setAssetsLargeText("Made with love")
    .setAssetsSmallImage(getExtendURL[0].external_asset_path)
    .setAssetsSmallText("Lymn1x SelfBot")
    .setPlatform("desktop");

  //Livestream
  const strim = new RichPresence(client)
    .setApplicationId("216749007226642432")
    .setType("STREAMING")
    .setURL("https://www.twitch.tv/lymn1x")
    .setName("♡♡♡")
    .setDetails("in Love 💕")
    .setState("Playing with her")
    .setStartTimestamp(Date.now())
    .setAssetsLargeImage(getExtendURL[0].external_asset_path)
    .setAssetsLargeText("Streaming with love ♡");

  //Spotify
  let ppek = Date.now();
  const spotify = new SpotifyRPC(client)
    .setAssetsLargeImage("spotify:ab67706c0000d72c347f5d97c447451abd6a04af")
    .setAssetsSmallImage("spotify:ab67706c0000d72c347f5d97c447451abd6a04af")
    .setAssetsLargeText("Lymn1x Pyxel")
    .setState('console.log("i miss u")')
    .setDetails("404 Sleep Not Found, still thinking of u")
    .setStartTimestamp(ppek)
    .setEndTimestamp(ppek + 1_000 * (999 * 3600 + 56))
    .setSongId("5wGsHz4u8LopZlpwIZO60q")
    .setAlbumId("1KTCTx7g1q1A8GkbtLDD2D")
    .setArtistIds("31isqjbwshbarkum2fgq3edjaxsi");

  
  client.user.setPresence({ activities: [spotify, strim, status] });
});


app.get("/", (req, res) => {
  res.send("Selfbot Rich Presence is running... 💜");
});

// keep alive
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


client.login(process.env.TOKEN);
