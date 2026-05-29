let display = document.getElementById('display');
let currentInput = '';
let operator = null;
let previousValue = null;
let shouldResetDisplay = false;

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '' && previousValue === null) {
        return;
    }

    if (currentInput !== '') {
        if (previousValue === null) {
            previousValue = parseFloat(currentInput);
        } else if (operator) {
            const result = performCalculation(previousValue, parseFloat(currentInput), operator);
            previousValue = result;
            currentInput = '';
        }
    }

    operator = op;
    shouldResetDisplay = true;
    updateDisplay();
}

function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0.';
        shouldResetDisplay = false;
    } else if (currentInput.indexOf('.') === -1) {
        if (currentInput === '') {
            currentInput = '0.';
        } else {
            currentInput += '.';
        }
    }
    updateDisplay();
}

function toggleNegative() {
    if (currentInput !== '') {
        currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : '-' + currentInput;
        updateDisplay();
    }
}

function clearDisplay() {
    currentInput = '';
    operator = null;
    previousValue = null;
    shouldResetDisplay = false;
    display.value = '0';
}

function calculate() {
    if (currentInput === '' || operator === null || previousValue === null) {
        return;
    }

    const result = performCalculation(previousValue, parseFloat(currentInput), operator);
    currentInput = result.toString();
    operator = null;
    previousValue = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function performCalculation(prev, current, op) {
    switch (op) {
        case '+':
            return prev + current;
        case '-':
            return prev - current;
        case '*':
            return prev * current;
        case '/':
            return current !== 0 ? prev / current : 0;
        default:
            return current;
    }
}

function updateDisplay() {
    if (currentInput === '') {
        display.value = previousValue !== null ? previousValue : '0';
    } else {
        display.value = currentInput;
    }
}

// Initialize display
updateDisplay();

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendDecimal();
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        e.preventDefault();
        appendOperator(e.key);
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        shouldResetDisplay = false;
        updateDisplay();
    }
    if (e.key === 'Escape') clearDisplay();
});
