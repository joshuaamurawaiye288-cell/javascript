const numberInput = document.getElementById('numberInput');
const percentInput = document.getElementById('percentInput');
const resultElement = document.getElementById('result');
const calculateBtn = document.getElementById('calculateBtn');
const clearBtn = document.getElementById('clearBtn');

function calculatePercentage() {
    const number = parseFloat(numberInput.value);
    const percent = parseFloat(percentInput.value);

    if (Number.isNaN(number) || Number.isNaN(percent)) {
        resultElement.textContent = 'Please enter both values';
        resultElement.style.color = '#b91c1c';
        return;
    }

    const result = (number * percent) / 100;
    resultElement.textContent = `${percent}% of ${number} = ${result}`;
    resultElement.style.color = '#0f172a';
}

function clearInputs() {
    numberInput.value = '';
    percentInput.value = '';
    resultElement.textContent = '0';
    resultElement.style.color = '#0f172a';
}

calculateBtn.addEventListener('click', calculatePercentage);
clearBtn.addEventListener('click', clearInputs);
