// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AllergyChip } from '../components';
import { ALLERGIES, COLORS } from '../constants';

/**
 * Home screen with allergy selection and navigation to camera
 * @param {Object} props
 * @param {string[]} props.selectedAllergies - Currently selected allergies
 * @param {Function} props.onToggleAllergy - Callback to toggle an allergy
 * @param {Function} props.onSnapAndCook - Callback to navigate to camera
 */
export default function HomeScreen({ selectedAllergies, onToggleAllergy, onSnapAndCook }) {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>Pantry Chef</Text>

            <Text style={styles.subHeader}>Select Your Allergies:</Text>
            <View style={styles.allergyContainer}>
                {ALLERGIES.map((allergy) => (
                    <AllergyChip
                        key={allergy}
                        label={allergy}
                        selected={selectedAllergies.includes(allergy)}
                        onToggle={() => onToggleAllergy(allergy)}
                    />
                ))}
            </View>

            <View style={{ height: 20 }} />

            <TouchableOpacity style={styles.navButton} onPress={onSnapAndCook}>
                <Text style={styles.navText}>📸 Snap & Cook</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: COLORS.darkGray,
    },
    subHeader: {
        fontSize: 18,
        marginBottom: 10,
        color: COLORS.lightGray,
    },
    allergyContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginBottom: 30,
    },
    navButton: {
        backgroundColor: COLORS.primary,
        padding: 15,
        borderRadius: 8,
        width: '100%',
        marginBottom: 15,
        alignItems: 'center',
    },
    navText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 18,
    },
});
