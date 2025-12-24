// src/screens/CameraScreen.js
import React, { useState, useRef } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Alert,
    Image,
    ActivityIndicator
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync, MediaTypeOptions } from 'expo-image-picker';

// Services
import { analyzeImageForIngredients } from '../services/nebiusAi';

// Constants
import { AI_CONFIG, COLORS } from '../constants';

export default function CameraScreen({ onAnalyze, onBack }) {
    const [permission, requestPermission] = useCameraPermissions();
    const [photoUri, setPhotoUri] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const cameraRef = useRef(null);

    if (!permission) {
        return (
            <View style={styles.container}>
                <ActivityIndicator />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>
                    We need your permission to show the camera
                </Text>
                <TouchableOpacity onPress={requestPermission} style={styles.button}>
                    <Text style={styles.text}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const processAndAnalyzeImage = async (base64) => {
        const result = await analyzeImageForIngredients(base64);

        if (result.success) {
            onAnalyze(result.ingredients);
        } else {
            Alert.alert('Analysis Failed', result.error);
        }
    };

    const takePicture = async () => {
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePictureAsync({
                    quality: AI_CONFIG.IMAGE_QUALITY,
                    skipProcessing: true,
                });

                setPhotoUri(photo.uri);
                setAnalyzing(true);

                const manipulated = await manipulateAsync(
                    photo.uri,
                    [{ resize: { width: AI_CONFIG.IMAGE_RESIZE_WIDTH } }],
                    { base64: true, format: SaveFormat.JPEG, compress: AI_CONFIG.IMAGE_QUALITY }
                );

                await processAndAnalyzeImage(manipulated.base64);
                setAnalyzing(false);
            } catch (error) {
                console.error(error);
                Alert.alert('Error', 'Failed to take or process photo.');
                setAnalyzing(false);
                setPhotoUri(null);
            }
        }
    };

    const pickImage = async () => {
        try {
            const result = await launchImageLibraryAsync({
                mediaTypes: MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.5,
                base64: true,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const asset = result.assets[0];
                setPhotoUri(asset.uri);
                setAnalyzing(true);

                await processAndAnalyzeImage(asset.base64);
                setAnalyzing(false);
            }
        } catch (error) {
            console.error('Gallery pick error:', error);
            Alert.alert('Error', 'Failed to pick image from gallery.');
        }
    };

    return (
        <View style={styles.container}>
            {photoUri ? (
                <View style={styles.previewContainer}>
                    <Image source={{ uri: photoUri }} style={styles.previewImage} />
                    {analyzing && (
                        <View style={styles.loadingOverlay}>
                            <ActivityIndicator size="large" color="#ffffff" />
                            <Text style={styles.loadingText}>Analyzing...</Text>
                        </View>
                    )}
                    {!analyzing && (
                        <TouchableOpacity
                            style={styles.retakeButton}
                            onPress={() => setPhotoUri(null)}
                        >
                            <Text style={styles.text}>Retake</Text>
                        </TouchableOpacity>
                    )}
                </View>
            ) : (
                <CameraView style={styles.camera} ref={cameraRef} facing="back">
                    <View style={styles.overlay}>
                        {/* Cancel Button */}
                        <TouchableOpacity style={styles.cancelButton} onPress={onBack}>
                            <Text style={styles.cancelText}>X</Text>
                        </TouchableOpacity>

                        {/* Control Bar */}
                        <View style={styles.controlsRow}>
                            <TouchableOpacity style={styles.galleryButton} onPress={pickImage}>
                                <Text style={styles.galleryText}>Gallery</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.captureContainer} onPress={takePicture}>
                                <View style={styles.captureButton} />
                            </TouchableOpacity>

                            <View style={{ width: 60 }} />
                        </View>
                    </View>
                </CameraView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
        color: 'white',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'space-between',
        padding: 20,
    },
    cancelButton: {
        alignSelf: 'flex-start',
        marginTop: 40,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 10,
        borderRadius: 20,
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    controlsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        width: '100%',
        paddingHorizontal: 20,
    },
    galleryButton: {
        width: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    galleryText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    captureContainer: {
        alignSelf: 'center',
        borderWidth: 4,
        borderColor: 'white',
        borderRadius: 40,
        padding: 4,
    },
    captureButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'white',
    },
    button: {
        alignSelf: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        padding: 10,
        borderRadius: 5,
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
    previewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
    },
    previewImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: 'white',
        marginTop: 10,
        fontSize: 16,
    },
    retakeButton: {
        position: 'absolute',
        bottom: 50,
        backgroundColor: COLORS.danger,
        padding: 15,
        borderRadius: 30,
    },
});
