import { ChatMistralAI } from "@langchain/mistralai";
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
const model = new ChatMistralAI({
    model: "mistral-small",
    apiKey: process.env.MISTRAL_API_KEY,
});
var agent = createAgent({ model: model, tools: [searchInternet] });



export const genearateResponse = async (messages) => {

    try {
        const result = await agent.invoke({
            messages: messages.map((msg) => {
                if (msg.role === "ai") return new AIMessage(msg.content);
                if (msg.role === "user") return new HumanMessage(msg.content);
            }),
        });
        return result.messages.at(-1).content;
    } catch (error) {
        console.log(error.message)
        return "Something went wrong"
    }
};

export const generateTitle = async (message) => {
    try {
        const title = await model.invoke([
            new SystemMessage(`You have to generate the title for the conversation based on the first message User will provide you the first message of that chat and capture the essense of the chat and set the title for particular chat in 2-4 words`),
            new HumanMessage(`you have to genearte a title for a chat conversation based on the following  first message${message}`)
        ]);
        return title.content;
    } catch (error) {
        console.log(error.message)
        return "Something went wrong"
    }
}
