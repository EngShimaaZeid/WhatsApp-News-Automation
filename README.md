# WhatsApp News Bot

A WhatsApp automation bot that delivers real-time news articles based on user input. Built with `whatsapp-web.js` and powered by the Newsdata.io API, this bot asks users for a topic and returns the latest top 3 news articles.

> Note: This is part of the AppRoute-WhatsApp-Automation suite — a modular system for routing WhatsApp interactions using external APIs.

---

## Features

- Simple conversation flow: Ask → Respond → Reset
- Fetches real-time news from [Newsdata.io](https://newsdata.io)
- Lightweight interaction using user state tracking
- Local authentication (no QR scan on restart)
- Headless mode for background operation

## Technologies Used

- [Node.js](https://nodejs.org) – JavaScript runtime
- [whatsapp-web.js](https://wwebjs.dev) – WhatsApp Web automation library
- [Newsdata.io API](https://newsdata.io) – Real-time news data provider
- `node-fetch` – HTTP client for API calls
- `qrcode-terminal` – QR code generation for login

## Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm
- A WhatsApp account (for pairing)

### 2. Clone & Install

```bash
git clone https://github.com/EngShimaaZeid/AppRoute-WhatsApp-Automation.git
cd AppRoute-WhatsApp-Automation
npm install