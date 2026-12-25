// Expense Tracker - plain JavaScript with localStorage persistence.

const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const expenseList = document.getElementById("expense-list");
const categoryTotals = document.getElementById("category-totals");
const totalAmount = document.getElementById("total-amount");
const expenseCount = document.getElementById("expense-count");
const noExpenses = document.getElementById("no-expenses");
const noCategories = document.getElementById("no-categories");

const STORAGE_KEY = "expense-tracker-expenses";

let expenses = loadExpenses();

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatAmount(amount) {
  return "Rs. " + amount.toFixed(2);
}

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function renderExpenses() {
  expenseList.innerHTML = "";
  noExpenses.style.display = expenses.length ? "none" : "block";

  expenses.forEach(function (expense) {
    const item = document.createElement("li");

    const info = document.createElement("div");
    info.className = "expense-info";
    const name = document.createElement("strong");
    name.textContent = expense.title;
    const meta = document.createElement("small");
    meta.textContent = expense.category + " | " + formatDate(expense.date);
    info.appendChild(name);
    info.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "expense-actions";
    const amount = document.createElement("strong");
    amount.textContent = formatAmount(expense.amount);
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      deleteExpense(expense.id);
    });
    actions.appendChild(amount);
    actions.appendChild(deleteButton);

    item.appendChild(info);
    item.appendChild(actions);
    expenseList.appendChild(item);
  });
}

function renderSummary() {
  const total = expenses.reduce(function (sum, expense) {
    return sum + expense.amount;
  }, 0);
  totalAmount.textContent = formatAmount(total);
  expenseCount.textContent = expenses.length;

  const totalsByCategory = {};
  expenses.forEach(function (expense) {
    totalsByCategory[expense.category] =
      (totalsByCategory[expense.category] || 0) + expense.amount;
  });

  categoryTotals.innerHTML = "";
  const categories = Object.keys(totalsByCategory).sort();
  noCategories.style.display = categories.length ? "none" : "block";

  categories.forEach(function (category) {
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = category;
    const amount = document.createElement("strong");
    amount.textContent = formatAmount(totalsByCategory[category]);
    item.appendChild(name);
    item.appendChild(amount);
    categoryTotals.appendChild(item);
  });
}

function render() {
  renderExpenses();
  renderSummary();
}

function addExpense(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!title || isNaN(amount) || amount <= 0 || !date) {
    alert("Please fill in all fields with a valid amount.");
    return;
  }

  expenses.unshift({
    id: Date.now(),
    title: title,
    amount: amount,
    category: category,
    date: date,
  });

  saveExpenses();
  render();
  form.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  titleInput.focus();
}

function deleteExpense(id) {
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });
  saveExpenses();
  render();
}

form.addEventListener("submit", addExpense);
dateInput.value = new Date().toISOString().slice(0, 10);
render();
