// ЛР 1. Calculator — логика калькулятора и переключение тем
// ВАШЕ ФИО, гр. ВАША ГРУППА

const resultEl = document.getElementById('result');

let current = '0';
let previous = null;
let operator = null;
let resetOnNextDigit = false;

// Функция вывода с проверкой на переполнение экрана
function updateDisplay() {
  // Если строка длиннее 12 символов — выдаем ошибку (защита от переноса)
  if (current.length > 12) {
    current = 'ERROR';
    resetOnNextDigit = true;
  }
  resultEl.textContent = current;
}

function inputDigit(digit) {
  if (current === 'ERROR' || current === '0' || resetOnNextDigit) {
    current = digit;
    resetOnNextDigit = false;
  } else {
    current += digit;
  }
  updateDisplay();
}

function inputDot() {
  if (current === 'ERROR' || resetOnNextDigit) {
    current = '0';
    resetOnNextDigit = false;
  }
  if (!current.includes('.')) {
    current += '.';
  }
  updateDisplay();
}

function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  resetOnNextDigit = false;
  updateDisplay();
}

function toggleSign() {
  if (current !== '0' && current !== 'ERROR') {
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
  }
  updateDisplay();
}

// Квадратный корень
function squareRoot() {
  if (current !== 'ERROR') {
    let num = parseFloat(current);
    if (num < 0) {
      current = 'ERROR'; // Корень из отрицательного числа
    } else {
      current = String(Math.round(Math.sqrt(num) * 1e10) / 1e10);
    }
    resetOnNextDigit = true;
    updateDisplay();
  }
}

// Возведение в квадрат
function square() {
  if (current !== 'ERROR') {
    let num = parseFloat(current);
    current = String(num * num);
    resetOnNextDigit = true;
    updateDisplay();
  }
}

// Модуль числа
function absolute() {
  if (current !== 'ERROR') {
    let num = parseFloat(current);
    current = String(Math.abs(num));
    resetOnNextDigit = true;
    updateDisplay();
  }
}

function compute(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case 'x': return a * b;
    case '/': 
      if (b === 0) return 'ERROR'; // Защита от деления на ноль
      return a / b;
    default: return b;
  }
}

function chooseOperator(op) {
  if (current === 'ERROR') return;
  
  // Если оператор уже был выбран и мы не сбрасывали экран — считаем промежуточный результат
  if (operator && !resetOnNextDigit) {
    equals();
  }
  
  previous = current;
  operator = op;
  resetOnNextDigit = true;
}

function equals() {
  if (operator === null || previous === null || current === 'ERROR') return;
  
  const result = compute(parseFloat(previous), parseFloat(current), operator);
  
  // Проверка на математические ошибки (деление на ноль, Infinity, NaN)
  if (result === 'ERROR' || isNaN(result) || !isFinite(result)) {
    current = 'ERROR';
    operator = null;
    previous = null;
  } else {
    // Округляем до 10 знаков после запятой, чтобы убрать хвосты float
    current = String(Math.round(result * 1e10) / 1e10);
    operator = null;
    previous = null;
  }
  
  resetOnNextDigit = true;
  updateDisplay();
}

// --- Привязка цифр ---
document.querySelectorAll('[id^="btn_digit_"]').forEach((btn) => {
  if (btn.id === 'btn_digit_dot') {
    btn.addEventListener('click', inputDot);
  } else {
    const digit = btn.id.replace('btn_digit_', '');
    btn.addEventListener('click', () => inputDigit(digit));
  }
});

// --- Привязка функциональных кнопок ---
document.getElementById('btn_op_clear').addEventListener('click', clearAll);
document.getElementById('btn_op_sqrt').addEventListener('click', squareRoot);
document.getElementById('btn_op_square').addEventListener('click', square);
document.getElementById('btn_op_abs').addEventListener('click', absolute);

// --- Привязка операторов ---
document.getElementById('btn_op_plus').addEventListener('click', () => chooseOperator('+'));
document.getElementById('btn_op_minus').addEventListener('click', () => chooseOperator('-'));
document.getElementById('btn_op_mult').addEventListener('click', () => chooseOperator('x'));
document.getElementById('btn_op_div').addEventListener('click', () => chooseOperator('/'));
document.getElementById('btn_op_equal').addEventListener('click', equals);

// --- Переключение тёмной/светлой темы ---
const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggleBtn.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

// --- Выпадающий список смены акцентного цвета ---
const accentSelect = document.getElementById('accent-select');
accentSelect.addEventListener('change', (e) => {
  document.body.classList.remove('theme-purple', 'theme-pink', 'theme-blue');
  document.body.classList.add(e.target.value);
});
document.body.classList.add('theme-purple');
