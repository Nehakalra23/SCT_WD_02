let display = document.getElementById('display');
let buttonsDiv = document.getElementById('buttons');
let sciButtons = document.getElementById('sci-buttons');

// Press handler
function press(val) {
  const funcs = ["sin", "cos", "tan", "sqrt", "log", "pow"];
  if (funcs.includes(val)) {
    display.value += `Math.${val}(`;
  } else {
    display.value += val;
  }
}

// Evaluate result safely
function calculate() {
  try {
    const expr = display.value.replace(/\^/g, "**"); // support for ^
    const result = eval(expr);
    if (result === Infinity || isNaN(result)) {
      display.value = "Math Error";
    } else {
      display.value = result;
    }
  } catch (e) {
    display.value = "Syntax Error";
  }
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Remove last character
function backspace() {
  display.value = display.value.slice(0, -1);
}

// Switch to Basic Mode
document.getElementById('basicMode').onclick = () => {
  buttonsDiv.classList.remove('hidden');
  sciButtons.classList.add('hidden');
  document.getElementById('basicMode').classList.add('active');
  document.getElementById('sciMode').classList.remove('active');
};

// Switch to Scientific Mode
document.getElementById('sciMode').onclick = () => {
  buttonsDiv.classList.add('hidden');
  sciButtons.classList.remove('hidden');
  document.getElementById('sciMode').classList.add('active');
  document.getElementById('basicMode').classList.remove('active');
};

// Theme toggle 🌙/🌞
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "🌞" : "🌙";
});
// Optional: Neon Theme Toggle via emoji
const neonToggle = document.createElement("button");
neonToggle.textContent = "⚡";
neonToggle.title = "Toggle Neon";
neonToggle.style.marginLeft = "10px";
themeToggle.insertAdjacentElement("afterend", neonToggle);

neonToggle.addEventListener("click", () => {
  const isNeon = document.body.classList.toggle("neon");
  if (isNeon) {
    document.body.classList.remove("dark");
    neonToggle.textContent = "🔋";
  } else {
    neonToggle.textContent = "⚡";
  }
});


// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/().".includes(key)) {
    press(key);
  } else if (key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    e.preventDefault();
    backspace();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
