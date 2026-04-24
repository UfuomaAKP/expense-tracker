const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionformEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const AmountEl = document.getElementById("amount");

// an array to store saved transactions as an organised data
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// add transaction to form when the submit button is clicked
transactionformEl.addEventListener("submit", addTransaction);

function addTransaction(e) {
  // e stands for event. this stops the form from refreshing & clearing
  // which is the default action of froms
  e.preventDefault();

  //get form values
  const description = descriptionEl.value.trim();
  //   converts amount to an integer
  const amount = parseFloat(AmountEl.value);

  transactions.push({
    id: Date.now(),
    description,
    amount,
  });

  //   save to local storage
  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();

  // reset form
  transactionformEl.reset();
}

function updateTransactionList() {
  // clear previous list
  transactionListEl.innerHTML = "";

  // sort transactions starting from most recent
  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionListEl.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");
  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expenses");

  li.innerHTML = `
    <span>${transaction.description}</span>
    <span>${formatCurrency(transaction.amount)}
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
    `;

  return li;
}

function updateSummary() {
  const balance = transactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0,
  );

  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  // update UI
  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expenseAmountEl.textContent = formatCurrency(expenses);
}

function formatCurrency(number) {
  return new Intl.NumberFormat("en-UK", {
    style: "currency",
    currency: "GBP",
  }).format(number);
}

function removeTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();
}

// initial render
updateTransactionList();
updateSummary();
