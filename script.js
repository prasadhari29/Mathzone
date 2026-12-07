
function calculate(operation) {

    let a = Number(document.getElementById("num1").value);

    let b = Number(document.getElementById("num2").value);

    let result;

    if (operation === "add") {
        result = a + b;
    }

    else if (operation === "subtract") {
        result = a - b;
    }

    else if (operation === "multiply") {
        result = a * b;
    }

    else if (operation === "divide") {

        if (b === 0) {
            result = "Cannot divide by zero";
        } else {
            result = a / b;
        }

    }

    document.getElementById("result").innerText =
        "Result: " + result;

}

function percentage() {

    let value = Number(document.getElementById("value").value);

    let total = Number(document.getElementById("total").value);

    if (total <= 0 || document.getElementById("value").value === "") {
        document.getElementById("percentageResult").innerText =
        "Enter valid values";
        return;
    }

    let result = (value / total) * 100;

    document.getElementById("percentageResult").innerText =
    "Percentage: " + result + "%";

}

function updateFields() {

    let shape = document.getElementById("shape").value;

    let second = document.getElementById("second");

    if (shape === "circle") {
        second.style.display = "none";
        document.getElementById("first").placeholder = "Enter radius";
    }

    else if (shape === "rectangle") {
        second.style.display = "inline-block";
        document.getElementById("first").placeholder = "Enter length";
        second.placeholder = "Enter width";
    }

    else {
        second.style.display = "inline-block";
        document.getElementById("first").placeholder = "Enter base";
        second.placeholder = "Enter height";
    }
}


function calculateArea() {

    let shape = document.getElementById("shape").value;

    let a = Number(document.getElementById("first").value);

    let b = Number(document.getElementById("second").value);

    let result;

    if (document.getElementById("first").value === "" || a <= 0) {
        result = "Enter valid measurements";
    }

    else if (shape === "circle") {
        result = Math.PI * a * a;
    }

    else if (document.getElementById("second").value === "" || b <= 0) {
        result = "Enter valid measurements";
    }

    else if (shape === "rectangle") {
        result = a * b;
    }

    else {
        result = (a * b) / 2;
    }

    document.getElementById("areaResult").innerText =
    "Area: " + (typeof result === "number" ? result.toFixed(2) : result);
}

function checkAnswer(answer) {

    let result = document.getElementById("quizResult");

    if (answer === 120) {
        result.innerText = "Correct! Excellent work!";
    }

    else {
        result.innerText = "Incorrect! Try again.";
    }

}

