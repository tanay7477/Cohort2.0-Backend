import dotenv from "dotenv";
dotenv.config();
import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import {
  ChatGoogleGenerativeAI,
  GoogleGenerativeAIEmbeddings,
} from "@langchain/google-genai";
import { Pinecone } from "@pinecone-database/pinecone";
import fs from "fs";

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY }); // reads PINECONE_API_KEY
const index = pc.index("rag-gemini");

// let dataBuffer = fs.readFileSync("./Tejas_and_Ritika_Love_Story.pdf");

// const parser = new PDFParse({
//     data: dataBuffer,
// });

// const data = await parser.getText();

const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-embedding-001", // AI Studio / docs mein current naam check karo
});

// console.log(data);

// const splitter = new RecursiveCharacterTextSplitter({
//     chunkSize: 150,
//     chunkOverlap: 0,
// });

// const chunks = await splitter.splitText(data.text);

// console.log(chunks,chunks.length);

// const docs = await Promise.all(chunks.map(async (chunk) => {
//   const embedding = await embeddings.embedQuery(chunk);
//   return {
//     text: chunk,
//     embedding: embedding,
//   };
// }));

// console.log(docs, docs.length);

// const result = await index.upsert({
//     records: docs.map((doc, i) => ({
//         id: `doc-${i}`,
//         values: doc.embedding,
//         metadata: { text: doc.text },
//     })),
// });

// console.log(result);

//* hamara data upload ho gaya hai, ab aap index mein search kar sakte ho.isliye code comment out kar diya hai.

const quaeryEmbedding = await embeddings
  .embedQuery("tell me about chai conversation")
  .then(async (queryEmbedding) => {
    const queryResponse = await index.query({
      vector: queryEmbedding,
      topK: 3,
      includeMetadata: true,
    });
    console.log(JSON.stringify(queryResponse));
  });
