import ProductGallery from "@/components/pages/Product/ProductGallery"
import Breadcrumbs from "@/components/Reuse/BreadCrumb"
import ProductDetail from "@/components/pages/Product/ProductDetail";
import { notFound } from "next/navigation";
import { transformProductImages } from "@/utils/transformProductImages";

export default async function ProductDetailPage ({params}:{params:Promise<{ slug: string }>}){
 const { slug } = await params; 
  const res = await fetch(
     `${process.env.NEXT_PUBLIC_API_URL}/products/${slug}`,
     {
    next: { revalidate: 60 },
  }
   );
 
   if (!res.ok) return notFound();
 
 const result = await res.json();
  const product= result.data.product[0];
  if(product?.images){
  product.images = transformProductImages(product.images, product.title);

  }
   
  return (
 <div className="padding-x padding-b">
   <Breadcrumbs />
 
 
 <div className="w-full flex flex-col lg:flex-row gap-8">
   <div className="w-full">
   <ProductGallery
  images={
    product?.images && product?.images.length > 0
      ? product?.images
      : [{ url: "/no-image.png", alt: "No image available" }]
  }
/>
   </div>
   <div className="w-full">
    {
      product && (
    <ProductDetail product= {product} />

      )
    }
   </div>
 </div>
 
  </div>


  )

}