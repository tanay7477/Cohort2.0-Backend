import "dotenv/config";
import readline from "readline/promises";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, tool, createAgent } from "langchain";
import { sendEmail } from "./mail.service.js";
import * as z from "zod";//use most for type,format

const emailTool = tool(sendEmail, {
    //ai ko nnahi pta hota ki kisi function ka use kya hai, isliye hum usko bata dete hai ki ye function email bhejne ke liye use hota hai
    name: "emailTool",
    description: "Use this tool to send an email",
    schema: z.object({
        to: z.string().describe("The recipient's email address"),
        html: z.string().describe("The HTML content of the email"),
        subject: z.string().describe("The subject of the email"),
    }),
});
//ai ko btane ka ek format hota hai ki ye function email bhejne ke liye use hota hai, aur iske parameters kya hai, aur unka format kya hai. zod ka use karke hum ai ko btate hai ki ye parameters string hone chahiye, aur unka description kya hai.
//so hum agent create karte hai, jisme hum model aur tools pass karte hai. model me hum google generative ai ka model use karte hai, aur tools me hum emailTool pass karte hai. agent ko call karne ke liye hum invoke method ka use karte hai, jisme hum messages pass karte hai. messages me hum user ke input aur ai ke response ko store karte hai.

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.8-flash",   // AI Studio me jo free model dikhe wahi naam likho
    apiKey: process.env.GOOGLE_API_KEY,
});


const agent = createAgent({
    model,
    tools: [emailTool],
});

const messages = [];

while (true) {
    const userInput = await rl.question("\x1b[32mYou:\x1b[0m ")
    messages.push(new HumanMessage(userInput));

    const response = await agent.invoke({ messages });
    const last = response.messages[response.messages.length - 1];
    messages.push(last);

    console.log(`\x1b[34m[AI]\x1b[0m ${last.content}`);
}

rl.close()