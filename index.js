let displayResult = document.querySelector(".display-result");


let one = document.querySelector(".click-one");
let two = document.querySelector(".click-tow");
let three = document.querySelector(".click-three");
let four = document.querySelector(".click-four");
let five = document.querySelector(".click-five");
let six = document.querySelector(".click-six");
let seven = document.querySelector(".click-seven");
let eight = document.querySelector(".click-eight");
let nine = document.querySelector(".click-nine");
let zero = document.querySelector(".click-zero");
let into = document.querySelector(".click-into");
let divide = document.querySelector(".click-divide");
let plus = document.querySelector(".click-plus");
let minus = document.querySelector(".click-minus");
let percent = document.querySelector(".click-percent");
let ac = document.querySelector(".click-ac");
let del = document.querySelector(".click-del");
let dot = document.querySelector(".click-dot");
let equal = document.querySelector(".click-equal");


// zero = 0,one = 1,two = 2,three = 3,four = 4,five = 5,six = 6,seven = 7,eight = 8,nine = 9;

// let buttons = document.querySelectorAll(".button-key");

// buttons.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     let val = btn.dataset.value;
//     if (val) displayResult.textContent += val;
//   });
// });


let display = document.querySelector(".display-result");
let buttons = document.querySelectorAll(".button-key");

let expression = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (value === "AC") {
      expression = "";
      display.textContent = "";
    } else if (value === "DEL") {
      expression = expression.slice(0, -1);
      display.textContent = expression;
    } else if (value === "=") {
      try {
        // Evaluate the expression
        const result = eval(expression);
        display.textContent = result;
        expression = result.toString(); // Allow chaining
      } catch (e) {
        display.textContent = "Error";
        expression = "";
      }
    } else {
      expression += value;
      display.textContent = expression;
    }
  });
});

