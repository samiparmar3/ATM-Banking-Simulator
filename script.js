const amountInput = document.getElementById("amount");
const balanceText = document.getElementById("balance");
const historyList = document.getElementById("history");

const depositBtn = document.getElementById("depositBtn");
const withdrawBtn = document.getElementById("withdrawBtn");
const checkBtn = document.getElementById("checkBtn");

const bankAccount = {
    balance: 0,
    history: [],

    deposit(amount) {
        if (amount <= 0) {
            alert("Enter valid amount");
            return;
        }

        this.balance += amount;
        this.history.push(`Deposited ₹${amount}`);
        updateUI();
    },

    withdraw(amount) {
        if (amount <= 0) {
            alert("Enter valid amount");
            return;
        }

        if (amount > this.balance) {
            alert("Insufficient Balance");
            return;
        }

        this.balance -= amount;
        this.history.push(`Withdrawn ₹${amount}`);
        updateUI();
    },

    checkBalance() {
        alert(`Current Balance: ₹${this.balance}`);
    }
};

function updateUI() {
    balanceText.innerText = `₹${bankAccount.balance}`;

    historyList.innerHTML = "";

    bankAccount.history.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${index + 1}. ${item}</span>`;
        historyList.appendChild(li);
    });

    amountInput.value = "";
}

depositBtn.addEventListener("click", () => {
    const amount = Number(amountInput.value);
    bankAccount.deposit(amount);
});

withdrawBtn.addEventListener("click", () => {
    const amount = Number(amountInput.value);
    bankAccount.withdraw(amount);
});

checkBtn.addEventListener("click", () => {
    bankAccount.checkBalance();
});