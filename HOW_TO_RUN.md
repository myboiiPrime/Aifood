# How to Run

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Configure API Keys:**
    *   Open `.env` file in the root directory.
    *   Add your Nebius AI API Key:
        ```
        EXPO_PUBLIC_NEBIUS_API_KEY=your_nebius_api_key_here
        ```
    *   You can get an API key from [Nebius AI Studio](https://studio.nebius.ai/).

3.  **Run the app:**
    ```bash
    npx expo start
    ```
    *   Scan the QR code with your phone (using Expo Go app).
    *   Press "Snap & Cook" to test the camera and recipe search.

**Note:**
*   This project uses `expo-camera` (~17.0.10) and `expo-image-manipulator`.
*   Image analysis is powered by Nebius AI (`qwen2.5-vl-72b-instruct`).
*   Recipes are fetched from TheMealDB based on the detected ingredients.
