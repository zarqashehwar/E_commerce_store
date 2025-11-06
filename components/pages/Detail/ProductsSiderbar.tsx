"use client";

import { useState } from 'react';
import { CardDemo, ListViewCard } from "@/components/common/PlantCard";
import { SortBySelect } from "./SortBySelect";
import { GridViewIcon, ListViewIcon } from "@/public/svgs";
import { FilterDialogDemo } from "./FilterDialog";
import { SortDialogDemo } from "./SortDialog";

export default function ProductSidebar() {
  const [isGridView, setIsGridView] = useState(true); 
  const mockProducts = [1, 2, 3, 4, 5, 6, 7, 8];

  const productDisplayClasses = isGridView
    ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4"
    : "flex flex-col gap-4"; // Simple column layout for list view

  return (
    <main>
      <div className="flex text-base font-semibold mb-4 space-x-2 lg:mb-8">
        <FilterDialogDemo/>
        <SortDialogDemo/>
        
        <div className="hidden lg:flex items-center gap-2">
          <span>Sort By</span>
          <SortBySelect/>
        </div>
        
        <div className="ml-auto flex space-x-1 items-center ">
          <span className="mr-2 hidden lg:inline-block">View as </span>
          
          {/* Grid View Icon */}
          <div 
            className={`cursor-pointer p-1 rounded transition-colors ${
              isGridView ? 'text-primary  bg-gray-100' : 'text-gray-400 hover:text-primary'
            }`} 
            onClick={() => setIsGridView(true)}
          >
            <GridViewIcon/>
          </div>
          
          {/* List View Icon */}
          <div 
            className={`cursor-pointer p-1 rounded transition-colors ${
              !isGridView ? 'text-primary bg-gray-100' : 'text-gray-400 hover:text-primary'
            }`}
            onClick={() => setIsGridView(false)}
          >
            <ListViewIcon/>
          </div>
        </div>
      </div>
      
      {/* Product Display Area (Dynamically rendered) */}
      <div className={productDisplayClasses}>
        {mockProducts.map((item) => (
          isGridView 
            ? <CardDemo key={item} /> // Grid Item
            : <ListViewCard key={item} /> // List Item
        ))}
      </div>
    </main>
  );
}
