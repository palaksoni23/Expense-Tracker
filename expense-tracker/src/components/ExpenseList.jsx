function ExpenseList({ expenses, deleteExpense }) {
  return (
    <ul>
      {expenses.map((e) => (
        <li key={e.id} className="fade">
          <div>
            <strong>{e.title}</strong>
            <small>{e.category} • {e.date}</small>
          </div>
          <div className="right">
            <span>₹{e.amount}</span>
            <button className="delete" onClick={() => deleteExpense(e.id)}>✕</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
