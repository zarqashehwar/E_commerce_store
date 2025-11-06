import FilterSidebar from "@/components/pages/Detail/FilterSideBar"
import ProductSidebar from "@/components/pages/Detail/ProductsSiderbar"
import Breadcrumbs from "@/components/Reuse/BreadCrumb"

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {

  return (
 <div className="padding-x padding-b">
  <Breadcrumbs />
<h1 className="collection-title">Indoor Plants</h1>
<p className="text-sm text-light leading-normal  lg:text-base  lg:leading-7 text-pretty max-w-[110ch]">Indoor Plants not only decorate living areas, but they also help clean the environment and improve air quality around us. Plants help reduce stress and create a feeling of well-being also plants help lower background noise.</p>

<div className="flex padding-y space-x-10">
  <div className="hidden lg:flex">
  <FilterSidebar/>
  </div>
  <div className="flex-1">
    <ProductSidebar/>
  </div>
</div>

 </div>
 
  )
}