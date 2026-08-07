export interface CartItem {
  product_id: number;
  product_name: string;
  product_slug: string;
  image_path: string | null;

  variant_id: number;
  sku: string;
  size: string;
  color: string;
  price: number;

  quantity: number;
  stock: number;
}