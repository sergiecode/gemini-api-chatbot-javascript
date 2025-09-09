import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import readline from 'readline';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const askQuestion = () => {
    rl.question('You: ', async (input) => {
        if (input.toLowerCase() === 'exit') {
            rl.close();
            return;
        }

        try {
            const result = await model.generateContent(input);
            console.log('Gemini:', result.response.text());
        } catch (error) {
            console.log('Error:', error.message);
        }

        askQuestion();
    });
};

console.log('Gemini ChatBot - Type "exit" to quit');
askQuestion();
