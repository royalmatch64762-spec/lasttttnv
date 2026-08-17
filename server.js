const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Mapping of legacy game filenames/aliases to normalized files
const gameAliasMap = {
  "desert_axe": "Desert Axe - Premium Crash Betting Game.html",
  "desert_axe.html": "Desert Axe - Premium Crash Betting Game.html",
  "Desert Axe - Premium Crash Betting Game.html": "Desert Axe - Premium Crash Betting Game.html",

  "glass_roulette": "Glass Roulette.html",
  "glass_roulette.html": "Glass Roulette.html",
  "Glass Roulette.html": "Glass Roulette.html",

  "neon_spins": "Neon Spins.html",
  "neon_spins.html": "Neon Spins.html",
  "Neon Spins.html": "Neon Spins.html",

  "rocket_mines": "Rocet mines .html",
  "rocket_mines.html": "Rocet mines .html",
  "Rocet mines .html": "Rocet mines .html",
  "Rocet mines.html": "Rocet mines .html",

  "avator": "avator.html",
  "avator.html": "avator.html",
  "aviator": "avator.html",
  "aviator.html": "avator.html",

  "chicken_road": "chicken road russhia.html",
  "chicken_road.html": "chicken road russhia.html",
  "chicken road russhia.html": "chicken road russhia.html",

  "desert_fortune": "desert frortune.html",
  "desert_fortune.html": "desert frortune.html",
  "desert frortune.html": "desert frortune.html",

  "flappy_checkpoint": "flappy_checkpoint.html",
  "flappy_checkpoint.html": "flappy_checkpoint.html",
  "flappycheakpoint .html": "flappy_checkpoint.html",
  "flappycheakpoint.html": "flappy_checkpoint.html",

  "ladder_and_snakes": "ladder_and_snakes.html",
  "ladder_and_snakes.html": "ladder_and_snakes.html",
  "lader and snacks.html": "ladder_and_snakes.html",

  "snakes_and_ladders_2": "snack and landers 2 .html",
  "snakes_and_ladders_2.html": "snack and landers 2 .html",
  "ladders_2": "snack and landers 2 .html",
  "ladders_2.html": "snack and landers 2 .html",
  "snack and landers 2 .html": "snack and landers 2 .html",
  "snack and landers 2.html": "snack and landers 2 .html",

  "tik_tak_win": "tik tak win.html",
  "tik_tak_win.html": "tik tak win.html",
  "tik tak win.html": "tik tak win.html"
};

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('X-Frame-Options', 'ALLOWALL');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/lobby', (req, res) => {
  res.sendFile(path.join(__dirname, 'lobby.html'));
});

// Middleware to resolve game requests smoothly across all devices & URLs
app.use((req, res, next) => {
  try {
    const rawPath = req.path.substring(1);
    const decodedPath = decodeURIComponent(rawPath);

    // Check alias map
    if (gameAliasMap[decodedPath]) {
      const targetFile = path.join(__dirname, gameAliasMap[decodedPath]);
      if (fs.existsSync(targetFile)) {
        return res.sendFile(targetFile);
      }
    }

    if (gameAliasMap[rawPath]) {
      const targetFile = path.join(__dirname, gameAliasMap[rawPath]);
      if (fs.existsSync(targetFile)) {
        return res.sendFile(targetFile);
      }
    }

    // Direct file check
    const directFile = path.join(__dirname, decodedPath);
    if (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
      return res.sendFile(directFile);
    }

    // Direct file check with .html
    if (!decodedPath.endsWith('.html')) {
      const htmlFile = path.join(__dirname, decodedPath + '.html');
      if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) {
        return res.sendFile(htmlFile);
      }
    }
  } catch (err) {
    console.warn("Server path resolution warning:", err.message);
  }
  next();
});

app.use(express.static(__dirname));

// Fallback for any unknown route to lobby or index
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

