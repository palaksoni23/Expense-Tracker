import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Chart from "./components/Chart";

function App() {
  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || []
  );
  const [dark, setDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="container">
        <header>
          <h1>Expense Tracker</h1>
          <button className="toggle" onClick={() => setDark(!dark)}>
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        <Chart expenses={expenses} />
        <ExpenseForm addExpense={(e) => setExpenses([...expenses, e])} />
        <ExpenseList
          expenses={expenses}
          deleteExpense={(id) =>
            setExpenses(expenses.filter((e) => e.id !== id))
          }
        />
      </div>
    </div>
  );
}

export default App;
