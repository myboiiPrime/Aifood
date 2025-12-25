// App.js
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import RecipeListScreen from './src/screens/RecipeListScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';

// Services
import { searchRecipesByIngredient, getRecipeDetails } from './src/services/recipeApi';
import { analyzeRecipeNutrition } from './src/services/nebiusAi';

// Utils
import { extractIngredients } from './src/utils/ingredientParser';

// Constants
import { COLORS } from './src/constants';

export default function App() {
    // State
    const [selectedAllergies, setSelectedAllergies] = useState([]);
    const [currentView, setCurrentView] = useState('Home');
    const [detectedIngredients, setDetectedIngredients] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [nutritionData, setNutritionData] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [dietaryPreference, setDietaryPreference] = useState('Standard');
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Toggle allergy selection
    const toggleAllergy = (allergy) => {
        if (selectedAllergies.includes(allergy)) {
            setSelectedAllergies(selectedAllergies.filter(a => a !== allergy));
        } else {
            setSelectedAllergies([...selectedAllergies, allergy]);
        }
    };

    // Handle image analysis result
    const handleAnalyze = async (ingredients) => {
        if (!ingredients || ingredients.length === 0) {
            Alert.alert('No ingredients detected', 'Please try again.');
            return;
        }

        // Store all detected ingredients
        setDetectedIngredients(ingredients);

        try {
            // Use the first ingredient for recipe search
            const meals = await searchRecipesByIngredient(ingredients[0]);

            if (meals) {
                setRecipes(meals);
                setCurrentView('RecipeList');
            } else {
                Alert.alert('No recipes found', `We couldn't find any recipes for "${ingredients[0]}".`);
            }
        } catch (error) {
            console.error('Recipe fetch error:', error);
            Alert.alert('Error', 'Failed to fetch recipes. Please check your internet connection.');
        }
    };

    // Handle recipe selection
    const handleSelectRecipe = async (recipeId) => {
        setLoadingDetail(true);
        setCurrentView('RecipeDetail');
        setNutritionData(null);

        try {
            // Fetch full recipe details
            const meal = await getRecipeDetails(recipeId);

            if (!meal) {
                Alert.alert('Error', 'Failed to load recipe details.');
                setCurrentView('RecipeList');
                return;
            }

            setSelectedRecipe(meal);

            // Extract ingredients and analyze nutrition
            const ingredients = extractIngredients(meal);
            const nutrition = await analyzeRecipeNutrition(meal, ingredients, selectedAllergies, dietaryPreference);

            if (nutrition) {
                setNutritionData(nutrition);
            }
        } catch (error) {
            console.error('Error fetching recipe detail:', error);
            Alert.alert('Error', 'Failed to load recipe details.');
            setCurrentView('RecipeList');
        } finally {
            setLoadingDetail(false);
        }
    };

    // Render current view
    const renderView = () => {
        switch (currentView) {
            case 'Home':
                return (
                    <HomeScreen
                        selectedAllergies={selectedAllergies}
                        onToggleAllergy={toggleAllergy}
                        onSnapAndCook={() => setCurrentView('SnapAndCook')}
                        dietaryPreference={dietaryPreference}
                        isProfileOpen={isProfileOpen}
                        setIsProfileOpen={setIsProfileOpen}
                        onSelectPreference={setDietaryPreference}
                    />
                );

            case 'SnapAndCook':
                return (
                    <CameraScreen
                        onAnalyze={handleAnalyze}
                        onBack={() => setCurrentView('Home')}
                    />
                );

            case 'RecipeList':
                return (
                    <RecipeListScreen
                        detectedIngredients={detectedIngredients}
                        recipes={recipes}
                        selectedAllergies={selectedAllergies}
                        onSelectRecipe={handleSelectRecipe}
                        onBack={() => setCurrentView('Home')}
                    />
                );

            case 'RecipeDetail':
                return (
                    <RecipeDetailScreen
                        loading={loadingDetail}
                        recipe={selectedRecipe}
                        nutritionData={nutritionData}
                        onBack={() => setCurrentView('RecipeList')}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <View style={styles.container}>
            {renderView()}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingTop: 50,
    },
});
