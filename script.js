// API Configuration
const API_CONFIG = {
    appId: 'YOUR_APP_ID', // Replace with your Edamam API app ID
    appKey: 'YOUR_APP_KEY', // Replace with your Edamam API key
    baseUrl: 'https://api.edamam.com/api/nutrition-data'
};

// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const quickActionButtons = document.querySelectorAll('.quick-action-btn');

// Chat state
let userGoals = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 70
};

// Event Listeners
sendButton.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
});

quickActionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        handleQuickAction(action);
    });
});

// Message handling
function handleSendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    userInput.value = '';

    // Process user message
    processUserMessage(message);
}

function handleQuickAction(action) {
    switch (action) {
        case 'log-meal':
            addMessage("What did you eat? Please provide the food item and quantity.", 'bot');
            break;
        case 'nutrition-info':
            addMessage("Here's your current nutrition summary:", 'bot');
            displayNutritionSummary();
            break;
        case 'set-goals':
            addMessage("Let's set your nutrition goals. What would you like to adjust?", 'bot');
            break;
    }
}

function processUserMessage(message) {
    // Simple keyword matching for demo purposes
    if (message.toLowerCase().includes('log') || message.toLowerCase().includes('ate')) {
        analyzeFood(message);
    } else if (message.toLowerCase().includes('goal')) {
        handleGoalSetting(message);
    } else {
        addMessage("I'm here to help you with nutrition tracking. You can log meals, check nutrition info, or set goals.", 'bot');
    }
}

async function analyzeFood(message) {
    try {
        const response = await fetch(`${API_CONFIG.baseUrl}?app_id=${API_CONFIG.appId}&app_key=${API_CONFIG.appKey}&ingr=${encodeURIComponent(message)}`);
        const data = await response.json();
        
        if (data.calories) {
            const nutritionInfo = `
                Nutrition Information:
                - Calories: ${Math.round(data.calories)} kcal
                - Protein: ${Math.round(data.totalNutrients.PROCNT.quantity)}g
                - Carbs: ${Math.round(data.totalNutrients.CHOCDF.quantity)}g
                - Fat: ${Math.round(data.totalNutrients.FAT.quantity)}g
            `;
            addMessage(nutritionInfo, 'bot');
            updateNutritionGoals(data);
        } else {
            addMessage("I couldn't find nutrition information for that food. Please try being more specific.", 'bot');
        }
    } catch (error) {
        console.error('Error fetching nutrition data:', error);
        addMessage("Sorry, I encountered an error while analyzing the food. Please try again.", 'bot');
    }
}

function updateNutritionGoals(nutritionData) {
    userGoals.calories -= nutritionData.calories;
    userGoals.protein -= nutritionData.totalNutrients.PROCNT.quantity;
    userGoals.carbs -= nutritionData.totalNutrients.CHOCDF.quantity;
    userGoals.fat -= nutritionData.totalNutrients.FAT.quantity;

    displayNutritionSummary();
}

function displayNutritionSummary() {
    const summary = `
        Daily Goals Remaining:
        - Calories: ${Math.round(userGoals.calories)} kcal
        - Protein: ${Math.round(userGoals.protein)}g
        - Carbs: ${Math.round(userGoals.carbs)}g
        - Fat: ${Math.round(userGoals.fat)}g
    `;
    addMessage(summary, 'bot');
}

function handleGoalSetting(message) {
    // Simple goal setting logic
    if (message.toLowerCase().includes('calories')) {
        const calories = parseInt(message.match(/\d+/)[0]);
        if (calories) {
            userGoals.calories = calories;
            addMessage(`Your daily calorie goal has been set to ${calories} kcal.`, 'bot');
        }
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.textContent = text;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
} 