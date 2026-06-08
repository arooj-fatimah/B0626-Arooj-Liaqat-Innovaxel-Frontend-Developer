import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function ExpenseCard({ expense, handleDelete, handleEdit }) {
 return (
   <Card>
    <CardContent className="pt-6 flex justify-between items-center">

     <div>
      <h3 className="font-semibold text-lg">
       {expense.title}
      </h3>

      <p>{expense.category}</p>

      <p>{expense.date}</p>
     </div>

     <div className="text-right">
      <p className="font-bold text-lg">
       Rs. {expense.amount}
      </p>

      <div className="flex gap-2 mt-2">
       <Button
         size="sm"
         onClick={() => handleEdit(expense)}
       >
        Edit
       </Button>

       <Button
         size="sm"
         variant="destructive"
         onClick={() => handleDelete(expense.id)}
       >
        Delete
       </Button>
      </div>
     </div>

    </CardContent>
   </Card>
 );
}

export default ExpenseCard;