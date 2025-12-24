// src/components/SafetyBanner.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

/**
 * A banner displaying allergy safety status
 * @param {Object} props
 * @param {boolean} props.isSafe - Whether the recipe is allergy-safe
 */
export default function SafetyBanner({ isSafe }) {
    return (
        <View style={[styles.banner, isSafe ? styles.safe : styles.unsafe]}>
            <Text style={styles.text}>
                {isSafe ? '✅ Allergy Safe' : '⚠️ May contain allergens!'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    banner: {
        padding: 15,
        marginHorizontal: 20,
        borderRadius: 8,
        marginBottom: 10,
        alignItems: 'center',
    },
    safe: {
        backgroundColor: COLORS.safeBackground,
        borderWidth: 1,
        borderColor: COLORS.safeBorder,
    },
    unsafe: {
        backgroundColor: COLORS.unsafeBackground,
        borderWidth: 1,
        borderColor: COLORS.unsafeBorder,
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.darkGray,
    },
});
