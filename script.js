// Get DOM elements
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

// Base URL for exchange rate API
const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

// Populate dropdowns with currency codes
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Function to update flag based on selected currency
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

// Function to get exchange rate
const getExchangeRate = async () => {
    let amount = amountInput.value;
    if (amount === "" || amount < 1) {
        amount = 1;
        amountInput.value = "1";
    }

    try {
        const URL = `${BASE_URL}/${fromCurr.value}`;
        let response = await fetch(URL);
        let data = await response.json();
        let rate = data.rates[toCurr.value];
        
        if (rate) {
            let finalAmount = (amount * rate).toFixed(2);
            msg.innerText = `${amount} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
        } else {
            msg.innerText = "Exchange rate not available";
        }
    } catch (error) {
        msg.innerText = "Error fetching exchange rate. Please try again.";
        console.error("Error:", error);
    }
};

// Add event listener to button
btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    getExchangeRate();
});

// Add swap functionality to the arrow icon
const swapIcon = document.querySelector(".fa-arrow-right-arrow-left");
swapIcon.addEventListener("click", () => {
    // Swap the selected values
    let tempValue = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = tempValue;
    
    // Update flags
    updateFlag(fromCurr);
    updateFlag(toCurr);
    
    // Update exchange rate
    getExchangeRate();
});

// Load initial exchange rate on page load
window.addEventListener("load", () => {
    getExchangeRate();
});

// Add enter key support for amount input
amountInput.addEventListener("keypress", (evt) => {
    if (evt.key === "Enter") {
        evt.preventDefault();
        getExchangeRate();
    }
});