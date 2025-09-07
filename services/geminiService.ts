import { GoogleGenAI, Type } from "@google/genai";

// It's assumed that process.env.API_KEY is set in the environment.
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY is not defined in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Generates 15 descriptive prompts for image generation based on a user-provided story.
 * @param story The story provided by the user.
 * @returns A promise that resolves to an array of 15 strings.
 */
export const generateImagePrompts = async (story: string): Promise<string[]> => {
    try {
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Read the following story and generate exactly 15 short, visually descriptive prompts for an image generation AI. Each prompt should describe a distinct scene or key moment from the story. The prompts should be evocative and focus on visual details. Story: "${story}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        prompts: {
                            type: Type.ARRAY,
                            description: "An array of exactly 15 visually descriptive image prompts.",
                            items: {
                                type: Type.STRING,
                                description: "A single, concise image prompt."
                            }
                        }
                    }
                },
            },
        });
        
        const jsonString = result.text.trim();
        const parsed = JSON.parse(jsonString);
        
        if (!parsed.prompts || !Array.isArray(parsed.prompts)) {
            throw new Error("Invalid response format from prompt generation API.");
        }
        
        return parsed.prompts;

    } catch (error) {
        console.error("Error generating image prompts:", error);
        throw new Error("Failed to generate image prompts from the story.");
    }
};

/**
 * Generates a single image from a text prompt.
 * @param prompt The descriptive prompt for the image.
 * @returns A promise that resolves to a base64 encoded image string.
 */
export const generateImageFromPrompt = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `${prompt}. Cinematic, hyper-realistic, dramatic lighting.`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image.imageBytes) {
            return response.generatedImages[0].image.imageBytes;
        } else {
            throw new Error("Image generation returned no images.");
        }
    } catch (error) {
        console.error(`Error generating image for prompt "${prompt}":`, error);
        // Return a more specific error to the caller
        throw new Error(`Failed to generate image for prompt: "${prompt}"`);
    }
};