
const userInput = document.querySelector("#user-input");
const checkBtn = document.querySelector("#check-btn");
const clearBtn = document.querySelector("#clear-btn");
const resultsDiv = document.querySelector("#results-div");

const numberBases = [
    /^1?\s+(\d{3})-(\d{3})-(\d{4})$/,
    /^1?\s+\((\d{3})\)\s+(\d{3})-(\d{4})$/,
    /^1?\((\d{3})\)(\d{3})-(\d{4})$/,
    /^1?\s+(\d{3})\s+(\d{3})\s+(\d{4})$/,
    /^(\d{3})(\d{3})(\d{4})$/,
    /^(\d{3})-(\d{3})-(\d{4})$/,
    /^\((\d{3})\)(\d{3})-(\d{4})$/
];

function clearResult() {
    return resultsDiv.innerHTML = "";
}

function verify(entry) {
    let resultsText;
    if (entry.value == "") {
        alert("Please provide a phone number");
    };
    for (let element of numberBases) {
        if (element.test(entry.value)) {
            resultsText = `Valid US number: ${entry.value}`;
            break
        } else {
            resultsText = `Invalid US number: ${entry.value}`;
        };
    };
    return resultsText;
}

function main() {
    const results = document.createElement("p");
    results.textContent = verify(userInput);
    resultsDiv.appendChild(results);
}

checkBtn.addEventListener("click", main);
clearBtn.addEventListener("click", clearResult);
