import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"

export function SortBySelect() {
  return (
    <NativeSelect defaultValue="featured" className="text-sm font-light -py-2 rounded-xs">
      <NativeSelectOption value="featured">
        Featured
      </NativeSelectOption>
      <NativeSelectOption value="best-selling">
        Best selling
      </NativeSelectOption>
      <NativeSelectOption value="alpha-asc">
        Alphabetically, A-Z
      </NativeSelectOption>
      <NativeSelectOption value="alpha-desc">
        Alphabetically, Z-A
      </NativeSelectOption>
      <NativeSelectOption value="price-asc">
        Price, low to high
      </NativeSelectOption>
      <NativeSelectOption value="price-desc">
        Price, high to low
      </NativeSelectOption>
      <NativeSelectOption value="date-asc">
        Date, old to new
      </NativeSelectOption>
      <NativeSelectOption value="date-desc">
        Date, new to old
      </NativeSelectOption>
    </NativeSelect>
  )
}