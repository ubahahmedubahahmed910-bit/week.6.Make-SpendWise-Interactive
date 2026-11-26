// 1. State: Array to store multiple expense records & budget variable
let totalBudget = 0;
let expenses = [];

// 2. DOM Element References
const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");
const expenseForm = document.getElementById("expense-form");
const expenseTitleInput = document.getElementById("expense-title");
const expenseAmountInput = document.getElementById("expense-amount");
const expenseCategoryInput = document.getElementById("expense-category");

const displayBudget = document.getElementById("display-budget");
const displaySpent = document.getElementById("display-spent");
const displayRemaining = document.getElementById("display-remaining");
const budgetStatus = document.getElementById("budget-status");
const expenseList = document.getElementById("expense-list");
const expenseCount = document.getElementById("expense-count");
const clearBtn = document.getElementById("clear-btn");

// 3. Process Data with Loops & Update Dashboard via DOM Manipulation
function updateDashboard() {
  // Loop through the expenses array to calculate total spending
  let totalSpent = 0;
  for (let i = 0; i < expenses.length; i++) {
    totalSpent += expenses[i].amount;
  }

  const remaining = totalBudget - totalSpent;

  // Update summary numbers in the DOM
  displayBudget.textContent = `$${totalBudget.toFixed(2)}`;
  displaySpent.textContent = `$${totalSpent.toFixed(2)}`;
  displayRemaining.textContent = `$${remaining.toFixed(2)}`;
  expenseCount.textContent = expenses.length;

  // 4. Decision Making with Conditionals
  evaluateBudgetStatus(totalBudget, totalSpent, remaining);

  // Render expense list items using a loop
  renderExpenseList();
}

function evaluateBudgetStatus(budget, spent, remaining) {
  budgetStatus.className = "status-banner";

  if (budget <= 0) {
    budgetStatus.textContent = "Please set a monthly budget to track your limits.";
    budgetStatus.classList.add("status-neutral");
  } else if (spent > budget) {
    budgetStatus.textContent = `Over Budget! You exceeded your limit by $${Math.abs(remaining).toFixed(2)}.`;
    budgetStatus.classList.add("status-danger");
  } else if (spent >= budget * 0.8) {
    budgetStatus.textContent = `Warning: You have used ${((spent / budget) * 100).toFixed(0)}% of your budget.`;
    budgetStatus.classList.add("status-warning");
  } else {
    budgetStatus.textContent = `On Track! You still have $${remaining.toFixed(2)} left to spend.`;
    budgetStatus.classList.add("status-good");
  }
}

function renderExpenseList() {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    expenseList.innerHTML = '<li class="empty-msg">No expenses recorded yet.</li>';
    return;
  }

  // Loop over stored records to build DOM elements
  expenses.forEach((expense) => {
    const li = document.createElement("li");
    li.className = "expense-item";

    li.innerHTML = `
      <div class="expense-meta">
        <strong>${expense.title}</strong>
        <span class="expense-category">${expense.category}</span>
      </div>
      <div class="expense-actions">
        <strong>$${expense.amount.toFixed(2)}</strong>
        <button class="delete-btn" data-id="${expense.id}" type="button">Delete</button>
      </div>
    `;

    expenseList.appendChild(li);
  });
}

// 5. Event Listeners for User Interactions
budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const enteredBudget = parseFloat(budgetInput.value);

  if (enteredBudget > 0) {
    totalBudget = enteredBudget;
    budgetInput.value = "";
    updateDashboard();
  }
});

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = expenseTitleInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);
  const category = expenseCategoryInput.value;

  if (title !== "" && amount > 0) {
    // Push new expense object into the array
    expenses.push({
      id: Date.now(),
      title: title,
      amount: amount,
      category: category
    });

    expenseForm.reset();
    updateDashboard();
  }
});

// Event delegation for deleting a single expense
expenseList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const idToDelete = Number(event.target.getAttribute("data-id"));
    expenses = expenses.filter((item) => item.id !== idToDelete);
    updateDashboard();
  }
});

// Clear all expenses button
clearBtn.addEventListener("click", function () {
  expenses = [];
  updateDashboard();
});

// Initial render
updateDashboard();
