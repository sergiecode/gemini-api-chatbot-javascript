# Gemini API ChatBot - JavaScript Console App

A minimal JavaScript console terminal chat application using Google's Gemini API.

## 🚀 Created by Sergie Code

**Follow me for more programming content:**
- 📸 **Instagram**: https://www.instagram.com/sergiecode
- 🧑🏼‍💻 **LinkedIn**: https://www.linkedin.com/in/sergiecode/
- 📽️ **YouTube**: https://www.youtube.com/@SergieCode
- 😺 **GitHub**: https://github.com/sergiecode
- 👤 **Facebook**: https://www.facebook.com/sergiecodeok
- 🎞️ **TikTok**: https://www.tiktok.com/@sergiecode
- 🕊️ **Twitter**: https://twitter.com/sergiecode
- 🧵 **Threads**: https://www.threads.net/@sergiecode

## 📋 Features

- 💬 Interactive console chat with Gemini AI
- 🔄 Maintains conversation history
- 🎨 Clean and user-friendly interface
- 🔐 Secure API key management with .env
- ⚡ Fast and lightweight

## 🛠️ Installation

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up your environment variables:**
   - Copy `.env.template` to `.env`: `copy .env.template .env`
   - Open `.env` and replace `your_gemini_api_key_here` with your actual Gemini API key
   - Get your API key from: https://makersuite.google.com/app/apikey
   - Make sure the `.env` file is in your `.gitignore` (already included)

## 🚀 Usage

**Start the chatbot:**
```bash
npm start
```

or

```bash
node index.js
```

**How to use:**
- Type your messages and press Enter
- The AI will respond to your questions
- Type `exit` or `quit` to end the conversation
- Conversation history is maintained during the session

## 📁 Project Structure

```
gemini-api-chatbot-javascript/
├── index.js          # Main application file
├── package.json      # Project dependencies and scripts
├── .env             # Environment variables (API key) - Create from template
├── .env.template    # Environment variables template
├── .gitignore       # Git ignore file
└── README.md        # This file
```

## 🔧 Dependencies

- `@google/generative-ai`: Google's Gemini AI SDK
- `dotenv`: Environment variable management
- `readline`: Built-in Node.js module for console input

## 🛡️ Security

- API keys are stored in `.env` file
- `.env` file is included in `.gitignore` to prevent accidental commits
- Never commit API keys to version control

## 🤝 Contributing

Feel free to fork this project and submit pull requests. For major changes, please open an issue first.

---

**Made with ❤️ by Sergie Code**

Don't forget to follow me on social media for more programming tutorials and tips!
