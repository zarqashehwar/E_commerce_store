import { ChatBubbleIcon, PersonIcon, ShoppingCartIcon,Menu } from "@/public/svgs/index";
import Image from "next/image";
import type { Category } from "@/types";
import { SheetDemo } from "../NavBar/MenuBar";
import CategoryMenu from "../NavBar/CategoryMenu";
import Link from "next/link";


const ContactInfo = () => (
  <>
    {/* <ChatBubbleIcon /> */}
    <div className="flex flex-row gap-3 items-end lg:flex-col lg:gap-[0.10rem] ">
      <h3 className="text-sm lg:text-base  font-semibold tracking-wide text-secondary-foreground lg:leading-4">
        +971 58 512 1105
      </h3>
      <h3 className="text-sm font-light text-secondary-foreground">info@greensouq.ae</h3>
    </div>
  </>
);

export default async function Navbar() {
  const res = await  fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/`,{
    next: { revalidate: 60 },
  });
  const categoriesJson = await res.json(); 
const Categories = categoriesJson?.data;
  
  return (
    <nav className="bg-secondary py-2 padding-x lg:py-4 w-full">
      <ul className="flex lg:space-x-8 items-center">
       <SheetDemo  category = {Categories}/>
        <a href="#" className="cursor-pointer shrink-0 mx-auto lg:mx-0">
          <Image src="/images/logo.png" alt="Plant Logo" width={230} height={200} priority  />
        </a>
        <div className="hidden lg:flex gap-[0.45rem] items-start ml-auto ">
          <ContactInfo />
        </div>

        <div className="hidden lg:flex gap-2 items-center  "> 
          <PersonIcon/>
          <h3 className="text-lg font-normal text-secondary-foreground ">Login</h3>
        </div>
        <Link href="/cart">
        <div className="shrink-0">
          <ShoppingCartIcon/>
        </div>
        </Link>

      </ul>
       <div className="flex justify-center items-center gap-2 lg:hidden  border-t border-primary/20  mt-4 py-2">
        <div className="flex gap-2 items-center">
          <ContactInfo />
        </div>
      </div>
      {/* 4. Category Menu */}
      <div>
        <ul className="hidden lg:flex space-x-4 mt-4 flex-wrap">
          {Categories.map((cat:Category) => (
            <li key={cat.id}>
              <CategoryMenu category={cat} />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}