import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function generateSnippet(articleContent: string): Promise<string> {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `Summarize the following article in exactly 2 sentences. Be concise and informative:\n\n${articleContent.slice(0, 2000)}`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const snippet = response.text();

        return snippet.trim();
    } catch (error) {
        console.error('Error generating snippet with Gemini:', error);
        // Fallback: create a simple snippet from the first 200 characters
        const fallback = articleContent.slice(0, 200).trim();
        return fallback + (articleContent.length > 200 ? '...' : '');
    }
}
