// src/components/RecipeCard.js
import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';

/**
 * A card displaying a recipe thumbnail and title
 * @param {Object} props
 * @param {Object} props.recipe - The recipe object with idMeal, strMeal, strMealThumb
 * @param {Function} props.onPress - Callback when card is pressed
 */
export default function RecipeCard({ recipe, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />
            <Text style={styles.title}>{recipe.strMeal}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        marginBottom: 10,
        borderRadius: 8,
        padding: 10,
        elevation: 2,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        flex: 1,
    },
});
