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

export interface ProductVariant {
  id: number;
  product_id: number;
  sku: string;
  size: string;
  color: string;
  price: string | number;
  stock: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProductVariantPayload {
  sku: string;
  size: string;
  color: string;
  price: number;
  stock: number;
  is_active: boolean;
}

export interface ProductVariantResponse {
  message: string;
  variant: ProductVariant;
}

export interface ProductImage {
  id: number;
  product_id: number;
  path: string;
  url?: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProductImagesResponse {
  images: ProductImage[];
}

export interface ProductImageUploadResponse {
  message: string;
  images: ProductImage[];
}

export interface AdminProduct {
  id: number;
  brand_id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  is_featured: boolean;

  brand: ProductRelation | null;
  category: ProductRelation | null;

  variants: ProductVariant[];
  images: ProductImage[];

  variants_count: number;
  total_stock: number;
  minimum_price: number | null;
  maximum_price: number | null;
  primary_image: string | null;

  created_at: string | null;
  updated_at: string | null;
}

export interface PublicProductRelation {
  id: number;
  name: string;
}

export interface PublicProduct {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  is_featured: boolean;

  brand: PublicProductRelation | null;
  category: PublicProductRelation | null;

  minimum_price: number | null;
  maximum_price: number | null;
  total_stock: number;
  primary_image: string | null;
}

export interface PaginatedPublicProductsResponse {
  current_page: number;
  data: PublicProduct[];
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

export interface PublicProductImage {
  id: number;
  path: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
}

export interface PublicProductVariant {
  id: number;
  sku: string;
  size: string;
  color: string;
  price: number;
  stock: number;
  is_active: boolean;
}

export interface PublicProductDetail {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  is_featured: boolean;

  brand: PublicProductRelation | null;
  category: PublicProductRelation | null;

  images: PublicProductImage[];
  variants: PublicProductVariant[];
}

export interface PublicProductDetailResponse {
  product: PublicProductDetail;
}

export interface PublicProductFilterOption {
  id: number;
  name: string;
}

export interface PublicProductFiltersResponse {
  brands: PublicProductFilterOption[];
  categories: PublicProductFilterOption[];
  sizes: string[];
  colors: string[];
}

export interface PublicProductQuery {
  page?: number;
  search?: string;
  brand_id?: number | "";
  category_id?: number | "";
  size?: string;
  color?: string;
  min_price?: number | "";
  max_price?: number | "";
  sort?:
    | "newest"
    | "name_asc"
    | "name_desc"
    | "price_asc"
    | "price_desc";
}