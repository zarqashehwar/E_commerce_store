import FilterSidebar from "@/components/pages/Detail/FilterSideBar";
import ProductSidebar from "@/components/pages/Detail/ProductsSiderbar";
import Breadcrumbs from "@/components/Reuse/BreadCrumb";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: {
    page?: string;
    sort?: string;
    inStock?: string;
    outOfStock?: string;
    priceFrom?:string;
    priceTo?:string;

  };
}

export default async function Page({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const queryString = new URLSearchParams(await searchParams).toString();
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/categories/collection/${slug}?${queryString}`,
    { cache: "no-store" }
  );
  if (!res.ok) return notFound();
  const data = await res.json();
  console.log(data, "Data is there");
  const { category, products, totalPages, currentPage } = data;
  return (
    <div className="padding-x padding-b">
      <Breadcrumbs />
      <h1 className="collection-title">{category?.title || "Indoor"}</h1>
      <p className="text-sm text-light leading-normal lg:text-base lg:leading-7 text-pretty max-w-[110ch]">
        {category?.description ||
          "Indoor Plants not only decorate living areas, but they also help clean the environment and improve air quality around us. Plants help reduce stress and create a feeling of well-being also plants help lower background noise."}
      </p>

      <div className="flex padding-y space-x-10">
        <div className="hidden lg:flex">
          <FilterSidebar />
        </div>

        <div className="flex-1">
          <ProductSidebar 
            product={products} 
            totalPages={totalPages} 
            currentPage={currentPage} 
          />
        </div>
      </div>
    </div>
  );
}
