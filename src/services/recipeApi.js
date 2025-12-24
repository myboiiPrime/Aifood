// src/services/recipeApi.js
// TheMealDB API service

import { API } from '../constants';

/**
 * Search recipes by ingredient
 * @param {string} ingredient - The ingredient to search for
 * @returns {Promise<Object[]|null>} - Array of meal objects or null if none found
 */
export const searchRecipesByIngredient = async (ingredient) => {
    const url = `${API.THEMEALDB.SEARCH_BY_INGREDIENT}?i=${encodeURIComponent(ingredient)}`;

    const response = await fetch(url);
    const data = await response.json();

    return data.meals; // Returns array of meals or null
};

/**
 * Get full recipe details by ID
 * @param {string} recipeId - The meal ID from TheMealDB
 * @returns {Promise<Object|null>} - Full meal object or null if not found
 */
export const getRecipeDetails = async (recipeId) => {
    const url = `${API.THEMEALDB.LOOKUP_BY_ID}?i=${recipeId}`;

    const response = await fetch(url);
    const data = await response.json();

    return data.meals ? data.meals[0] : null;
};
