import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCards from "./components/SummaryCards";
import Filters from "@/components/Filters.jsx";
import ExpenseChart from "./components/ExpenseChart";

function App() {
 const [expenses, setExpenses] = useState(() => {
  const stored = localStorage.getItem("expenses");

  return stored ? JSON.parse(stored) : [];
 });

 const [editingExpense, setEditingExpense] = useState(null);
 const [filter, setFilter] = useState("all");
 const [dateFilter, setDateFilter] = useState("");

 const filteredExpenses = expenses.filter((expense) => {
  const matchesCategory =
    filter === "all" || expense.category === filter;

  const matchesDate = !dateFilter || expense.date === dateFilter;

  return matchesCategory && matchesDate;
 });


 const categoryTotals = filteredExpenses.reduce(
   (acc, expense) => {
    if (!acc[expense.category]) {
     acc[expense.category] = 0;
    }

    acc[expense.category] += expense.amount;

    return acc;
   }, {});

 const chartData = Object.entries(categoryTotals).map(
   ([category, total]) => ({ category, total })
 );


 useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
 }, [expenses]);

 const handleDelete = (id) => {
  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== id
  );

  setExpenses(updatedExpenses);
 };

 const handleEdit = (expense) => {
  setEditingExpense(expense);
 };

 return (
   <div className="min-h-screen bg-slate-100 p-6">
    <div className="max-w-6xl mx-auto">

     <h1 className="text-4xl font-bold mb-6">
      Expense Tracker
     </h1>

     <div className="grid grid-cols-3 items-center ">

     <Filters filter={filter} setFilter={setFilter} />

     <div className="flex mb-6 gap-4 items-center">
      <input
        type="date"
        className="border p-2 rounded"
        value={dateFilter}
        onChange={(e) => setDateFilter(e.target.value)}
      />

      <button
        className="px-3 py-2 bg-gray-200 rounded"
        onClick={() => setDateFilter("")}
      >
       Clear
      </button>
     </div>

     </div>

     <SummaryCards expenses={filteredExpenses} />

     <div className="grid md:grid-cols-3 gap-6">

      <div>
       <ExpenseForm
         expenses={expenses}
         filter={filter}
         setExpenses={setExpenses}
         editingExpense={editingExpense}
         setEditingExpense={setEditingExpense}
       />
      </div>

      <div className="md:col-span-2">
       <ExpenseList
         expenses={filteredExpenses}
         handleDelete={handleDelete}
         handleEdit={handleEdit}
         filter={filter}
       />
      </div>

     </div>

     <ExpenseChart data={chartData} />

    </div>
   </div>
 );
}

export default App;