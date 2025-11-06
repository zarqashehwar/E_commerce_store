import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"


export  function CardDemo() {
  return (
    <Card className="w-full rounded-sm border-primary group">
      <CardHeader className="px-3">
      <Link   href={`/products/zarqa`}>
       <Image src="/images/logo.png" alt="Plant Image" width={400} height={500} className="rounded-md"/>
      </Link>

      </CardHeader>
      <CardContent className="px-3">
        <Link   href={`/products/zarqa`}>
      <p className="hover:underline underline-offset-2">
        Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال
      </p>
      </Link>
      <span>Dhs. 250.00 - Dhs. 385.00</span>
      </CardContent>
      <CardFooter className="hidden group-hover:flex max-w-full  flex-col xl:flex-row justify-center gap-2 px-3 ">
        <Button  variant="outline" className="w-full xl:w-auto rounded-sm " >Quick Shop</Button>
        <Button   className="w-full xl:w-auto rounded-sm px-2 ">Choose Options</Button>
      </CardFooter>
    </Card>
  )
}


  export function ListViewCard(){
    return (
      <Card className="w-full max-w-6xl relative  flex flex-row rounded-sm border-accent">
     <div className="w-[250px] relative  ">
       <Image src="/images/logo.png" alt="Plant Image" fill  className="rounded-md object-contain"/>
     </div>
     <div className="flex-1 flex flex-col lg:flex-row justify-between items-start  p-2 lg:p-6">
<div>
      <h2 className="text-base lg:text-lg font-normal lg:font-semibold leading-7 max-w-[40ch] ">
         Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال
      </h2>
       <p className="text-pretty max-w-[40ch] leading-7 my-4 hidden lg:block">
        Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال
      </p>
      <p className="text-muted-foreground font-light text-sm hidden lg:inline">View Full Detail</p>
     </div>
 <div>
      <p className="mb-6 text-muted-foreground">Dhs. 250.00 - Dhs. 385.00</p>
      <div className="max-w-sm flex flex-row lg:flex-col gap-2   lg:relative">
        <Button   className="w-auto lg:w-full  rounded-sm px-2 ">Choose Options</Button>
        <Button  variant="outline" className="w-auto lg:w-full  rounded-sm " >Quick Shop</Button>
      </div>
      </div>
      </div>
    </Card>
    )
  }