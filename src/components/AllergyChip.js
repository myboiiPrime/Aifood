// src/components/AllergyChip.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

/**
 * A toggleable chip for allergy selection
 * @param {Object} props
 * @param {string} props.label - The allergy name
 * @param {boolean} props.selected - Whether the allergy is selected
 * @param {Function} props.onToggle - Callback when chip is pressed
 */
export default function AllergyChip({ label, selected, onToggle }) {
    return (
        <TouchableOpacity
            style={[styles.chip, selected && styles.chipSelected]}
            onPress={onToggle}
        >
            <Text style={[styles.text, selected && styles.textSelected]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    chip: {
        backgroundColor: '#ddd',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
        margin: 5,
    },
    chipSelected: {
        backgroundColor: COLORS.danger,
    },
    text: {
        color: COLORS.darkGray,
    },
    textSelected: {
        color: COLORS.white,
        fontWeight: 'bold',
    },
});
