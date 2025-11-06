"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { ChevronDownIcon } from "@/public/svgs/index";
import type { Category } from "@/types";



export default function CategoryMenu({ category }: { category: Category }) {
  // If category has no subcategories, show a simple link
  if (!category.subcategories || category.subcategories.length === 0) {
    return (
      <Link
        href={`/collection/${category.slug}`}
        className="text-lg font-normal cursor-pointer  transition text-nowrap leading-12"
      >
        {category.title}
      </Link>
    );
  }

  // Otherwise, show dropdown menu
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="text-lg flex items-center gap-1 text-md font-normal text-secondary-foreground focus:outline-none transition cursor-pointer text-nowrap leading-12">
        {category.title}
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-background min-w-[200px] rounded-none">
        {category.subcategories.map((sub) => (
          <DropdownMenuItem key={sub.id} className="hover:bg-secondary">
            <Link
              href={`/collections/${sub.slug}`}
              className="text-base hover:text-secondary transition px-2"
            >
              {sub.title}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
