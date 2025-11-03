
let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let firstOperand = '';

function appendNumber(number) {
    currentInput += number;
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '' && op === '-') {
        currentInput = '-';
        updateDisplay();
        return;
    }
    if (currentInput === '' || currentInput === '-') return;
    if (firstOperand === '') {
        firstOperand = currentInput;
        currentInput = '';
        operator = op;
    } else {
        calculate();
        operator = op;
    }
}

function updateDisplay() {
    display.innerText = currentInput || firstOperand || '0';
}

function clearDisplay() {
    currentInput = '';
    firstOperand = '';
    operator = '';
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (firstOperand === '' || currentInput === '') return;
    let result;
    switch (operator) {
        case '+':
            result = parseFloat(firstOperand) + parseFloat(currentInput);
            break;
        case '-':
            result = parseFloat(firstOperand) - parseFloat(currentInput);
            break;
        case '*':
            result = parseFloat(firstOperand) * parseFloat(currentInput);
            break;
        case '/':
            result = parseFloat(firstOperand) / parseFloat(currentInput);
            break;
        case '%':
            result = parseFloat(firstOperand) % parseFloat(currentInput);
            break;
    }
    currentInput = result.toString();
    firstOperand = '';
    operator = '';
    updateDisplay();
}
