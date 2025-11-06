import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { CategoryList, Category } from "@/types";
import Link from "next/link";

export function CategoryAccordion({ category }: { category: CategoryList }) {
  return (
    <Accordion type="single" collapsible className="w-full px-1">
      {category?.map((cat: Category) =>
        cat.subcategories && cat.subcategories.length > 0 ? (
          <AccordionItem key={cat.id} value={cat.slug}>
            <AccordionTrigger className="text-base py-4  hover:no-underline border-none">
              {cat.title}
            </AccordionTrigger>

            <AccordionContent className="flex flex-col gap-2 pl-2 py-2">
              {cat.subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  href={`/collection/${sub.slug}`}
                  className="text-sm hover:bg-muted rounded-md px-2 py-1 transition-colors"
                >
                  {sub.title}
                </Link>
              ))}
            </AccordionContent>
          </AccordionItem>
        ) : (
          // 🔵 Simple link for categories WITHOUT subcategories
          <div key={cat.id} className="">
            <Link
              href={`/collection/${cat.slug}`}
              className="block text-base rounded-md py-3 transition-colors"
            >
              {cat.title}
            </Link>
          </div>
        )
      )}
    </Accordion>
  );
}
