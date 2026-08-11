import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  deleteAdminProduct,
  getAdminProducts,
} from "@/services/productService";

import type {
  AdminProduct,
  PaginatedProductsResponse,
} from "@/types/product";

const API_STORAGE_URL =
  import.meta.env.VITE_STORAGE_URL ??
  "http://127.0.0.1:8000/storage";

const initialPagination: PaginatedProductsResponse = {
  current_page: 1,
  data: [],
  first_page_url: "",
  from: null,
  last_page: 1,
  last_page_url: "",
  next_page_url: null,
  path: "",
  per_page: 10,
  prev_page_url: null,
  to: null,
  total: 0,
};

const AdminProducts = () => {
  const [products, setProducts] =
    useState<AdminProduct[]>([]);

  const [pagination, setPagination] =
    useState<PaginatedProductsResponse>(
      initialPagination,
    );

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [
    deletingProductId,
    setDeletingProductId,
  ] = useState<number | null>(null);

  const [
    successMessage,
    setSuccessMessage,
  ] = useState<string | null>(null);

  const loadProducts = async (
    page = 1,
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const response =
        await getAdminProducts(page);

      setProducts(response.data);
      setPagination(response);
    } catch (requestError) {
      console.error(requestError);

      setError(
        "No fue posible cargar los productos. Verifica que Laravel esté funcionando.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const formatPrice = (
    price: number | null,
  ) => {
    if (price === null) {
      return "Sin precio";
    }

    return new Intl.NumberFormat(
      "es-MX",
      {
        style: "currency",
        currency: "MXN",
      },
    ).format(price);
  };

  const getPriceRange = (
    product: AdminProduct,
  ) => {
    if (
      product.minimum_price === null ||
      product.maximum_price === null
    ) {
      return "Sin variantes";
    }

    if (
      product.minimum_price ===
      product.maximum_price
    ) {
      return formatPrice(
        product.minimum_price,
      );
    }

    return `${formatPrice(
      product.minimum_price,
    )} – ${formatPrice(
      product.maximum_price,
    )}`;
  };

  const getStockStatus = (
    stock: number,
  ) => {
    if (stock === 0) {
      return (
        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
          Agotado
        </span>
      );
    }

    if (stock <= 5) {
      return (
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
          Stock bajo
        </span>
      );
    }

    return (
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
        Disponible
      </span>
    );
  };

  const getImageUrl = (
    path: string,
  ): string => {
    if (path.startsWith("http")) {
      return path;
    }

    const cleanPath = path
      .replace(/^\/+/, "")
      .replace(/^storage\//, "");

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  const handleDeleteProduct = async (
    product: AdminProduct,
  ) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar "${product.name}"?\n\n` +
        "También se eliminarán sus variantes, imágenes y existencias.",
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingProductId(product.id);
      setError(null);
      setSuccessMessage(null);

      const message =
        await deleteAdminProduct(
          product.id,
        );

      setSuccessMessage(message);

      const shouldGoToPreviousPage =
        products.length === 1 &&
        pagination.current_page > 1;

      const pageToLoad =
        shouldGoToPreviousPage
          ? pagination.current_page - 1
          : pagination.current_page;

      await loadProducts(pageToLoad);
    } catch (requestError) {
      console.error(requestError);

      setError(
        "No fue posible eliminar el producto. Intenta nuevamente.",
      );
    } finally {
      setDeletingProductId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950">
            Productos
          </h2>

          <p className="mt-2 text-slate-600">
            Consulta y administra los productos
            del catálogo.
          </p>
        </div>

        <Link
          to="/admin/productos/nuevo"
          className="rounded-md bg-slate-950 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Registrar producto
        </Link>
      </div>

      {successMessage && (
        <div className="mt-6 flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() =>
              setSuccessMessage(null)
            }
            className="font-semibold text-emerald-800 hover:text-emerald-950"
            aria-label="Cerrar mensaje"
          >
            ×
          </button>
        </div>
      )}

      {error && !isLoading && (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="mt-8 overflow-hidden rounded-lg bg-white shadow-sm">
        {isLoading && (
          <div className="p-10 text-center text-slate-500">
            Cargando productos...
          </div>
        )}

        {!isLoading && error && (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                void loadProducts(
                  pagination.current_page,
                )
              }
              className="mt-4 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Intentar nuevamente
            </button>
          </div>
        )}

        {!isLoading &&
          !error &&
          products.length === 0 && (
            <div className="p-12 text-center">
              <h3 className="text-lg font-semibold text-slate-950">
                Todavía no hay productos
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Registra el primer producto para
                comenzar a construir el catálogo.
              </p>

              <Link
                to="/admin/productos/nuevo"
                className="mt-6 inline-block rounded-md bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Registrar producto
              </Link>
            </div>
          )}

        {!isLoading &&
          !error &&
          products.length > 0 && (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Producto
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Marca
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Categoría
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Precio
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Stock
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Estado
                      </th>

                      <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Acciones
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200 bg-white">
                    {products.map(
                      (product) => (
                        <tr
                          key={product.id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center gap-4">
                              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-md bg-slate-100">
                                {product.primary_image ? (
                                  <img
                                    src={getImageUrl(
                                      product.primary_image,
                                    )}
                                    alt={
                                      product.name
                                    }
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <span className="text-xs text-slate-400">
                                    Sin imagen
                                  </span>
                                )}
                              </div>

                              <div>
                                <p className="font-medium text-slate-950">
                                  {
                                    product.name
                                  }
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                  {
                                    product.variants_count
                                  }{" "}
                                  {product.variants_count ===
                                  1
                                    ? "variante"
                                    : "variantes"}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                            {product.brand
                              ?.name ??
                              "Sin marca"}
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                            {product.category
                              ?.name ??
                              "Sin categoría"}
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-950">
                            {getPriceRange(
                              product,
                            )}
                          </td>

                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-slate-950">
                                {
                                  product.total_stock
                                }
                              </span>

                              {getStockStatus(
                                product.total_stock,
                              )}
                            </div>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4">
                            {product.is_active ? (
                              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                Activo
                              </span>
                            ) : (
                              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                Inactivo
                              </span>
                            )}
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-right">
                            <div className="flex justify-end gap-3">
                              <Link
                                to={`/admin/productos/${product.id}/editar`}
                                className="text-sm font-medium text-slate-700 transition hover:text-slate-950"
                              >
                                Editar
                              </Link>

                              <Link
                                to={`/admin/inventario?producto=${product.id}`}
                                className="text-sm font-medium text-slate-700 transition hover:text-slate-950"
                              >
                                Inventario
                              </Link>

                              <button
                                type="button"
                                disabled={
                                  deletingProductId ===
                                  product.id
                                }
                                onClick={() =>
                                  void handleDeleteProduct(
                                    product,
                                  )
                                }
                                className="text-sm font-medium text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {deletingProductId ===
                                product.id
                                  ? "Eliminando..."
                                  : "Eliminar"}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">
                  Mostrando{" "}
                  {pagination.from ?? 0} a{" "}
                  {pagination.to ?? 0} de{" "}
                  {pagination.total} productos
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={
                      pagination.current_page ===
                      1
                    }
                    onClick={() =>
                      void loadProducts(
                        pagination.current_page -
                          1,
                      )
                    }
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Anterior
                  </button>

                  <span className="px-3 text-sm text-slate-600">
                    Página{" "}
                    {
                      pagination.current_page
                    }{" "}
                    de{" "}
                    {
                      pagination.last_page
                    }
                  </span>

                  <button
                    type="button"
                    disabled={
                      pagination.current_page ===
                      pagination.last_page
                    }
                    onClick={() =>
                      void loadProducts(
                        pagination.current_page +
                          1,
                      )
                    }
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            </>
          )}
      </section>
    </div>
  );
};

export default AdminProducts;