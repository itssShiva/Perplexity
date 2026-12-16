import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { searchInternetTool } from "./tavily.service.js";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { createAgent } from "langchain";



const searchInternet = tool(
    async ({ query }) => {
        return await searchInternetTool({ query });
    },
    {
        name: "searchInternetTool",
        description: "Search the internet for information",
        schema: z.object({
            query: z.string().describe("The query to search the internet for"),
        }),
    }
);
const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY,
});
var agent = createAgent({ model: model, tools: [searchInternet] });

const toText = (content) => {
    if (typeof content === "string") return content;
    if (Array.isArray(content)) {
        return content.map((part) => (typeof part === "string" ? part : part?.text ?? "")).join("");
    }
    return String(content ?? "");
};

export const genearateResponse = async (messages) => {
    const history = messages
        .filter((msg) => msg.role === "user" || msg.role === "ai")
        .map((msg) => (msg.role === "ai" ? new AIMessage(msg.content) : new HumanMessage(msg.content)));

    try {
        const result = await agent.invoke({ messages: history });
        return toText(result.messages.at(-1).content);
    } catch (error) {
        console.error("AI response failed:", error);
        if (/API key|401|unauthorized/i.test(error.message)) {
            throw new Error("AI service authentication failed. Check GEMINI_API_KEY.");
        }
        throw new Error(error.message || "AI service unavailable");
    }
};

export const generateTitle = async (message) => {
    try {
        const title = await model.invoke([
            new SystemMessage(`You have to generate the title for the conversation based on the first message User will provide you the first message of that chat and capture the essense of the chat and set the title for particular chat in 2-4 words`),
            new HumanMessage(`you have to genearte a title for a chat conversation based on the following  first message${message}`)
        ]);
        return toText(title.content).trim() || "New Chat";
    } catch (error) {
        console.error("Title generation failed:", error);
        return String(message).trim().split(/\s+/).slice(0, 6).join(" ") || "New Chat";
    }
}
