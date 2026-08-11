import api from "@/services/api";

import type {
  AdminProduct,
  CatalogOption,
  CreateProductData,
  ProductVariant,
  ProductVariantPayload,
  ProductVariantResponse,
  ProductImage,
  ProductImagesResponse,
  ProductImageUploadResponse,
  PaginatedPublicProductsResponse,
  PublicProduct,
  PublicProductDetail,
  PublicProductDetailResponse,
  PublicProductFiltersResponse,
  PublicProductQuery,
} from "@/types/product";

interface CreateProductResponse {
  message: string;
  product: AdminProduct;
}

interface AdminProductsResponse {
  data: AdminProduct[];
  current_page?: number;
  last_page?: number;
  per_page?: number;
  total?: number;
}

/**
 * Obtiene las marcas disponibles para el formulario.
 */
export const getAdminBrands = async (): Promise<CatalogOption[]> => {
  const response = await api.get<CatalogOption[] | { data: CatalogOption[] }>(
    "/admin/brands",
  );

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return response.data.data;
};

/**
 * Obtiene las categorías disponibles para el formulario.
 */
export const getAdminCategories = async (): Promise<CatalogOption[]> => {
  const response = await api.get<
    CatalogOption[] | { data: CatalogOption[] }
  >("/admin/categories");

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return response.data.data;
};

/**
 * Obtiene los productos registrados en el panel administrativo.
 */
export const getAdminProducts =
  async (): Promise<AdminProductsResponse> => {
    const response = await api.get<AdminProductsResponse>(
      "/admin/products",
    );

    return response.data;
  };

export const getAdminProduct = async (
  productId: number,
): Promise<AdminProduct> => {
  const response = await api.get<{ product: AdminProduct }>(
    `/admin/products/${productId}`,
  );

  return response.data.product;
};

/**
 * Registra un producto con sus variantes e imágenes.
 */
export const createAdminProduct = async (
  product: CreateProductData,
): Promise<CreateProductResponse> => {
  const formData = new FormData();

  /*
   * Información general
   */
  formData.append("name", product.name);
  formData.append(
    "description",
    product.description ?? "",
  );
  formData.append(
    "brand_id",
    String(product.brand_id),
  );
  formData.append(
    "category_id",
    String(product.category_id),
  );
  formData.append(
    "is_active",
    product.is_active ? "1" : "0",
  );
  formData.append(
    "is_featured",
    product.is_featured ? "1" : "0",
  );

  /*
   * Variantes
   */
  product.variants.forEach((variant, index) => {
    formData.append(
      `variants[${index}][sku]`,
      variant.sku,
    );

    formData.append(
      `variants[${index}][size]`,
      variant.size,
    );

    formData.append(
      `variants[${index}][color]`,
      variant.color,
    );

    formData.append(
      `variants[${index}][price]`,
      String(variant.price),
    );

    formData.append(
      `variants[${index}][stock]`,
      String(variant.stock),
    );

    formData.append(
      `variants[${index}][is_active]`,
      variant.is_active ? "1" : "0",
    );
  });

  /*
   * Imágenes
   *
   * Cada elemento debe ser un File real, no una URL blob.
   */
  product.images.forEach((image, index) => {
    console.log(`Imagen ${index + 1} agregada al FormData`, {
      name: image.name,
      type: image.type,
      size: image.size,
      isFile: image instanceof File,
    });

    formData.append(
      "images[]",
      image,
      image.name,
    );
  });

  /*
   * Solo enviamos el índice si hay imágenes.
   */
  if (product.images.length > 0) {
    formData.append(
      "primary_image_index",
      String(product.primary_image_index),
    );
  }

  /*
   * Comprobación temporal.
   *
   * En la consola debe aparecer images[] como File.
   */
  console.log("Contenido del FormData:");

  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      console.log(key, {
        name: value.name,
        type: value.type,
        size: value.size,
        isFile: true,
      });
    } else {
      console.log(key, value);
    }
  }

  const response = await api.post<CreateProductResponse>(
    "/admin/products",
    formData,
  );

  return response.data;
};

export const deleteAdminProduct = async (
  productId: number,
): Promise<string> => {
  const response = await api.delete<{ message: string }>(
    `/admin/products/${productId}`,
  );

  return response.data.message;
};

export interface UpdateProductData {
  name: string;
  description: string | null;
  brand_id: number;
  category_id: number;
  is_active: boolean;
  is_featured: boolean;
}

export const updateAdminProduct = async (
  productId: number,
  data: UpdateProductData,
): Promise<AdminProduct> => {
  const response = await api.patch<{
    message: string;
    product: AdminProduct;
  }>(`/admin/products/${productId}`, data);

  return response.data.product;
};

export const getProductVariants = async (
  productId: number,
): Promise<ProductVariant[]> => {
  const response = await api.get<{
    variants: ProductVariant[];
  }>(`/admin/products/${productId}/variants`);

  return response.data.variants;
};

export const createProductVariant = async (
  productId: number,
  data: ProductVariantPayload,
): Promise<ProductVariantResponse> => {
  const response = await api.post<ProductVariantResponse>(
    `/admin/products/${productId}/variants`,
    data,
  );

  return response.data;
};

export const updateProductVariant = async (
  variantId: number,
  data: Partial<ProductVariantPayload>,
): Promise<ProductVariantResponse> => {
  const response = await api.patch<ProductVariantResponse>(
    `/admin/variants/${variantId}`,
    data,
  );

  return response.data;
};

export const deleteProductVariant = async (
  variantId: number,
): Promise<string> => {
  const response = await api.delete<{ message: string }>(
    `/admin/variants/${variantId}`,
  );

  return response.data.message;
};

export const getProductImages = async (
    productId: number,
): Promise<ProductImage[]> => {

    const response =
        await api.get<ProductImagesResponse>(
            `/admin/products/${productId}/images`
        );

    return response.data.images;
};

export const uploadProductImages = async (
    productId: number,
    formData: FormData,
): Promise<ProductImageUploadResponse> => {

    const response =
        await api.post<ProductImageUploadResponse>(
            `/admin/products/${productId}/images`,
            formData,
            {
                headers: {
                    "Content-Type":
                        "multipart/form-data",
                },
            },
        );

    return response.data;
};

export const setPrimaryImage = async (
    imageId: number,
): Promise<string> => {

    const response =
        await api.patch<{
            message: string;
        }>(
            `/admin/images/${imageId}/primary`
        );

    return response.data.message;
};

export const deleteProductImage = async (
    imageId: number,
): Promise<string> => {

    const response =
        await api.delete<{
            message: string;
        }>(
            `/admin/images/${imageId}`
        );

    return response.data.message;
};

export const getPublicProducts = async (
  filters: PublicProductQuery = {},
): Promise<PaginatedPublicProductsResponse> => {
  const response =
    await api.get<PaginatedPublicProductsResponse>(
      "/products",
      {
        params: filters,
      },
    );

  return response.data;
};

export const getPublicProductFilters =
  async (): Promise<PublicProductFiltersResponse> => {
    const response =
      await api.get<PublicProductFiltersResponse>(
        "/products/filters",
      );

    return response.data;
  };

export const getPublicProductBySlug = async (
  slug: string,
): Promise<PublicProductDetail> => {
  const response =
    await api.get<PublicProductDetailResponse>(
      `/products/${slug}`,
    );

  return response.data.product;
};