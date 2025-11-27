# Nutrition AI Assistant

A web-based AI chatbot that helps users track their nutrition and maintain healthy eating habits.

## Features

- Log food items and track nutritional values
- Get detailed nutrition information for foods
- Set and track daily nutrition goals
- Quick action buttons for common tasks
- Real-time nutrition tracking
- Modern and responsive UI

## Setup Instructions

1. Clone this repository
2. Get an API key from [Edamam Nutrition API](https://developer.edamam.com/edamam-nutrition-api)
3. Replace the API credentials in `script.js`:
   ```javascript
   const API_CONFIG = {
       appId: 'YOUR_APP_ID',
       appKey: 'YOUR_APP_KEY',
       baseUrl: 'https://api.edamam.com/api/nutrition-data'
   };
   ```
4. Open `index.html` in your web browser

## Usage

1. **Logging Meals**: Click the "Log Meal" button or type what you ate
2. **Nutrition Info**: Click the "Nutrition Info" button to see your current nutrition summary
3. **Setting Goals**: Click the "Set Goals" button to adjust your nutrition targets

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Edamam Nutrition API

## Future Enhancements

- Barcode scanning integration
- Meal planning suggestions
- Water intake tracking
- Integration with wearable devices
- Personalized recipe recommendations

## License

MIT License 