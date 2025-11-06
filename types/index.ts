export interface Subcategory {
  id: string;
  title: string;
  slug: string;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  subcategories: Subcategory[];
}
export type CategoryList = Category[];

export type FilterFormValues = {
  inStock: boolean;
  outOfStock: boolean;
  priceFrom: string;
  priceTo: string;
};

export interface SortFormValues {
  sortOption: string;
}

export interface ProductImage {
  id: number;
  url: string;
  alt: string;
}

export interface ProductGalleryProps {
  images: ProductImage[];
}

export interface ProductVariantFormProps {
  userId: string; // logged-in user ID
  productId: string;
  productName: string;
  price: number;
}

export interface VariantFormValues {
  height: string;
  pot: string;
}

export interface ProductVariant {
  height: string[];
  pot: string[];
}

export interface Product {
  _id?: string;
  title: string;
  slug?: string;
  description?: string;
  care_instructions?: string[];
  category: string;
  price: number;
  old_price?: number;
  discount_percent?: number;
  images: ProductImage[];
  variants?: ProductVariant;  // ✅ make sure this matches your data
  stock?: number;
  tags?: string[];
  isFeatured?: boolean;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
export interface ProductDetailProps {
  product: Product;
}
