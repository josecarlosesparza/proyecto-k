import axios from "axios";
import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  createAdminProduct,
  getAdminBrands,
  getAdminCategories,
} from "@/services/productService";

import type {
  CatalogOption,
  CreateProductData,
  ProductVariantFormData,
} from "@/types/product";

interface LaravelValidationResponse {
  message: string;
  errors?: Record<string, string[]>;
}

const emptyVariant = (): ProductVariantFormData => ({
  sku: "",
  size: "",
  color: "",
  price: "",
  stock: "0",
  is_active: true,
});

const AdminCreateProduct = () => {
  const navigate = useNavigate();

  const [brands, setBrands] = useState<CatalogOption[]>([]);
  const [categories, setCategories] = useState<CatalogOption[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [brandId, setBrandId] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const [variants, setVariants] = useState<ProductVariantFormData[]>([
    emptyVariant(),
  ]);

  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [primaryImageIndex, setPrimaryImageIndex] = useState(0);

  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [generalError, setGeneralError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string[]>
  >({});

  useEffect(() => {
    const loadOptions = async () => {
      try {
        setIsLoadingOptions(true);
        setGeneralError(null);

        const [brandsResponse, categoriesResponse] = await Promise.all([
          getAdminBrands(),
          getAdminCategories(),
        ]);

        setBrands(brandsResponse);
        setCategories(categoriesResponse);
      } catch (error) {
        console.error(error);

        setGeneralError(
          "No fue posible cargar las marcas y categorías.",
        );
      } finally {
        setIsLoadingOptions(false);
      }
    };

    void loadOptions();
  }, []);

  const updateVariant = (
    index: number,
    field: keyof ProductVariantFormData,
    value: string | boolean,
  ) => {
    setVariants((currentVariants) =>
      currentVariants.map((variant, variantIndex) =>
        variantIndex === index
          ? {
              ...variant,
              [field]: value,
            }
          : variant,
      ),
    );
  };

  const handleVariantInput = (
    index: number,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const { name: fieldName, value } = event.target;

    updateVariant(
      index,
      fieldName as keyof ProductVariantFormData,
      value,
    );
  };

  const addVariant = () => {
    setVariants((currentVariants) => [
      ...currentVariants,
      emptyVariant(),
    ]);
  };

  const removeVariant = (index: number) => {
    setVariants((currentVariants) => {
      if (currentVariants.length === 1) {
        return currentVariants;
      }

      return currentVariants.filter(
        (_, variantIndex) => variantIndex !== index,
      );
    });
  };

  const handleImagesChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    console.log("Archivos seleccionados:", selectedFiles);

    selectedFiles.forEach((file, index) => {
      console.log(`Archivo seleccionado ${index + 1}:`, {
        name: file.name,
        type: file.type,
        size: file.size,
        isFile: file instanceof File,
      });
    });

    if (selectedFiles.length === 0) {
      return;
    }

    const availableSpaces = 8 - images.length;

    const acceptedFiles = selectedFiles.slice(
      0,
      availableSpaces,
    );

    const newPreviews = acceptedFiles.map((file) =>
      URL.createObjectURL(file),
    );

    setImages((currentImages) => [
      ...currentImages,
      ...acceptedFiles,
    ]);

    setImagePreviews((currentPreviews) => [
      ...currentPreviews,
      ...newPreviews,
    ]);

    event.target.value = "";
  };
  
  const removeImage = (index: number) => {
    URL.revokeObjectURL(imagePreviews[index]);

    setImages((currentImages) =>
      currentImages.filter(
        (_, imageIndex) => imageIndex !== index,
      ),
    );

    setImagePreviews((currentPreviews) =>
      currentPreviews.filter(
        (_, previewIndex) => previewIndex !== index,
      ),
    );

    setPrimaryImageIndex((currentIndex) => {
      if (index === currentIndex) {
        return 0;
      }

      if (index < currentIndex) {
        return currentIndex - 1;
      }

      return currentIndex;
    });
  };

  const getError = (field: string): string | undefined => {
    return validationErrors[field]?.[0];
  };

  const getVariantError = (
    index: number,
    field: keyof ProductVariantFormData,
  ): string | undefined => {
    return validationErrors[`variants.${index}.${field}`]?.[0];
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setGeneralError(null);
    setValidationErrors({});

  const productData: CreateProductData = {
    name: name.trim(),
    description: description.trim() || null,
    brand_id: Number(brandId),
    category_id: Number(categoryId),
    is_active: isActive,
    is_featured: isFeatured,

    variants: variants.map((variant) => ({
      sku: variant.sku.trim(),
      size: variant.size.trim(),
      color: variant.color.trim(),
      price: Number(variant.price),
      stock: Number(variant.stock),
      is_active: variant.is_active,
    })),

    images: images,
    primary_image_index: primaryImageIndex,
  };

    try {
      setIsSubmitting(true);

      console.log("Imágenes enviadas desde el formulario:", images);
      console.log("Cantidad de imágenes:", images.length);
      console.log(
        "Son archivos reales:",
        images.map((image) => image instanceof File),
      );

      await createAdminProduct(productData);

      navigate("/admin/productos", {
        replace: true,
        state: {
          successMessage: "Producto registrado correctamente.",
        },
      });
    } catch (error) {
      console.error(error);

      if (
        axios.isAxiosError<LaravelValidationResponse>(error) &&
        error.response
      ) {
        if (error.response.status === 422) {
          const errors = error.response.data.errors ?? {};

          console.log("Errores de validación:", errors);

          setValidationErrors(errors);
          setGeneralError(
            Object.values(errors).flat().join(" "),
          );

          return;
        }

        setGeneralError(
          error.response.data.message ??
            "No fue posible registrar el producto.",
        );

        return;
      }

      setGeneralError(
        "Ocurrió un error inesperado al registrar el producto.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Catálogo
          </p>

          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
            Registrar producto
          </h2>

          <p className="mt-2 text-slate-600">
            Agrega la información general y las variantes del producto.
          </p>
        </div>

        <Link
          to="/admin/productos"
          className="rounded-md border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Volver a productos
        </Link>
      </div>

      {generalError && (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {generalError}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="mt-8 space-y-8"
      >
        <section className="rounded-lg bg-white p-6 shadow-sm">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-xl font-semibold text-slate-950">
              Información general
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Describe el producto y define su clasificación.
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Nombre del producto
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                placeholder="Ej. Camisa Gucci de seda"
              />

              {getError("name") && (
                <p className="mt-1 text-sm text-red-600">
                  {getError("name")}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="brand"
                className="block text-sm font-medium text-slate-700"
              >
                Marca
              </label>

              <select
                id="brand"
                value={brandId}
                disabled={isLoadingOptions}
                onChange={(event) => setBrandId(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950 disabled:bg-slate-100"
              >
                <option value="">Selecciona una marca</option>

                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>

              {getError("brand_id") && (
                <p className="mt-1 text-sm text-red-600">
                  {getError("brand_id")}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-slate-700"
              >
                Categoría
              </label>

              <select
                id="category"
                value={categoryId}
                disabled={isLoadingOptions}
                onChange={(event) => setCategoryId(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950 disabled:bg-slate-100"
              >
                <option value="">Selecciona una categoría</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              {getError("category_id") && (
                <p className="mt-1 text-sm text-red-600">
                  {getError("category_id")}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700"
              >
                Descripción
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={5}
                className="mt-2 w-full resize-y rounded-md border border-slate-300 px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                placeholder="Describe materiales, diseño, estilo y detalles relevantes."
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(event) => setIsActive(event.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />

              <span className="text-sm font-medium text-slate-700">
                Producto activo
              </span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(event) =>
                  setIsFeatured(event.target.checked)
                }
                className="h-4 w-4 rounded border-slate-300"
              />

              <span className="text-sm font-medium text-slate-700">
                Producto destacado
              </span>
            </label>
          </div>
        </section>

        <section className="rounded-lg bg-white p-6 shadow-sm">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-xl font-semibold text-slate-950">
              Imágenes del producto
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Selecciona hasta 8 imágenes y define una como portada.
            </p>
          </div>

          <div className="mt-6">
            <label
              htmlFor="product-images"
              className="block text-sm font-medium text-slate-700"
            >
              Seleccionar imágenes
            </label>

            <input
              id="product-images"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImagesChange}
              disabled={images.length >= 8}
              className="mt-2 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />

            <p className="mt-2 text-xs text-slate-500">
              JPG, PNG o WebP. Máximo 5 MB por imagen.
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Puedes seleccionar {8 - images.length} imágenes más.
            </p>

            {getError("images") && (
              <p className="mt-2 text-sm text-red-600">
                {getError("images")}
              </p>
            )}
          </div>

          {imagePreviews.length > 0 && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {imagePreviews.map((preview, index) => (
                <article
                  key={preview}
                  className="overflow-hidden rounded-lg border border-slate-200"
                >
                  <div className="aspect-square bg-slate-100">
                    <img
                      src={preview}
                      alt={`Vista previa ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-3 p-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="primary-image"
                        checked={primaryImageIndex === index}
                        onChange={() => setPrimaryImageIndex(index)}
                      />

                      <span className="text-sm font-medium text-slate-700">
                        Imagen principal
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="text-sm font-medium text-red-600 transition hover:text-red-700"
                    >
                      Eliminar imagen
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-lg bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">
                Variantes
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Define talla, color, precio, SKU y existencias.
              </p>
            </div>

            <button
              type="button"
              onClick={addVariant}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Agregar variante
            </button>
          </div>

          {getError("variants") && (
            <p className="mt-4 text-sm text-red-600">
              {getError("variants")}
            </p>
          )}

          <div className="mt-6 space-y-6">
            {variants.map((variant, index) => (
              <article
                key={index}
                className="rounded-lg border border-slate-200 p-5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-950">
                    Variante {index + 1}
                  </h4>

                  <button
                    type="button"
                    disabled={variants.length === 1}
                    onClick={() => removeVariant(index)}
                    className="text-sm font-medium text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Eliminar
                  </button>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
                  <div>
                    <label
                      htmlFor={`sku-${index}`}
                      className="block text-sm font-medium text-slate-700"
                    >
                      SKU
                    </label>

                    <input
                      id={`sku-${index}`}
                      name="sku"
                      type="text"
                      value={variant.sku}
                      onChange={(event) =>
                        handleVariantInput(index, event)
                      }
                      className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                      placeholder="GUC-SH-BLK-M"
                    />

                    {getVariantError(index, "sku") && (
                      <p className="mt-1 text-xs text-red-600">
                        {getVariantError(index, "sku")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`size-${index}`}
                      className="block text-sm font-medium text-slate-700"
                    >
                      Talla
                    </label>

                    <input
                      id={`size-${index}`}
                      name="size"
                      type="text"
                      value={variant.size}
                      onChange={(event) =>
                        handleVariantInput(index, event)
                      }
                      className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                      placeholder="M"
                    />

                    {getVariantError(index, "size") && (
                      <p className="mt-1 text-xs text-red-600">
                        {getVariantError(index, "size")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`color-${index}`}
                      className="block text-sm font-medium text-slate-700"
                    >
                      Color
                    </label>

                    <input
                      id={`color-${index}`}
                      name="color"
                      type="text"
                      value={variant.color}
                      onChange={(event) =>
                        handleVariantInput(index, event)
                      }
                      className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                      placeholder="Negro"
                    />

                    {getVariantError(index, "color") && (
                      <p className="mt-1 text-xs text-red-600">
                        {getVariantError(index, "color")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`price-${index}`}
                      className="block text-sm font-medium text-slate-700"
                    >
                      Precio
                    </label>

                    <input
                      id={`price-${index}`}
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={variant.price}
                      onChange={(event) =>
                        handleVariantInput(index, event)
                      }
                      className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                      placeholder="8500.00"
                    />

                    {getVariantError(index, "price") && (
                      <p className="mt-1 text-xs text-red-600">
                        {getVariantError(index, "price")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`stock-${index}`}
                      className="block text-sm font-medium text-slate-700"
                    >
                      Stock
                    </label>

                    <input
                      id={`stock-${index}`}
                      name="stock"
                      type="number"
                      min="0"
                      step="1"
                      value={variant.stock}
                      onChange={(event) =>
                        handleVariantInput(index, event)
                      }
                      className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                    />

                    {getVariantError(index, "stock") && (
                      <p className="mt-1 text-xs text-red-600">
                        {getVariantError(index, "stock")}
                      </p>
                    )}
                  </div>
                </div>

                <label className="mt-5 flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={variant.is_active}
                    onChange={(event) =>
                      updateVariant(
                        index,
                        "is_active",
                        event.target.checked,
                      )
                    }
                    className="h-4 w-4 rounded border-slate-300"
                  />

                  <span className="text-sm font-medium text-slate-700">
                    Variante disponible
                  </span>
                </label>
              </article>
            ))}
          </div>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/admin/productos"
            className="rounded-md border border-slate-300 px-5 py-2.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancelar
          </Link>

          <button
            type="submit"
            disabled={isSubmitting || isLoadingOptions}
            className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Registrando producto..."
              : "Registrar producto"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminCreateProduct;