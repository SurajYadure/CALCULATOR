// Get the display element
const display = document.getElementById('display');

// Get the history elements
const historyPanel = document.getElementById('history-panel');
const historyList = document.getElementById('history-list');
let calculationHistory = [];

// Function to append a value to the display with input validation
function appendToDisplay(value) {
    const operators = ['+', '-', '*', '/'];
    const lastChar = display.innerText.slice(-1);
    
    // Prevent consecutive operators, except for the initial minus sign
    if (operators.includes(value) && operators.includes(lastChar)) {
        // If the value is a minus sign and the last character is an operator, allow it for negative numbers.
        if (value === '-' && lastChar !== '-') {
            display.innerText += value;
        } else {
            return;
        }
    }
    
    if (display.innerText === '0' || display.innerText === 'Error') {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

// Function to clear the display
function clearDisplay() {
    display.innerText = '0';
}

// Function to delete the last character
function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = '0';
    }
}

// Function to calculate the result
function calculateResult() {
    try {
        let expression = display.innerText;

        // Check for division by zero
        if (expression.includes('/0')) {
            display.innerText = 'Error';
            calculationHistory.push(`${expression} = Error`);
            renderHistory();
            return;
        }
        
        // WARNING: Using eval() can be a security risk in production environments.
        // It's used here for simplicity in this example.
        let result = eval(expression); 
        
        // Add the calculation to the history
        calculationHistory.push(`${expression} = ${result}`);
        
        // Update the display with the result
        display.innerText = result;
        
        // Update the history panel
        renderHistory();
    } catch (error) {
        display.innerText = 'Error';
        // Add error to history as well
        calculationHistory.push(`${display.innerText} = Error`);
        renderHistory();
    }
}

// Function to toggle the visibility of the history panel
function toggleHistory() {
    // Check if the panel is currently visible
    const isVisible = historyPanel.classList.contains('history-panel-visible');

    // Toggle visibility classes
    if (isVisible) {
        historyPanel.classList.remove('history-panel-visible');
        historyPanel.classList.add('history-panel-hidden');
    } else {
        historyPanel.classList.remove('history-panel-hidden');
        historyPanel.classList.add('history-panel-visible');
        // Ensure history is rendered when the panel is opened
        renderHistory();
    }
}

// Function to render the history list
function renderHistory() {
    historyList.innerHTML = '';
    // Render in reverse order to show most recent first
    for (let i = calculationHistory.length - 1; i >= 0; i--) {
        const item = calculationHistory[i];
        const historyItem = document.createElement('div');
        historyItem.className = 'text-sm p-2 bg-slate-600 rounded-lg mb-2 truncate';
        historyItem.innerText = item;
        historyList.appendChild(historyItem);
    }
}

// Function to clear the history
function clearHistory() {
    calculationHistory = [];
    renderHistory();
    toggleHistory(); // This line closes the panel after clearing the history.
}