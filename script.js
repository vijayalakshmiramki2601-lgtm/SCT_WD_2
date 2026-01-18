const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const themeToggle = document.getElementById("themeToggle");

function convertOperator(val) {
    if (val === "➕") return "+";
    if (val === "➖") return "-";
    if (val === "✖️") return "*";
    if (val === "➗") return "/";
    return val;
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => handleInput(btn.innerText));
});

function handleInput(value) {

    if (value === "C") {
        display.value = "";
    } 
    else if (value === "🟰") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    } 
    else if (value !== "🌙" && value !== "☀️") {
        display.value += convertOperator(value);
    }
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
    if (e.key >= 0 && e.key <= 9) {
        display.value += e.key;
    }
    if (["+", "-", "*", "/"].includes(e.key)) {
        display.value += e.key;
    }
    if (e.key === "Enter") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }
    if (e.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.innerText = 
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});
