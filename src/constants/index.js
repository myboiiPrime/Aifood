// src/constants/index.js
// Centralized configuration and constants

// API Endpoints
export const API = {
    NEBIUS: {
        ENDPOINT: 'https://api.studio.nebius.ai/v1/chat/completions',
        MODEL: 'Qwen/Qwen2.5-VL-72B-Instruct',
    },
    THEMEALDB: {
        SEARCH_BY_INGREDIENT: 'https://www.themealdb.com/api/json/v1/1/filter.php',
        LOOKUP_BY_ID: 'https://www.themealdb.com/api/json/v1/1/lookup.php',
    },
};

// Available allergies for user selection
export const ALLERGIES = ['Peanuts', 'Dairy', 'Gluten', 'Shellfish', 'Soy'];

// AI Configuration
export const AI_CONFIG = {
    MAX_TOKENS_INGREDIENTS: 100,
    MAX_TOKENS_NUTRITION: 350,
    IMAGE_RESIZE_WIDTH: 500,
    IMAGE_QUALITY: 0.7,
};

// App Theme Colors
export const COLORS = {
    primary: '#4682B4',
    danger: '#FF6347',
    success: '#28a745',
    warning: '#ffc107',
    background: '#f0f0f0',
    white: '#ffffff',
    gray: '#ccc',
    darkGray: '#333',
    lightGray: '#555',
    safeBackground: '#d4edda',
    safeBorder: '#c3e6cb',
    unsafeBackground: '#f8d7da',
    unsafeBorder: '#f5c6cb',
    nutritionBackground: '#f0f8ff',
};
