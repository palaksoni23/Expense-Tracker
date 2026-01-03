function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="summary">
      <h3>Total Expense: ₹{total}</h3>
    </div>
  );
}

export default Summary;
