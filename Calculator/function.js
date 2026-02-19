// Get DOM elements
const display = document.getElementById('display');
const numberBtns = document.querySelectorAll('.number');
const operatorBtns = document.querySelectorAll('.operator');
const clearBtn = document.getElementById('clear');
const deleteBtn = document.getElementById('delete');
const equalsBtn = document.getElementById('equals');

// Calculator state
let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;

// Update display
function updateDisplay() {
    display.textContent = currentValue;
}

// Clear all
function clear() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Delete last character
function deleteChar() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

// Append number to display
function appendNumber(num) {
    if (shouldResetDisplay) {
        currentValue = '';
        shouldResetDisplay = false;
    }
    
    // Prevent multiple decimal points
    if (num === '.' && currentValue.includes('.')) {
        return;
    }
    
    // Replace initial 0
    if (currentValue === '0' && num !== '.') {
        currentValue = num;
    } else {
        currentValue += num;
    }
    
    updateDisplay();
}

// Set operator
function setOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousValue = currentValue;
    operator = op;
    shouldResetDisplay = true;
}

// Perform calculation
function calculate() {
    if (operator === null || shouldResetDisplay) {
        return;
    }
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;
    
    // Use if-else statements for operations
    if (operator === '+') {
        result = prev + current;
    } else if (operator === '-') {
        result = prev - current;
    } else if (operator === '*') {
        result = prev * current;
    } else if (operator === '/') {
        if (current === 0) {
            alert('Cannot divide by zero!');
            clear();
            return;
        }
        result = prev / current;
    } else if (operator === '%') {
        result = prev % current;
    }
    
    // Round to avoid floating point errors
    currentValue = Math.round(result * 100000000) / 100000000;
    currentValue = currentValue.toString();
    
    operator = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// Event listeners using loops
for (let i = 0; i < numberBtns.length; i++) {
    numberBtns[i].addEventListener('click', function() {
        appendNumber(this.dataset.value);
    });
}

for (let i = 0; i < operatorBtns.length; i++) {
    operatorBtns[i].addEventListener('click', function() {
        setOperator(this.dataset.value);
    });
}

clearBtn.addEventListener('click', clear);
deleteBtn.addEventListener('click', deleteChar);
equalsBtn.addEventListener('click', calculate);

// Keyboard support
document.addEventListener('keydown', function(e) {
    // Numbers and decimal
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
        appendNumber(e.key);
    }
    
    // Operators
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        setOperator(e.key);
    }
    
    // Enter or equals
    if (e.key === 'Enter' || e.key === '=') {
        calculate();
    }
    
    // Escape or clear
    if (e.key === 'Escape') {
        clear();
    }
    
    // Backspace
    if (e.key === 'Backspace') {
        deleteChar();
    }
});