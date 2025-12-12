"use client";

import { useState } from 'react';
import { CardDemo, ListViewCard } from "@/components/common/PlantCard";
import { SortBySelect } from "./SortBySelect";
import { GridViewIcon, ListViewIcon } from "@/public/svgs";
import { FilterDialogDemo } from "./FilterDialog";
import { SortDialogDemo } from "./SortDialog";
import {Product, ProductSidebarProps } from '@/types';
import { PaginationDemo } from '@/components/Reuse/pagination';

export default function ProductSidebar({product,currentPage,totalPages}:ProductSidebarProps) {
 
  const [isGridView, setIsGridView] = useState(true); 
  const productDisplayClasses = isGridView
    ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4"
    : "flex flex-col gap-4"; 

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
        {Array.isArray(product) && product.map((item:Product) => (
          isGridView 
            ? <CardDemo key={item._id}  item ={item}/> // Grid Item
            : <ListViewCard key={item._id} item ={item} /> // List Item
        ))}
      </div>
      <div className='grid place-content-center my-4'>
        <PaginationDemo currentPage={currentPage} totalPages={totalPages}/>
      </div>
    </main>
  );
}
