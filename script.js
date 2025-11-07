const display = document.querySelector(".calculator__display");
const buttons = document.querySelectorAll(".calculator__button");

let currentInput = ""; // co użytkownik wpisuje

buttons.forEach(btn => btn.addEventListener("click", () => {
    const value = btn.textContent;

    if(value === "AC") {
        currentInput.textContent = "";
        display.textContent = "";
    }

    else if(value === "DE") {
        currentInput = currentInput.slice(0, -1);
        display.textContent = currentInput;
    }

    else if (value === "=") {
            try {
                const result = eval(currentInput);
                display.textContent = result;
                currentInput = result.toString(); // pozwala kontynuować działanie
            } catch {
                display.textContent = "Błąd";
                currentInput = "";
            }
        } 
        else {
            // dodaj znak do wejścia
            currentInput += value;
            display.textContent = currentInput;
        }
}))