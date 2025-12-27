import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { COLORS } from '../constants';

/**
 * Profile Sidebar Component
 * Allows users to select their dietary preference.
 *
 * @param {Object} props
 * @param {boolean} props.visible - Whether the sidebar is visible
 * @param {string} props.currentPreference - Current dietary preference ('Standard', 'Vegetarian', 'Keto')
 * @param {Function} props.onSelectPreference - Callback when a preference is selected
 * @param {Function} props.onClose - Callback to close the sidebar
 */
export default function ProfileSidebar({ visible, currentPreference, onSelectPreference, onClose }) {
    const preferences = [
        { id: 'Standard', label: '🥩 Standard', description: 'I eat everything' },
        { id: 'Vegetarian', label: '🥗 Vegetarian', description: 'No Meat' },
        { id: 'Keto', label: '🥑 Keto', description: 'Low Carb, High Fat' }
    ];

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.sidebar}>
                            <Text style={styles.title}>My Diet Profile</Text>

                            <View style={styles.optionsContainer}>
                                {preferences.map((pref) => (
                                    <TouchableOpacity
                                        key={pref.id}
                                        style={[
                                            styles.option,
                                            currentPreference === pref.id && styles.selectedOption
                                        ]}
                                        onPress={() => onSelectPreference(pref.id)}
                                    >
                                        <View style={styles.optionHeader}>
                                            <View style={styles.radioOuter}>
                                                {currentPreference === pref.id && <View style={styles.radioInner} />}
                                            </View>
                                            <Text style={styles.optionLabel}>{pref.label}</Text>
                                        </View>
                                        <Text style={styles.optionDescription}>{pref.description}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <TouchableOpacity style={styles.saveButton} onPress={onClose}>
                                <Text style={styles.saveButtonText}>Save & Close</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-start',
        flexDirection: 'row',
    },
    sidebar: {
        width: '70%',
        backgroundColor: COLORS.white,
        height: '100%',
        padding: 20,
        paddingTop: 50,
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        color: COLORS.darkGray,
    },
    optionsContainer: {
        marginBottom: 30,
    },
    option: {
        marginBottom: 20,
        padding: 15,
        borderWidth: 1,
        borderColor: COLORS.gray,
        borderRadius: 10,
    },
    selectedOption: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.nutritionBackground,
    },
    optionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    radioOuter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.primary,
    },
    optionLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.darkGray,
    },
    optionDescription: {
        fontSize: 14,
        color: COLORS.lightGray,
        marginLeft: 30,
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 'auto',
    },
    saveButtonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
});
