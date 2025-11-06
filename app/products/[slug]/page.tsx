import ProductGallery from "@/components/pages/Product/ProductGallery"
import Breadcrumbs from "@/components/Reuse/BreadCrumb"
import ProductDetail from "@/components/pages/Product/ProductDetail";
import { dummyProducts } from "@/lib/data";

export default async function ProductDetailPage ({params}:{params:Promise<{ slug: string }>}){
 const product = dummyProducts[0];
  return (
 <div className="padding-x padding-b">
   <Breadcrumbs />
 
 
 <div className="w-full flex flex-col lg:flex-row gap-8">
   <div className="w-full">
   <ProductGallery images={product.images}  />
   </div>
   <div className="w-full">
    <ProductDetail product= {product} />
   </div>
 </div>
 
  </div>
  )

}