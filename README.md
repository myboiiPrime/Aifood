# 🍳 Pantry Chef

A React Native mobile app that uses AI-powered vision to identify ingredients from photos and suggest recipes.

![Expo](https://img.shields.io/badge/Expo-SDK%2054-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.81.5-green)
![License](https://img.shields.io/badge/License-0BSD-yellow)

## ✨ Features

- 📸 **Snap & Cook** - Take a photo or pick from gallery to detect ingredients
- 🤖 **AI Vision** - Powered by Nebius AI (Qwen 2.5-VL-72B) for ingredient detection
- 🍲 **Recipe Search** - Find recipes from TheMealDB based on detected ingredients
- ⚠️ **Allergy Safety** - Set your allergies and get safety warnings on recipes
- 📊 **Nutrition Analysis** - AI-estimated calories, protein, fat, and carbs

## 📱 Screenshots

| Home | Camera | Recipe List | Recipe Detail |
|------|--------|-------------|---------------|
| Allergy selection | Snap photo | Browse results | Full recipe + nutrition |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/pantry-chef-prototype-rn.git
cd pantry-chef-prototype-rn

# Install dependencies
npm install
```

### Configuration

1. Create a `.env` file in the root directory:
   ```
   EXPO_PUBLIC_NEBIUS_API_KEY=your_nebius_api_key_here
   ```

2. Get your API key from [Nebius AI Studio](https://studio.nebius.ai/)

### Running the App

```bash
npx expo start
```

Scan the QR code with Expo Go (Android) or Camera app (iOS).

## 🏗️ Project Structure

```
├── App.js                    # Main app with navigation
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── AllergyChip.js
│   │   ├── RecipeCard.js
│   │   ├── NutritionBadge.js
│   │   └── SafetyBanner.js
│   ├── screens/              # Screen components
│   │   ├── HomeScreen.js
│   │   ├── CameraScreen.js
│   │   ├── RecipeListScreen.js
│   │   └── RecipeDetailScreen.js
│   ├── services/             # API services
│   │   ├── recipeApi.js      # TheMealDB API
│   │   └── nebiusAi.js       # Nebius AI Vision API
│   ├── constants/            # App configuration
│   │   └── index.js
│   └── utils/                # Utility functions
│       └── ingredientParser.js
└── assets/                   # App icons and splash screen
```

## 🔌 APIs Used

| API | Purpose |
|-----|---------|
| [Nebius AI](https://studio.nebius.ai/) | Vision model for ingredient detection & nutrition analysis |
| [TheMealDB](https://www.themealdb.com/) | Recipe database search |

## 📦 Key Dependencies

- `expo` ~54.0.29
- `expo-camera` ~17.0.10
- `expo-image-manipulator` ^14.0.8
- `expo-image-picker` ~17.0.10
- `react` 19.1.0
- `react-native` 0.81.5

## 🛠️ Development

### Code Style

The project uses a modular architecture:

- **Components** - Stateless, reusable UI pieces
- **Screens** - Full page components with layout
- **Services** - API communication layer
- **Utils** - Helper functions

### Adding New Features

1. Add new screens to `src/screens/`
2. Add reusable components to `src/components/`
3. Add API logic to `src/services/`
4. Update `App.js` navigation as needed

## 📄 License

This project is licensed under the 0BSD License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- [TheMealDB](https://www.themealdb.com/) for the recipe database
- [Nebius AI](https://nebius.ai/) for the vision model
- [Expo](https://expo.dev/) for the development framework
