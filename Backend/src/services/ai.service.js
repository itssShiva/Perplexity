import { ChatMistralAI } from "@langchain/mistralai";
import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";

const model = new ChatMistralAI({
    model: "mistral-small",
    apiKey: process.env.MISTRAL_API_KEY,
});


export const genearateResponse = async (messages) => {

    try {
        const result = await model.invoke(messages.map(msg => {
            if (msg.role == 'ai') return new AIMessage(msg.content)
            else if (msg.role == 'user') return new HumanMessage(msg.content)
        }));
        return result.content;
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
