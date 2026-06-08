import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function Filters({ filter, setFilter }) {
 return (
   <div className="mb-6">
    <Select value={filter} onValueChange={setFilter}>
     <SelectTrigger className="w-[200px]">
      <SelectValue placeholder="Filter by category" />
     </SelectTrigger>

     <SelectContent>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="Food">Food</SelectItem>
      <SelectItem value="Travel">Travel</SelectItem>
      <SelectItem value="Bills">Bills</SelectItem>
      <SelectItem value="Shopping">Shopping</SelectItem>
     </SelectContent>
    </Select>
   </div>
 );
}

export default Filters;