// Variabel Global
let displayValue = '';
let memoryValue = 0;
let historyLog = [];
const maxHistory = 5;

const display = document.getElementById('display');
const historyList = document.getElementById('history-list');
const historyPreview = document.getElementById('history-preview');

// Menambahkan Angka ke Display
function appendNumber(number) {
    // Mencegah multiple decimal points
    if (number === '.' && displayValue.includes('.')) {
        // Jika sudah ada operator, cek bagian angka terakhir
        const parts = displayValue.split(/[\+\-\*\/]/);
        if (parts[parts.length-1].includes('.')) return;
    }
    
    displayValue += number;
    updateDisplay();
}

// Menambahkan Operator
function appendOperator(operator) {
    if (displayValue === '') return;
    
    // Mencegah operator ganda berurutan (ganti operator jika user salah tekan)
    const lastChar = displayValue.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
        displayValue = displayValue.slice(0, -1) + operator;
    } else {
        displayValue += operator;
    }
    updateDisplay();
}

// Update Tampilan Layar
function updateDisplay() {
    // Ganti * dengan × dan / dengan ÷ untuk tampilan user yang lebih cantik
    let formattedDisplay = displayValue.replace(/\*/g, '×').replace(/\//g, '÷');
    display.value = formattedDisplay;
}

// Clear All (C)
function clearDisplay() {
    displayValue = '';
    historyPreview.innerText = '';
    updateDisplay();
}

// Clear Entry (CE) - Hapus input terakhir (angka atau operator)
function clearEntry() {
    displayValue = displayValue.toString().slice(0, -1);
    updateDisplay();
}

// Fungsi Hitung Utama (=)
function calculate() {
    try {
        if (displayValue === '') return;

        // Cek pembagian dengan nol
        if (displayValue.includes('/0')) {
            alert("Error: Tidak bisa membagi dengan nol!");
            clearDisplay();
            return;
        }

        // Gunakan eval() dengan hati-hati untuk perhitungan berantai (BODMAS otomatis)
        // Mengubah input user menjadi string matematika yang valid
        let result = eval(displayValue);

        // Format hasil (max 4 desimal jika float)
        if (!Number.isInteger(result)) {
            result = result.toFixed(4);
            // Hapus trailing zeros (misal 5.5000 jadi 5.5)
            result = parseFloat(result);
        }

        addToHistory(displayValue, result);
        
        historyPreview.innerText = displayValue + ' =';
        displayValue = result.toString();
        updateDisplay();

    } catch (error) {
        alert("Input tidak valid");
        clearDisplay();
    }
}

// Fitur History
function addToHistory(expression, result) {
    // Format expression agar simbolnya cantik
    let prettyExpression = expression.replace(/\*/g, '×').replace(/\//g, '÷');
    
    const historyItem = `${prettyExpression} = ${result}`;
    
    // Tambah ke array (unshift untuk taruh di depan)
    historyLog.unshift(historyItem);
    
    // Batasi hanya 5 item
    if (historyLog.length > maxHistory) {
        historyLog.pop();
    }
    
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = '';
    historyLog.forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        historyList.appendChild(li);
    });
}

// Fitur Memory
function memoryPlus() {
    if (displayValue === '') return;
    memoryValue += parseFloat(eval(displayValue));
    alert(`Added to Memory. Current: ${memoryValue}`);
}

function memoryMinus() {
    if (displayValue === '') return;
    memoryValue -= parseFloat(eval(displayValue));
    alert(`Subtracted from Memory. Current: ${memoryValue}`);
}

function memoryRecall() {
    displayValue += memoryValue.toString();
    updateDisplay();
}

function memoryClear() {
    memoryValue = 0;
    alert("Memory Cleared");
}

// Keyboard Support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (!isNaN(key)) {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Backspace') {
        clearEntry();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === '.') {
        appendNumber('.');
    }
});
