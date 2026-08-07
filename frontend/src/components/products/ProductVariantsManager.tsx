import axios from "axios";
import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useState,
} from "react";

import {
  createProductVariant,
  deleteProductVariant,
  getProductVariants,
  updateProductVariant,
} from "@/services/productService";

import type {
  ProductVariant,
  ProductVariantPayload,
} from "@/types/product";

interface ProductVariantsManagerProps {
  productId: number;
}

interface VariantFormState {
  sku: string;
  size: string;
  color: string;
  price: string;
  stock: string;
  is_active: boolean;
}

interface LaravelValidationResponse {
  message: string;
  errors?: Record<string, string[]>;
}

const initialForm: VariantFormState = {
  sku: "",
  size: "",
  color: "",
  price: "",
  stock: "0",
  is_active: true,
};

const ProductVariantsManager = ({
  productId,
}: ProductVariantsManagerProps) => {
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [form, setForm] =
    useState<VariantFormState>(initialForm);

  const [editingVariantId, setEditingVariantId] =
    useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingVariantId, setDeletingVariantId] =
    useState<number | null>(null);

  const [generalError, setGeneralError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const [validationErrors, setValidationErrors] =
    useState<Record<string, string[]>>({});

  const loadVariants = async () => {
    try {
      setIsLoading(true);
      setGeneralError(null);

      const response = await getProductVariants(productId);

      setVariants(response);
    } catch (error) {
      console.error(error);

      setGeneralError(
        "No fue posible cargar las variantes.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadVariants();
  }, [productId]);

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value, type, checked } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === "checkbox" ? checked : value,
    }));

    setValidationErrors((currentErrors) => ({
      ...currentErrors,
      [name]: [],
    }));

    setGeneralError(null);
    setSuccessMessage(null);
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingVariantId(null);
    setValidationErrors({});
  };

  const handleEdit = (variant: ProductVariant) => {
    setEditingVariantId(variant.id);

    setForm({
      sku: variant.sku,
      size: variant.size,
      color: variant.color,
      price: String(variant.price),
      stock: String(variant.stock),
      is_active: variant.is_active,
    });

    setGeneralError(null);
    setSuccessMessage(null);
    setValidationErrors({});
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const payload: ProductVariantPayload = {
      sku: form.sku.trim(),
      size: form.size.trim(),
      color: form.color.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      is_active: form.is_active,
    };

    try {
      setIsSubmitting(true);
      setGeneralError(null);
      setSuccessMessage(null);
      setValidationErrors({});

      if (editingVariantId !== null) {
        const response = await updateProductVariant(
          editingVariantId,
          payload,
        );

        setSuccessMessage(response.message);
      } else {
        const response = await createProductVariant(
          productId,
          payload,
        );

        setSuccessMessage(response.message);
      }

      resetForm();
      await loadVariants();
    } catch (error) {
      console.error(error);

      if (
        axios.isAxiosError<LaravelValidationResponse>(error) &&
        error.response
      ) {
        if (error.response.status === 422) {
          setValidationErrors(
            error.response.data.errors ?? {},
          );

          setGeneralError(
            "Revisa los campos marcados.",
          );

          return;
        }

        setGeneralError(
          error.response.data.message ??
            "No fue posible guardar la variante.",
        );

        return;
      }

      setGeneralError(
        "Ocurrió un error inesperado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (variant: ProductVariant) => {
    const confirmed = window.confirm(
      `¿Deseas eliminar la variante "${variant.sku}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingVariantId(variant.id);
      setGeneralError(null);
      setSuccessMessage(null);

      const message = await deleteProductVariant(variant.id);

      setSuccessMessage(message);

      if (editingVariantId === variant.id) {
        resetForm();
      }

      await loadVariants();
    } catch (error) {
      console.error(error);

      setGeneralError(
        "No fue posible eliminar la variante.",
      );
    } finally {
      setDeletingVariantId(null);
    }
  };

  const getError = (field: string) => {
    return validationErrors[field]?.[0];
  };

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-semibold text-slate-950">
          Variantes
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Administra tallas, colores, precios y existencias.
        </p>
      </div>

      {successMessage && (
        <div className="mt-5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      {generalError && (
        <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {generalError}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-lg border border-slate-200 p-5"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-950">
            {editingVariantId !== null
              ? "Editar variante"
              : "Agregar variante"}
          </h3>

          {editingVariantId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="text-sm font-medium text-slate-500 hover:text-slate-950"
            >
              Cancelar edición
            </button>
          )}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          <div>
            <label
              htmlFor="variant-sku"
              className="block text-sm font-medium text-slate-700"
            >
              SKU
            </label>

            <input
              id="variant-sku"
              name="sku"
              type="text"
              value={form.sku}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
            />

            {getError("sku") && (
              <p className="mt-1 text-xs text-red-600">
                {getError("sku")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="variant-size"
              className="block text-sm font-medium text-slate-700"
            >
              Talla
            </label>

            <input
              id="variant-size"
              name="size"
              type="text"
              value={form.size}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
            />

            {getError("size") && (
              <p className="mt-1 text-xs text-red-600">
                {getError("size")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="variant-color"
              className="block text-sm font-medium text-slate-700"
            >
              Color
            </label>

            <input
              id="variant-color"
              name="color"
              type="text"
              value={form.color}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
            />

            {getError("color") && (
              <p className="mt-1 text-xs text-red-600">
                {getError("color")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="variant-price"
              className="block text-sm font-medium text-slate-700"
            >
              Precio
            </label>

            <input
              id="variant-price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
            />

            {getError("price") && (
              <p className="mt-1 text-xs text-red-600">
                {getError("price")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="variant-stock"
              className="block text-sm font-medium text-slate-700"
            >
              Stock
            </label>

            <input
              id="variant-stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
            />

            {getError("stock") && (
              <p className="mt-1 text-xs text-red-600">
                {getError("stock")}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-3">
            <input
              name="is_active"
              type="checkbox"
              checked={form.is_active}
              onChange={handleInputChange}
              className="h-4 w-4 rounded border-slate-300"
            />

            <span className="text-sm font-medium text-slate-700">
              Variante disponible
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Guardando..."
              : editingVariantId !== null
                ? "Actualizar variante"
                : "Agregar variante"}
          </button>
        </div>
      </form>

      <div className="mt-8 overflow-x-auto">
        {isLoading ? (
          <p className="py-8 text-center text-slate-500">
            Cargando variantes...
          </p>
        ) : variants.length === 0 ? (
          <p className="py-8 text-center text-slate-500">
            Este producto no tiene variantes.
          </p>
        ) : (
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  SKU
                </th>

                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Talla
                </th>

                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Color
                </th>

                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Precio
                </th>

                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Stock
                </th>

                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Estado
                </th>

                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                  Acciones
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {variants.map((variant) => (
                <tr key={variant.id}>
                  <td className="px-4 py-4 text-sm font-medium text-slate-950">
                    {variant.sku}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {variant.size}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {variant.color}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {new Intl.NumberFormat("es-MX", {
                      style: "currency",
                      currency: "MXN",
                    }).format(Number(variant.price))}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {variant.stock}
                  </td>

                  <td className="px-4 py-4">
                    {variant.is_active ? (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        Disponible
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        Inactiva
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => handleEdit(variant)}
                        className="text-sm font-medium text-slate-700 hover:text-slate-950"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        disabled={
                          deletingVariantId === variant.id
                        }
                        onClick={() =>
                          void handleDelete(variant)
                        }
                        className="text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
                      >
                        {deletingVariantId === variant.id
                          ? "Eliminando..."
                          : "Eliminar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default ProductVariantsManager;