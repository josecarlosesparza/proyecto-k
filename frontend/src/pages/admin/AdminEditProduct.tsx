import axios from "axios";
import {
  type FormEvent,
  useEffect,
  useState,
} from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import ProductVariantsManager from "@/components/products/ProductVariantsManager";
import ProductImagesManager
from "@/components/products/ProductImagesManager";

import {
  getAdminBrands,
  getAdminCategories,
  getAdminProduct,
  updateAdminProduct,
} from "@/services/productService";

import type {
  AdminProduct,
  CatalogOption,
} from "@/types/product";

interface ValidationResponse {
  message: string;
  errors?: Record<string, string[]>;
}

const AdminEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] =
    useState<AdminProduct | null>(null);

  const [brands, setBrands] =
    useState<CatalogOption[]>([]);

  const [categories, setCategories] =
    useState<CatalogOption[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [brandId, setBrandId] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [generalError, setGeneralError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const [validationErrors, setValidationErrors] =
    useState<Record<string, string[]>>({});

  useEffect(() => {
    const loadData = async () => {
      if (!id || Number.isNaN(Number(id))) {
        setGeneralError(
          "El identificador del producto no es válido.",
        );

        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setGeneralError(null);

        const [
          productResponse,
          brandsResponse,
          categoriesResponse,
        ] = await Promise.all([
          getAdminProduct(Number(id)),
          getAdminBrands(),
          getAdminCategories(),
        ]);

        setProduct(productResponse);
        setBrands(brandsResponse);
        setCategories(categoriesResponse);

        setName(productResponse.name);
        setDescription(
          productResponse.description ?? "",
        );

        setBrandId(
          String(
            productResponse.brand?.id ??
              productResponse.brand_id,
          ),
        );

        setCategoryId(
          String(
            productResponse.category?.id ??
              productResponse.category_id,
          ),
        );

        setIsActive(productResponse.is_active);
        setIsFeatured(productResponse.is_featured);
      } catch (error) {
        console.error(error);

        setGeneralError(
          "No fue posible cargar la información del producto.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadData();
  }, [id]);

  const getError = (field: string) => {
    return validationErrors[field]?.[0];
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!id) {
      return;
    }

    try {
      setIsSubmitting(true);
      setGeneralError(null);
      setSuccessMessage(null);
      setValidationErrors({});

      const updatedProduct = await updateAdminProduct(
        Number(id),
        {
          name: name.trim(),
          description: description.trim() || null,
          brand_id: Number(brandId),
          category_id: Number(categoryId),
          is_active: isActive,
          is_featured: isFeatured,
        },
      );

      setProduct(updatedProduct);

      setSuccessMessage(
        "Producto actualizado correctamente.",
      );
    } catch (error) {
      console.error(error);

      if (
        axios.isAxiosError<ValidationResponse>(error) &&
        error.response
      ) {
        if (error.response.status === 422) {
          setValidationErrors(
            error.response.data.errors ?? {},
          );

          setGeneralError(
            "Revisa los campos marcados antes de continuar.",
          );

          return;
        }

        if (error.response.status === 404) {
          setGeneralError("El producto no existe.");
          return;
        }

        setGeneralError(
          error.response.data.message ??
            "No fue posible actualizar el producto.",
        );

        return;
      }

      setGeneralError(
        "Ocurrió un error inesperado al actualizar el producto.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-lg bg-white p-10 text-center shadow-sm">
        <p className="text-slate-500">
          Cargando producto...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
        <p className="text-red-700">
          {generalError ?? "Producto no encontrado."}
        </p>

        <Link
          to="/admin/productos"
          className="mt-5 inline-block rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white"
        >
          Volver a productos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Catálogo
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
            Editar producto
          </h1>

          <p className="mt-2 text-slate-600">
            Modifica la información general y administra las
            variantes del producto.
          </p>
        </div>

        <Link
          to="/admin/productos"
          className="rounded-md border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Volver a productos
        </Link>
      </div>

      {successMessage && (
        <div className="mt-6 flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="font-semibold text-emerald-800 hover:text-emerald-950"
            aria-label="Cerrar mensaje"
          >
            ×
          </button>
        </div>
      )}

      {generalError && (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {generalError}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-8"
      >
        <section className="rounded-lg bg-white p-6 shadow-sm">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-xl font-semibold text-slate-950">
              Información general
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Los cambios se reflejarán en el catálogo.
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
                onChange={(event) =>
                  setName(event.target.value)
                }
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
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
                onChange={(event) =>
                  setBrandId(event.target.value)
                }
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
              >
                <option value="">
                  Selecciona una marca
                </option>

                {brands.map((brand) => (
                  <option
                    key={brand.id}
                    value={brand.id}
                  >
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
                onChange={(event) =>
                  setCategoryId(event.target.value)
                }
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
              >
                <option value="">
                  Selecciona una categoría
                </option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                  >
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
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                rows={6}
                className="mt-2 w-full resize-y rounded-md border border-slate-300 px-3 py-2.5 outline-none transition focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
              />

              {getError("description") && (
                <p className="mt-1 text-sm text-red-600">
                  {getError("description")}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(event) =>
                  setIsActive(event.target.checked)
                }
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
          <h2 className="text-xl font-semibold text-slate-950">
            Resumen del producto
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-md bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Variantes registradas
              </p>

              <p className="mt-1 text-2xl font-semibold text-slate-950">
                {product.variants?.length ?? 0}
              </p>
            </div>

            <div className="rounded-md bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Imágenes registradas
              </p>

              <p className="mt-1 text-2xl font-semibold text-slate-950">
                {product.images?.length ?? 0}
              </p>
            </div>

            <div className="rounded-md bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Identificador
              </p>

              <p className="mt-1 text-2xl font-semibold text-slate-950">
                #{product.id}
              </p>
            </div>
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
            disabled={isSubmitting}
            className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Guardando cambios..."
              : "Guardar cambios"}
          </button>
        </div>
      </form>

      <div className="mt-8">
        <ProductVariantsManager productId={product.id} />
        <div className="mt-8">
          
          <ProductImagesManager
              productId={product.id}
          />

        </div>
      </div>
    </div>
  );
};

export default AdminEditProduct;