import { useState } from "react";
import "./ExpenseForm.css";

export function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCat] = useState("Food");

  const trimmedTitle = title.trim();
  const numericAmount = Number(amount);

  function handleSubmit(e) {
    e.preventDefault();

    if (!trimmedTitle || numericAmount <= 0) return;

    addExpense({
      title: trimmedTitle,
      amount: numericAmount,
      category: category,
      id: crypto.randomUUID(),
    });
    setAmount("");
    setTitle("");
    setCat("Food");
  }

  return (
    <div className="form-card">
      <p className="add-new-expense">Add an expense</p>
      <form onSubmit={handleSubmit} className="form">
        <div className="label-items">
          <label htmlFor="item" className="title-label">
            Title
            <input
              name="item"
              type="text"
              placeholder="e.g Lunch"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-item"
            />
          </label>

          <label htmlFor="amount">
           <span className="amount-text-label">Amount</span>
            <input
              name="amount"
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input-amount"
            />
          </label>

          <label htmlFor="select">
            <span className="category-text-label">
               Category
            </span>
           
            <select
              value={category}
              onChange={(e) => setCat(e.target.value)}
              className="select-category          "
            >
              <option value="Food">Food</option>
              <option value="Bills">Bills</option>
              <option value="Transport">Transport</option>
            </select>
          </label>
        </div>
        <div className="button-container">
          <button type="submit" className="submit-btn">
            Add Expense
          </button>
        </div>
      </form>
    </div>
  );
}
