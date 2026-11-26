# SpendWise - Interactive Budgeting Application

SpendWise is a personal budgeting web application built with HTML, CSS, and JavaScript. In Week 6, the static layout was upgraded into an interactive dashboard capable of tracking multiple expenses, calculating totals automatically, and giving real-time budget feedback.

## Improvements Made This Week
- Added interactive forms to set a monthly budget and record individual expenses with titles, amounts, and categories.
- Replaced static placeholder numbers with live dashboard calculations (Total Budget, Total Spent, and Remaining Balance).
- Added a dynamic status banner that alerts the user when they are on track, nearing their budget limit, or over budget.
- Implemented individual expense deletion and a "Clear All" reset control.

## How Conditionals Are Used
Conditional statements (`if / else if / else`) in `evaluateBudgetStatus()` analyze spending against the user's budget:
- If no budget is set (`budget <= 0`), it prompts the user to enter one.
- If `spent > budget`, it displays a red warning showing how much the user went over budget.
- If `spent >= budget * 0.8`, it displays an amber caution alert showing the percentage of the budget used.
- Otherwise, it confirms the user is on track and displays the remaining balance.

## How Arrays Are Used to Store Data
Instead of separate variables for each expense, all records are stored in a single `expenses` array. Each entry is an object containing `{ id, title, amount, category }`. Using an array makes it straightforward to add new items with `.push()`, remove items with `.filter()`, and clear all records at once.

## How Loops and DOM Updates Work
- **Loops:** A `for` loop inside `updateDashboard()` iterates through the `expenses` array to sum up `totalSpent`. A `.forEach()` loop inside `renderExpenseList()` iterates over every expense object to create and append `<li>` elements to the page.
- **DOM Manipulation:** JavaScript selects elements using `document.getElementById()` and updates `.textContent`, `.className`, and `.innerHTML` directly on the webpage whenever data changes.

## How User Interactions Are Handled Through Events
- `submit` event listeners on `#budget-form` and `#expense-form` capture user input and call `event.preventDefault()` so the page does not reload.
- A `click` event listener on `#expense-list` uses event delegation to detect clicks on dynamically created `.delete-btn` buttons.
- A `click` event listener on `#clear-btn` empties the `expenses` array and refreshes the UI.

## Challenges Encountered and How They Were Resolved
- **Page Reloading on Form Submit:** Submitting forms initially refreshed the browser and wiped stored JavaScript variables. Calling `event.preventDefault()` inside the `submit` handlers solved this.
- **Deleting Dynamically Created Items:** Because expense rows are added after the page loads, attaching listeners directly to delete buttons failed on new items. Using event delegation on the parent `<ul>` element (`#expense-list`) ensured every new delete button works reliably.