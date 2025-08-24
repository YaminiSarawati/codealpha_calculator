const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const historyList = document.getElementById('history-list');
const themeToggle = document.getElementById('theme-toggle');
const historyToggle = document.getElementById('history-toggle');
const historyDiv = document.getElementById('history');
const clearHistoryBtn = document.getElementById('clear-history');

let currentInput = "";

// Theme toggler
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  themeToggle.textContent = document.body.classList.contains('light-theme') ? "🌙" : "☀️";
});

// History toggle with animation
historyToggle.addEventListener('click', () => {
  historyDiv.classList.toggle('show');
  historyToggle.textContent = historyDiv.classList.contains('show') ? "📕 Hide History" : "📜 Show History";
});

// Clear history button
clearHistoryBtn.addEventListener('click', () => {
  historyList.innerHTML = "";
});

// Button click handling
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    if (value === "C") {
      currentInput = "";
    } else if (value === "←") {
      currentInput = currentInput.slice(0, -1);
    } else if (value === "=") {
      try {
        const result = eval(currentInput);
        addToHistory(`${currentInput} = ${result}`);
        currentInput = result.toString();
      } catch {
        currentInput = "Error";
      }
    } else {
      if (currentInput === "Error") currentInput = "";
      currentInput += value;
    }

    display.value = currentInput;
  });
});

// Add to history
function addToHistory(entry) {
  const li = document.createElement('li');
  li.textContent = entry;
  historyList.prepend(li);
}

// Keyboard input handling
document.addEventListener('keydown', (e) => {
  if (e.key === "Enter") {
    document.querySelector('.equal').click();
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (e.key === "Escape") {
    currentInput = "";
    display.value = "";
  } else if ("0123456789+-*/().%".includes(e.key)) {
    currentInput += e.key;
    display.value = currentInput;
  }
});
