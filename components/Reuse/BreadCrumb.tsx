"use client";

import { ChevronDownIcon } from "@/public/svgs";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname(); 
  const pathParts = pathname.split("/").filter(Boolean); 

  return (
    <nav className=" text-sm lg:text-base text-muted-foreground pt-8 pb-4 " aria-label="Breadcrumb">
      <ul className="flex items-center space-x-1">
        {/* Home link */}
        <li>
          <Link href="/" className="hover:underline">
            Home
          </Link>
        </li>

        {/* Other parts */}
        {pathParts.map((part, index) => {
          const href = "/" + pathParts.slice(0, index + 1).join("/");
          const isLast = index === pathParts.length - 1;

          return (
            <li key={href} className="flex items-center space-x-1 tex-base text-wrap">
              <span className="-rotate-90"><ChevronDownIcon /></span>
              {isLast ? (
                <span className="capitalize ">{part.replace(/-/g, " ")}</span>
              ) : (
                <Link href={href} className="capitalize hover:underline">
                  {part.replace(/-/g, " ")}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
