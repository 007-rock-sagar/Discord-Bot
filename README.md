# Discord Bot 

A modular Discord bot built with Node.js and `discord.js` v14.

## Current Features
- Message listener with basic `createurl` prefix handling and bot-loop protection
- Slash command registration via Discord REST API (`/ping`)
- Environment-based secret management with `dotenv`

## Tech Stack
- Node.js (ES Modules)
- `discord.js` v14
- `dotenv`
- `nodemon`

## Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/007-rock-sagar/discord-bot.git](https://github.com/007-rock-sagar/discord-bot.git)
   cd discord-bot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

4. Register slash commands:
   ```bash
   node command.js
   ```

5. Start the bot:
   ```bash
   npm start
   ```

## Roadmap
- [x] Initial bot setup, message replies, and `/ping` slash command
- [ ] Modular command and event handlers
- [ ] URL shortener backend integration (MongoDB)
- [ ] Rich embeds, buttons, and rate limiting
- [ ] Production deployment