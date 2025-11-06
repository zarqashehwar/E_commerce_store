import {CardDemo} from "@/components/common/PlantCard";

export default function TopCategory() {
  return (
    <main className="padding-x padding-y">
   <h2 className="section-title ">Top Categories</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 ">
  {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
    <CardDemo key={item} />
  ))}
</div>
 </main>
  )}


