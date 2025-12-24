// src/utils/ingredientParser.js
// Utility functions for ingredient parsing

/**
 * Extracts ingredients from a TheMealDB meal object
 * @param {Object} meal - The meal object from TheMealDB API
 * @returns {string[]} - Array of formatted ingredient strings (e.g., "1 cup flour")
 */
export const extractIngredients = (meal) => {
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== '') {
            const formattedMeasure = measure ? measure.trim() : '';
            const formattedIngredient = ingredient.trim();
            ingredients.push(`${formattedMeasure} ${formattedIngredient}`.trim());
        }
    }

    return ingredients;
};

/**
 * Parses a comma-separated ingredient string into an array
 * @param {string} content - Comma-separated ingredient string
 * @returns {string[]} - Array of individual ingredients
 */
export const parseIngredientString = (content) => {
    return content
        .split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0);
};
