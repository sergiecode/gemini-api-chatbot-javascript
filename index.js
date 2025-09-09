import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import readline from 'readline';

// Load environment variables
dotenv.config();

class GeminiChatBot {
    constructor() {
        this.apiKey = process.env.GEMINI_API_KEY;
        
        if (!this.apiKey) {
            console.error('❌ Error: GEMINI_API_KEY not found in environment variables');
            process.exit(1);
        }

        this.genAI = new GoogleGenerativeAI(this.apiKey);
        this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        this.chatHistory = [];
    }

    displayWelcome() {
        console.log('\n🤖 ===== Gemini AI ChatBot =====');
        console.log('💻 Created by: Sergie Code');
        console.log('📱 Follow me on:');
        console.log('   📸 Instagram: https://www.instagram.com/sergiecode');
        console.log('   🧑🏼‍💻 LinkedIn: https://www.linkedin.com/in/sergiecode/');
        console.log('   📽️ YouTube: https://www.youtube.com/@SergieCode');
        console.log('   😺 GitHub: https://github.com/sergiecode');
        console.log('   👤 Facebook: https://www.facebook.com/sergiecodeok');
        console.log('   🎞️ TikTok: https://www.tiktok.com/@sergiecode');
        console.log('   🕊️ Twitter: https://twitter.com/sergiecode');
        console.log('   🧵 Threads: https://www.threads.net/@sergiecode');
        console.log('\n💬 Start chatting! Type "exit" or "quit" to end the conversation.');
        console.log('================================\n');
    }

    async sendMessage(message) {
        try {
            console.log('🤔 Thinking...');
            
            const chat = this.model.startChat({
                history: this.chatHistory
            });

            const result = await chat.sendMessage(message);
            const response = await result.response;
            const text = response.text();

            // Add to chat history
            this.chatHistory.push(
                { role: "user", parts: [{ text: message }] },
                { role: "model", parts: [{ text: text }] }
            );

            return text;
        } catch (error) {
            console.error('❌ Error sending message:', error.message);
            return 'Sorry, I encountered an error. Please try again.';
        }
    }

    async startChat() {
        this.displayWelcome();

        const askQuestion = () => {
            this.rl.question('🧑‍💻 You: ', async (input) => {
                const message = input.trim();

                if (message.toLowerCase() === 'exit' || message.toLowerCase() === 'quit') {
                    console.log('\n👋 Thanks for chatting! Goodbye!');
                    console.log('🔔 Don\'t forget to follow Sergie Code for more programming content!');
                    this.rl.close();
                    return;
                }

                if (message === '') {
                    console.log('⚠️  Please enter a message.');
                    askQuestion();
                    return;
                }

                try {
                    const response = await this.sendMessage(message);
                    console.log('\n🤖 Gemini:', response);
                    console.log(''); // Empty line for better readability
                } catch (error) {
                    console.error('❌ Error:', error.message);
                }

                askQuestion();
            });
        };

        askQuestion();
    }
}

// Start the chatbot
const chatBot = new GeminiChatBot();
chatBot.startChat().catch(console.error);
