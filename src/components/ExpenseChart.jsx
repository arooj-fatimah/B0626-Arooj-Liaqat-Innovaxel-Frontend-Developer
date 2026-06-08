import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer,
} from "recharts";

function ExpenseChart({ data }) {
 return (
   <div className="bg-white p-4 rounded-lg shadow mt-6">
    <h2 className="text-lg font-semibold mb-4">
     Spending by Category
    </h2>

    <ResponsiveContainer width="100%" height={300}>
     <BarChart data={data}>
      <XAxis dataKey="category" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="total" fill="#22c55e" />
     </BarChart>
    </ResponsiveContainer>
   </div>
 );
}

export default ExpenseChart;