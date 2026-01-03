import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    addExpense({ ...form, id: Date.now(), amount: +form.amount });
    setForm({ title: "", amount: "", category: "Food", date: "" });
  };

  return (
    <form onSubmit={submitHandler}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="amount" type="number" placeholder="Amount" value={form.amount} onChange={handleChange} />
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
      </select>
      <input name="date" type="date" value={form.date} onChange={handleChange} />
      <button>Add</button>
    </form>
  );
}

export default ExpenseForm;
