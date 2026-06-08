import { Card, CardContent } from "@/components/ui/card";

function SummaryCards({ expenses }) {
 const totalSpent = expenses.reduce(
   (total, expense) => total + expense.amount, 0);

 return (
   <div className="grid md:grid-cols-3 gap-4 mb-6">

    <Card>
     <CardContent className="pt-6">
      <h3>Total Expenses</h3>

      <p className="text-2xl font-bold">
       {expenses.length}
      </p>
     </CardContent>
    </Card>

    <Card>
     <CardContent className="pt-6">
      <h3>Total Spent</h3>

      <p className="text-2xl font-bold">
       Rs. {totalSpent}
      </p>
     </CardContent>
    </Card>

    <Card>
     <CardContent className="pt-6">
      <h3>Average Expense</h3>

      <p className="text-2xl font-bold">
       Rs.{expenses.length ? Math.round(totalSpent / expenses.length) : 0}
      </p>
     </CardContent>
    </Card>

   </div>
 );
}

export default SummaryCards;