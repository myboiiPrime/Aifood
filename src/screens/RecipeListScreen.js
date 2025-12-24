// src/screens/RecipeListScreen.js
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { RecipeCard } from '../components';
import { COLORS } from '../constants';

/**
 * Screen displaying recipe search results
 * @param {Object} props
 * @param {string[]} props.detectedIngredients - Detected ingredients from image
 * @param {Object[]} props.recipes - Array of recipe objects
 * @param {string[]} props.selectedAllergies - User's selected allergies
 * @param {Function} props.onSelectRecipe - Callback when a recipe is selected
 * @param {Function} props.onBack - Callback to go back to home
 */
export default function RecipeListScreen({
    detectedIngredients,
    recipes,
    selectedAllergies,
    onSelectRecipe,
    onBack
}) {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>
                Results for: {detectedIngredients?.[0]}
            </Text>
            <Text style={styles.ingredientList}>
                Detected: {detectedIngredients?.join(', ')}
            </Text>
            <Text style={styles.filter}>
                Filtering for: {selectedAllergies.length > 0 ? selectedAllergies.join(', ') : 'No Restrictions'}
            </Text>

            <FlatList
                data={recipes}
                keyExtractor={(item) => item.idMeal}
                renderItem={({ item }) => (
                    <RecipeCard
                        recipe={item}
                        onPress={() => onSelectRecipe(item.idMeal)}
                    />
                )}
                contentContainerStyle={{ paddingBottom: 20 }}
            />

            <TouchableOpacity style={styles.backButton} onPress={onBack}>
                <Text style={styles.navText}>Back to Home</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: COLORS.white,
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    ingredientList: {
        fontSize: 14,
        color: COLORS.primary,
        marginBottom: 5,
        fontStyle: 'italic',
    },
    filter: {
        fontSize: 14,
        color: 'green',
        marginBottom: 15,
    },
    backButton: {
        backgroundColor: COLORS.gray,
        padding: 15,
        borderRadius: 8,
        marginTop: 10,
        alignItems: 'center',
    },
    navText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 18,
    },
});
