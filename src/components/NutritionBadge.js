// src/components/NutritionBadge.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

/**
 * A badge displaying a nutrition stat with emoji
 * @param {Object} props
 * @param {string} props.emoji - The emoji icon
 * @param {string} props.value - The nutrition value
 */
export default function NutritionBadge({ emoji, value }) {
    return (
        <View style={styles.badge}>
            <Text style={styles.text}>
                {emoji} {value || 'N/A'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        backgroundColor: COLORS.primary,
        padding: 8,
        borderRadius: 15,
        minWidth: 70,
        alignItems: 'center',
    },
    text: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 12,
    },
});
