export interface ProductRelation {
  id: number;
  name: string;
}

export interface AdminProduct {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  is_featured: boolean;
  brand: ProductRelation | null;
  category: ProductRelation | null;
  variants_count: number;
  total_stock: number;
  minimum_price: number | null;
  maximum_price: number | null;
  primary_image: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface PaginatedProductsResponse {
  current_page: number;
  data: AdminProduct[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

export interface CatalogOption {
  id: number;
  name: string;
}

export interface ProductVariantFormData {
  sku: string;
  size: string;
  color: string;
  price: string;
  stock: string;
  is_active: boolean;
}

export interface CreateProductData {
  name: string;
  description: string | null;
  brand_id: number;
  category_id: number;
  is_active: boolean;
  is_featured: boolean;

  variants: Array<{
    sku: string;
    size: string;
    color: string;
    price: number;
    stock: number;
    is_active: boolean;
  }>;

  images: File[];
  primary_image_index: number;
}

export interface CreateProductResponse {
  message: string;
  product: AdminProduct;
}