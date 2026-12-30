# Expense Tracker

A responsive expense tracking application built with React and Vite. It lets you record expenses, filter them by category, delete entries, and see your total spending at a glance.

## Features

- Add an expense with a title, amount, and category
- View expenses in a category-filtered list
- Filter expenses by **All**, **Food**, **Transport**, or **Bills**
- Calculate and display the total spent and expense count
- Delete individual expenses
- Save expenses in browser `localStorage` so they remain after a page refresh
- Display an empty state when no expenses match the selected filter

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES modules)
- CSS
- Browser `localStorage`

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/Soft-Icon/expense-tracker.git
cd expense-tracker
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address shown in the terminal, usually [http://localhost:5173](http://localhost:5173).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
expense-tracker/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── trash-bin.png
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── EmptyArray.jsx
│   ├── ExpenseForm.jsx
│   ├── ExpenseItem.jsx
│   ├── ExpenseList.jsx
│   ├── FilterBar.jsx
│   ├── Header.jsx
│   ├── Summary.jsx
│   ├── main.jsx
│   └── *.css
├── index.html
├── package.json
└── vite.config.js
```

## How It Works

The app keeps expense data in React state in `App.jsx`. Adding an expense creates a new expense object and updates the state. Deleting an expense removes it through a callback passed down to the expense item.

The selected category filters the expense list in `App.jsx`, and the summary calculates its values from the filtered expenses with `Array.reduce()`. Every state change is written to `localStorage`, and saved expenses are loaded when the app starts.

## Data Storage

Expenses are stored under the `expenses` key in browser `localStorage`.

```json
[
  {
    "id": "unique-expense-id",
    "title": "Lunch",
    "amount": 1500,
    "category": "Food"
  }
]
```

Clearing site data from the browser removes the saved expenses and restores the starter sample data.

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes
4. Push the branch
5. Open a pull request
