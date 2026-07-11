import { tavily as Tavily } from '@tavily/core';

const tavily = Tavily({
    apiKey: process.env.TAVILY_API_KEY,
});

export const searchInternetTool = async ({ query }) => {
    try {
        const results = await tavily.search(query, {
            maxResults: 2,
            searchDepth: "advanced",
            days: 7
        })

        return JSON.stringify(results.results)
    } catch (error) {
        console.log(error.message)
        return null;
    }
}

