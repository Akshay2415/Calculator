// Selecting input box and all calculator buttons
const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

// This string will store the full expression entered by user
let expression = "";

// Loop through each button and add click event
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    // If AC is clicked, clear everything
    if (value === "AC") {
      expression = "";
      input.value = "";
    }

    // If DEL is clicked, remove last character
    else if (value === "DEL") {
      expression = expression.slice(0, -1);
      input.value = expression;
    }

    // If square (x²) is clicked
    else if (value === "x²") {
      if (expression !== "") {
        let num = parseFloat(expression);
        let result = num * num;
        expression = result.toString();
        input.value = expression;
      }
    }

    // If equal (=) is clicked, calculate result
    else if (value === "=") {
      try {
        let result = calculateExpression(expression);
        expression = result.toString();
        input.value = expression;
      } catch {
        input.value = "Error";
        expression = "";
      }
    }

    // For numbers and operators
    else {
      // Prevent two operators together
      const operators = ["+", "-", "*", "/", "%"];
      let lastChar = expression.slice(-1);

      if (operators.includes(value) && operators.includes(lastChar)) {
        return;
      }

      expression += value;
      input.value = expression;
    }
  });
});

// Function to calculate expression without using eval
function calculateExpression(exp) {
  let numbers = exp.split(/[\+\-\*\/\%]/).map(Number);
  let operators = exp.replace(/[0-9\.]/g, "").split("");

  let result = numbers[0];

  for (let i = 0; i < operators.length; i++) {
    let nextNum = numbers[i + 1];

    if (operators[i] === "+") result += nextNum;
    else if (operators[i] === "-") result -= nextNum;
    else if (operators[i] === "*") result *= nextNum;
    else if (operators[i] === "/") result /= nextNum;
    else if (operators[i] === "%") result %= nextNum;
  }

  return Number.isInteger(result) ? result : result.toFixed(5);
}

// Keyboard support (extra feature)
window.addEventListener("keydown", (e) => {
  const key = e.key;

  if ((key >= "0" && key <= "9") || ["+", "-", "*", "/", ".", "%"].includes(key)) {
    expression += key;
    input.value = expression;
  }

  else if (key === "Backspace") {
    expression = expression.slice(0, -1);
    input.value = expression;
  }

  else if (key === "Enter") {
    try {
      let result = calculateExpression(expression);
      expression = result.toString();
      input.value = expression;
    } catch {
      input.value = "Error";
      expression = "";
    }
    e.preventDefault();
  }

  else if (key === "Escape") {
    expression = "";
    input.value = "";
  }
});
