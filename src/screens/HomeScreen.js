// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AllergyChip, ProfileSidebar } from '../components';
import { ALLERGIES, COLORS } from '../constants';

/**
 * Home screen with allergy selection and navigation to camera
 * @param {Object} props
 * @param {string[]} props.selectedAllergies - Currently selected allergies
 * @param {Function} props.onToggleAllergy - Callback to toggle an allergy
 * @param {Function} props.onSnapAndCook - Callback to navigate to camera
 * @param {string} props.dietaryPreference - Current dietary preference
 * @param {boolean} props.isProfileOpen - Whether profile sidebar is open
 * @param {Function} props.setIsProfileOpen - Setter for profile open state
 * @param {Function} props.onSelectPreference - Callback for setting dietary preference
 */
export default function HomeScreen({
    selectedAllergies,
    onToggleAllergy,
    onSnapAndCook,
    dietaryPreference,
    isProfileOpen,
    setIsProfileOpen,
    onSelectPreference
}) {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.profileButton}
                onPress={() => setIsProfileOpen(true)}
            >
                <Text style={styles.profileIcon}>👤</Text>
            </TouchableOpacity>

            <Text style={styles.dietLabel}>Active Diet: {dietaryPreference}</Text>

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

            <ProfileSidebar
                visible={isProfileOpen}
                currentPreference={dietaryPreference}
                onSelectPreference={onSelectPreference}
                onClose={() => setIsProfileOpen(false)}
            />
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
    profileButton: {
        position: 'absolute',
        top: 20,
        left: 20,
        padding: 10,
        zIndex: 10,
    },
    profileIcon: {
        fontSize: 24,
    },
    dietLabel: {
        position: 'absolute',
        top: 30,
        alignSelf: 'center',
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: COLORS.darkGray,
        marginTop: 60,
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
