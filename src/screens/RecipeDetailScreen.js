// src/screens/RecipeDetailScreen.js
import React from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet
} from 'react-native';
import { NutritionBadge, SafetyBanner } from '../components';
import { COLORS } from '../constants';
import { extractIngredients } from '../utils/ingredientParser';

/**
 * Screen showing full recipe details with nutrition
 * @param {Object} props
 * @param {boolean} props.loading - Whether data is still loading
 * @param {Object|null} props.recipe - The full recipe object
 * @param {Object|null} props.nutritionData - Nutrition and safety data
 * @param {Function} props.onBack - Callback to go back
 */
export default function RecipeDetailScreen({ loading, recipe, nutritionData, onBack }) {
    if (loading || !recipe) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={{ marginTop: 10 }}>Analyzing Recipe Safety...</Text>
            </View>
        );
    }

    const ingredients = extractIngredients(recipe);
    const nutrition = nutritionData?.nutrition || {};

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />
            <Text style={styles.title}>{recipe.strMeal}</Text>

            {/* Safety Banner */}
            {nutritionData && (
                <SafetyBanner isSafe={nutritionData.isSafe} />
            )}

            {/* Nutrition Section */}
            <View style={styles.nutritionContainer}>
                {nutritionData ? (
                    <>
                        <View style={styles.nutritionRow}>
                            <NutritionBadge emoji="🔥" value={nutrition.calories} />
                            <NutritionBadge emoji="💪" value={nutrition.protein} />
                            <NutritionBadge emoji="🥑" value={nutrition.fat} />
                            <NutritionBadge emoji="🍞" value={nutrition.carbs} />
                        </View>
                        <Text style={styles.healthTip}>💡 {nutritionData.healthTip}</Text>
                    </>
                ) : (
                    <Text style={{ fontStyle: 'italic', color: 'gray' }}>
                        Calculating nutrition...
                    </Text>
                )}
            </View>

            {/* Ingredients Section */}
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>Ingredients</Text>
                {ingredients.map((ing, index) => (
                    <Text key={index} style={styles.ingredientItem}>• {ing}</Text>
                ))}
            </View>

            {/* Instructions Section */}
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>Instructions</Text>
                <Text style={styles.instructionsText}>{recipe.strInstructions}</Text>
            </View>

            <TouchableOpacity style={styles.backButton} onPress={onBack}>
                <Text style={styles.navText}>Back to List</Text>
            </TouchableOpacity>
            <View style={{ height: 50 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    image: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        margin: 20,
        color: COLORS.darkGray,
    },
    nutritionContainer: {
        padding: 15,
        backgroundColor: COLORS.nutritionBackground,
        marginHorizontal: 20,
        borderRadius: 10,
        marginBottom: 20,
    },
    nutritionRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    healthTip: {
        fontStyle: 'italic',
        color: COLORS.lightGray,
        textAlign: 'center',
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    sectionHeader: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        color: COLORS.darkGray,
    },
    ingredientItem: {
        fontSize: 16,
        marginBottom: 5,
        color: '#444',
    },
    instructionsText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
    },
    backButton: {
        backgroundColor: COLORS.gray,
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 20,
        alignItems: 'center',
    },
    navText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 18,
    },
});
