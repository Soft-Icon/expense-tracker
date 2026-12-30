import "./Summary.css";
export function Summary({ expenses }) {
  const expenseAmount = expenses.reduce(
    (acc, expense) => acc + expense.amount,
    0,
  );
  const expenseCount = expenses.length;

  return (
    <div className="summary-card">
      <div className="summary-content">
        <p className="total-spent">Total spent</p>
        <p className="total-value">
          <strong>₦{Number(expenseAmount).toLocaleString()}</strong>
        </p>
      </div>
      <p className="expense-count">
        {expenseCount} {expenseCount === 1 ? "expense" : "expenses"}
      </p>
    </div>
  );
}
