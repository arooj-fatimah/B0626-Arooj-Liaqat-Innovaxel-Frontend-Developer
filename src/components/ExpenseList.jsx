import ExpenseCard from "./ExpenseCard";

function ExpenseList({expenses, handleDelete, handleEdit, filter}) {

 if (expenses.length === 0) {
  return (
    <div className="text-center py-10">
     No expenses added yet.
    </div>
  );
 }


 return (
   <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
    {expenses.map((expense) => (
      <ExpenseCard
        key={expense.id}
        expense={expense}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        filter = {filter}
      />
    ))}
   </div>
 );
}

export default ExpenseList;