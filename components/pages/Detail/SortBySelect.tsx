import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { useRouter, useSearchParams } from 'next/navigation';
import { ChangeEvent } from "react";


const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "best-selling", label: "Best selling" },
  { value: "alpha-asc", label: "Alphabetically, A-Z" },
  { value: "alpha-desc", label: "Alphabetically, Z-A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "date-asc", label: "Date, old to new" },
  { value: "date-desc", label: "Date, new to old" },
];

export function SortBySelect() {
   const searchParams = useSearchParams();
   const router = useRouter();
   const params =  new URLSearchParams(searchParams.toString());
   const handleChange = (e:ChangeEvent<HTMLSelectElement>)=>{
    params.set("sort", e.target.value)
    router.push(`?${params.toString()}`)
   }
  return (
    <NativeSelect
      defaultValue="featured"
      className="text-sm font-light rounded-xs"
      onChange={e=>handleChange(e)}
    >
      {SORT_OPTIONS.map((option) => (
        <NativeSelectOption key={option.value} value={option.value}  >
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
