const display = document.getElementById("currentOperand");
const prevDisplay = document.getElementById("prevOperand");
const buttons = document.querySelectorAll("button");

let currentOperand = "";
let previousOperand = "";
let operator = "";

function compute(a, op, b) {
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);
  let result;

  if (op === "+") result = num1 + num2;
  if (op === "−") result = num1 - num2;
  if (op === "×") result = num1 * num2;
  if (op === "÷") result = num2 === 0 ? "Error" : num1 / num2;
  if (op === "%") result = (num1 * num2) / 100;

  return result;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (!isNaN(value) || value === ".") {
      if (value === "." && currentOperand.includes(".")) return;
      currentOperand += value;
      display.textContent = currentOperand;
    }

    if (value === "AC") {
      currentOperand = "";
      previousOperand = "";
      operator = "";
      display.textContent = "0";
      prevDisplay.textContent = "";
    }

    if (value === "DEL") {
      currentOperand = currentOperand.slice(0, -1);
      display.textContent = currentOperand || "0";
    }

    if (["+", "−", "×", "÷", "%"].includes(value)) {
      if (currentOperand === "") return;
      if (previousOperand !== "") {
        currentOperand = String(compute(previousOperand, operator, currentOperand));
      }
      previousOperand = currentOperand;
      currentOperand = "";
      operator = value;
      prevDisplay.textContent = `${previousOperand} ${operator}`;
      display.textContent = "0";
    }

    if (value === "=") {
      if (previousOperand === "" || currentOperand === "") return;
      currentOperand = String(compute(previousOperand, operator, currentOperand));
      previousOperand = "";
      operator = "";
      display.textContent = currentOperand;
      prevDisplay.textContent = "";
    }
  });
});