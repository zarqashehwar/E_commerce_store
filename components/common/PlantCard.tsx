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
import { Product } from "@/types"
import { ShoppingCart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"


export  function CardDemo({item}:{item:Product}) {
  if(!item){
    return (
      <h1>Sorry </h1>
    )
  }
  return (
    <Card className="w-full max-w-sm rounded-sm py-0 px-0 shadow-xl gap-3 group flex flex-col justify-between ">
      <CardHeader className="p-0 ">
      <Link   href={`/products/zarqa`}>
       <div className="aspect-square relative">
       <Image src={item.imageCover} alt="Plant Image" fill  />
       </div>
      </Link>

      </CardHeader>
      <CardContent className="px-3 py-0 w-full">
        <Link   href={`/products/${item.slug}`}>
      <p className="hover:underline underline-offset-2">
       {item.title || 'Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال'} 
      </p>
      </Link>
      <span>{`Dhs. ${item.old_price} - ${item.price}`}</span>
      </CardContent>
      <CardFooter className="flex transition-all  w-full  flex-col xl:flex-row justify-between items-center gap-2 px-3 pb-3 bg-green">
        <Button  variant="outline" className="w-full xl:w-auto rounded-sm" >Quick Shop</Button>
        <Button   className="flex-1 w-full xl:w-auto rounded-sm h-full"  size="icon" > <ShoppingCart/>
        </Button>
      </CardFooter>
    </Card>
  )
}


  export function ListViewCard({item}:{item:Product}){
    return (
      <Card className="w-full max-w-7xl p-2 sm:p-4 relative  flex flex-row gap-0 justify-between rounded-none shadow-xl  ">
    <div className="relative max-sm:size-20  w-full max-w-[250px] aspect-square  mx-auto">
  <Image
    src={item.imageCover}
    alt={item.title}
    fill
    className="object-cover rounded-t-sm"
 
  />
</div>

     <div className="flex-1 flex flex-col  lg:flex-row justify-between items-start p-2 lg:p-4 ">
<div >
      <h2 className="text-base lg:text-lg font-normal lg:font-semibold leading-7 max-w-[40ch] ">
        {item.title || 'Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال'} 
      </h2>
       <p className="hidden text-balance max-w-[50ch]  leading-7 my-4  sm:block  lg:line-clamp-3 ">
        {item.description || 'Money Tree Pachira Aquatica, "Twisted Trunk" 130 - 150cm شجرة المال' }
      </p>
      <p className="text-muted-foreground font-light text-sm hidden lg:inline">View Full Detail</p>
     </div>
 <div>
      <p className="mb-6 text-muted-foreground">{`Dhs. ${item.old_price} - ${item.price}`}</p>
      <div className="max-w-sm flex flex-row lg:flex-col gap-2 flex-wrap   lg:relative">
        <Button   className="w-full sm:w-auto lg:w-full  rounded-sm px-2 ">Add To Cart</Button>
        <Button  variant="outline" className="w-full sm:w-auto lg:w-full  rounded-sm " >Quick Shop</Button>
      </div>
      </div>
      </div>
    </Card>
    )
  }