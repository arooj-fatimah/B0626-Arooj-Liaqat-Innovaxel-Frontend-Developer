import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.jsx";

function ExpenseForm({ expenses, setExpenses, editingExpense, setEditingExpense }) {
 const [title, setTitle] = useState("");
 const [amount, setAmount] = useState("");
 const [category, setCategory] = useState("");
 const [date, setDate] = useState("");


 useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
   setTitle(editingExpense?.title);
   setAmount(editingExpense?.amount);
   setCategory(editingExpense?.category);
   setDate(editingExpense?.date);

 }, [editingExpense]);

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!title || !amount || !category || !date) {
   return;
  }

  if (editingExpense) {
   const updatedExpenses =
     expenses.map((expense) =>
       expense.id === editingExpense.id ? {
          ...expense,
          title,
          amount: Number(amount),
          category,
          date,
         }
         : expense
     );

   setExpenses(updatedExpenses);

   setEditingExpense(null);
  } else {
   const expense = {
    id: Date.now(),
    title,
    amount: Number(amount),
    category,
    date,
   };

   setExpenses([
    expense,
    ...expenses,
   ]);
  }

  setTitle("");
  setAmount("");
  setCategory("");
  setDate("");
 };

 return (
   <Card>
    <CardContent className="pt-6">
     <form onSubmit={handleSubmit} className="space-y-4">

      <div>
       <Label>Title</Label>
       <Input
         placeholder="Dinner with friends"
         value={title}
         onChange={(e) => setTitle(e.target.value)}
       />
      </div>

      <div>
       <Label>Amount</Label>
       <Input
         type="number"
         placeholder="2200"
         value={amount}
         onChange={(e) => setAmount(e.target.value)}
       />
      </div>

      <div>
       <Label>Category</Label>

       <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className="w-full">
         <SelectValue placeholder="Select Category" />
        </SelectTrigger>

        <SelectContent>
         <SelectItem value="Food">Food</SelectItem>
         <SelectItem value="Travel">Travel</SelectItem>
         <SelectItem value="Bills">Bills</SelectItem>
         <SelectItem value="Shopping">Shopping</SelectItem>
        </SelectContent>
       </Select>
      </div>

      <div>
       <Label>Date</Label>
       <Input
         type="date"
         value={date}
         onChange={(e) => setDate(e.target.value)}
       />
      </div>

      <Button type="submit">
       {editingExpense
         ? "Update Expense"
         : "Add Expense"}
      </Button>

     </form>
    </CardContent>
   </Card>
 );
}

export default ExpenseForm;