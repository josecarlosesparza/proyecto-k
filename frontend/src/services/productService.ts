import api from "@/services/api";

import type {
  AdminProduct,
  CatalogOption,
  CreateProductData,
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