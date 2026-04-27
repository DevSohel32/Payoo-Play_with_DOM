// Add Money
const addMoney = document.getElementById("btn-add-money");

addMoney.addEventListener("click", function (e) {
  e.preventDefault();
  
  const accountInput = document.getElementById("account-number");
  const amountInput = document.getElementById("amount");
  const pinInput = document.getElementById("pin");
  const balanceElement = document.getElementById("current_balance");

  const accountNumber = accountInput.value.trim();
  const addAmount = parseFloat(amountInput.value); 
  const pin = pinInput.value.trim();
  const currentBalance = parseFloat(balanceElement.innerText); 
  
  
  if (accountNumber.length !== 11) {
    alert("Please enter a valid 11 digit account number");
    return;
  }
  if (pin.length !== 4) { 
    alert("Please enter a valid 4 digit pin");
    return;
  }


  if (pin === "1234" && !isNaN(addAmount)) {
    const newBalance = currentBalance + addAmount;
    balanceElement.innerText = newBalance;
    accountInput.value = "";
    amountInput.value = "";
    pinInput.value = "";

    alert("Money Added Successfully!");
  } else {
    alert("Invalid PIN or Amount");
  }
});