// src/services/nebiusAi.js
// Nebius AI Vision service

import { API, AI_CONFIG } from '../constants';
import { parseIngredientString } from '../utils/ingredientParser';

/**
 * Get the Nebius API key from environment
 * @returns {string|undefined}
 */
const getApiKey = () => process.env.EXPO_PUBLIC_NEBIUS_API_KEY;

/**
 * Analyze an image to detect food ingredients
 * @param {string} base64 - Base64 encoded image
 * @returns {Promise<{success: boolean, ingredients?: string[], error?: string}>}
 */
export const analyzeImageForIngredients = async (base64) => {
    const API_KEY = getApiKey();

    if (!API_KEY) {
        return { success: false, error: 'Nebius API Key is missing in .env' };
    }

    const payload = {
        model: API.NEBIUS.MODEL,
        messages: [
            {
                role: 'user',
                content: [
                    {
                        type: 'text',
                        text: "Identify the food ingredients in this image for a basic database search.\nCRITICAL RULES:\n1. Return ONLY a comma-separated list.\n2. **Generic Terms Only**: Use the simplest form (e.g., 'Chicken' not 'Wings', 'Beef' not 'Brisket').\n3. **Preferred Database Mappings** (Use these EXACT terms if found):\n   - 'Bell Pepper' -> 'Pepper'\n   - 'Corn' -> 'Sweetcorn'\n   - 'Cilantro' -> 'Coriander'\n   - 'Zucchini' -> 'Zucchini'\n   - 'Prawn' -> 'Prawns'\n   - 'Pork Chop' -> 'Pork Chops'\n4. **Plural vs Singular**: Use Singular by default (e.g., 'Egg', 'Onion'), EXCEPT for 'Potatoes', 'Prawns', 'Beans', 'Peas', 'Mushrooms' which should be Plural.\n5. **Remove Adjectives**: 'Pepper' not 'Yellow Pepper', 'Onion' not 'Red Onion'.\n6. No extra punctuation."
                    },
                    {
                        type: 'image_url',
                        image_url: { url: `data:image/jpeg;base64,${base64}` }
                    }
                ]
            }
        ],
        max_tokens: AI_CONFIG.MAX_TOKENS_INGREDIENTS
    };

    try {
        const response = await fetch(API.NEBIUS.ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.status !== 200 || !result.choices || result.choices.length === 0) {
            console.error('Nebius error:', result);
            return { success: false, error: 'Could not analyze the image.' };
        }

        const content = result.choices[0].message.content;
        const ingredients = parseIngredientString(content);

        if (ingredients.length > 0) {
            return { success: true, ingredients };
        } else {
            return { success: false, error: 'No food detected. Try getting closer or better lighting.' };
        }
    } catch (error) {
        console.error('Nebius API error:', error);
        return { success: false, error: 'Failed to connect to AI service.' };
    }
};

/**
 * Analyze recipe for nutrition and allergy safety
 * @param {Object} meal - The meal object from TheMealDB
 * @param {string[]} ingredients - Array of ingredients
 * @param {string[]} allergies - User's selected allergies
 * @param {string} dietaryPreference - User's dietary preference (Standard, Vegetarian, Keto)
 * @returns {Promise<{nutrition?: Object, isSafe?: boolean, healthTip?: string}|null>}
 */
export const analyzeRecipeNutrition = async (meal, ingredients, allergies, dietaryPreference = 'Standard') => {
    const API_KEY = getApiKey();

    if (!API_KEY) {
        console.warn('Nebius API Key missing for nutrition info');
        return null;
    }

    const prompt = `Analyze this recipe: "${meal.strMeal}" containing these ingredients: ${ingredients.join(', ')}.
1. Estimate Nutrition (Calories, Macros).
2. Check against Allergies: ${allergies.join(', ') || 'None'}.
3. **Diet Compliance Check: ${dietaryPreference}**
   - If **'Vegetarian'**: Check for any meat/fish. If found, set isSafe: false and warn the user.
   - If **'Keto'**: Check for high carbs/sugar. If found, set isSafe: false and warn.
4. Return ONLY a JSON object with this structure: { "nutrition": { "calories": "...", "protein": "...", "fat": "...", "carbs": "..." }, "isSafe": boolean, "healthTip": "..." }. Do not use markdown.`;

    const payload = {
        model: API.NEBIUS.MODEL,
        messages: [
            {
                role: 'user',
                content: prompt
            }
        ],
        max_tokens: AI_CONFIG.MAX_TOKENS_NUTRITION
    };

    try {
        const response = await fetch(API.NEBIUS.ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (result.choices && result.choices.length > 0) {
            let content = result.choices[0].message.content;
            // Clean potential markdown code blocks
            content = content.replace(/```json/g, '').replace(/```/g, '').trim();

            try {
                return JSON.parse(content);
            } catch (e) {
                console.error('Failed to parse AI nutrition JSON', e);
                return { healthTip: 'Could not calculate nutrition.', isSafe: true };
            }
        }

        return null;
    } catch (error) {
        console.error('Nebius nutrition API error:', error);
        return null;
    }
};
