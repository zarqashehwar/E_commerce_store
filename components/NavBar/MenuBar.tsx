import { Menu,PersonIcon } from "@/public/svgs/index";
import type { CategoryList } from "@/types";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { CategoryAccordion } from "./Accordion";

export function SheetDemo({ category }: { category: CategoryList }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
         <div className="inline lg:hidden">
        <Menu/>
        </div>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>
          <div className="flex gap-2 items-center  "> {/* Added lg:ml-0 to keep it next to contact on desktop */}
          <PersonIcon/>
          <h3 className="text-lg font-normal">Login</h3>
        </div>
        </SheetTitle>
        </SheetHeader>
        <CategoryAccordion category={category}/>
      </SheetContent>
    </Sheet>
  )
}
