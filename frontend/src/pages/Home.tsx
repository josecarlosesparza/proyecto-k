import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPublicProducts } from "@/services/productService";

import type {
  PaginatedPublicProductsResponse,
  PublicProduct,
} from "@/types/product";

const API_STORAGE_URL =
  import.meta.env.VITE_STORAGE_URL ??
  "http://127.0.0.1:8000/storage";

const initialPagination: PaginatedPublicProductsResponse = {
  current_page: 1,
  data: [],
  first_page_url: "",
  from: null,
  last_page: 1,
  last_page_url: "",
  next_page_url: null,
  path: "",
  per_page: 12,
  prev_page_url: null,
  to: null,
  total: 0,
};

const Home = () => {
  const [products, setProducts] = useState<PublicProduct[]>([]);

  const [pagination, setPagination] =
    useState<PaginatedPublicProductsResponse>(
      initialPagination,
    );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async (page = 1) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await getPublicProducts({
        page,
      });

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

  const getImageUrl = (
    product: PublicProduct,
  ): string | null => {
    if (!product.primary_image) {
      return null;
    }

    if (product.primary_image.startsWith("http")) {
      return product.primary_image;
    }

    const cleanPath = product.primary_image
      .replace(/^\/+/, "")
      .replace(/^storage\//, "");

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  const formatPrice = (price: number | null) => {
    if (price === null) {
      return "Precio no disponible";
    }

    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price);
  };

  const getPrice = (product: PublicProduct) => {
    if (
      product.minimum_price === null ||
      product.maximum_price === null
    ) {
      return "Precio no disponible";
    }

    if (
      product.minimum_price ===
      product.maximum_price
    ) {
      return formatPrice(product.minimum_price);
    }

    return `Desde ${formatPrice(
      product.minimum_price,
    )}`;
  };

  return (
    <div>
      <section className="overflow-hidden bg-slate-950 px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-300 sm:text-sm sm:tracking-[0.3em]">
            Luxury Store
          </p>

          <h1 className="mt-5 max-w-4xl break-words text-4xl font-bold leading-tight tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl">
            Moda contemporánea y diseño exclusivo.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
            Descubre una selección de productos de diseñador,
            marcas reconocidas y piezas para cada estilo.
          </p>

          <a
            href="#catalogo"
            className="mt-7 inline-flex rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 sm:mt-8 sm:px-6"
          >
            Explorar colección
          </a>
        </div>
      </section>

      <section
        id="catalogo"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Catálogo
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Productos disponibles
            </h2>

            <p className="mt-3 text-slate-600">
              Explora los artículos activos de nuestra
              colección.
            </p>
          </div>

          {!isLoading && !error && (
            <p className="text-sm text-slate-500">
              {pagination.total}{" "}
              {pagination.total === 1
                ? "producto"
                : "productos"}
            </p>
          )}
        </div>

        {isLoading && (
          <div className="py-20 text-center text-slate-500">
            Cargando productos...
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-10 rounded-lg border border-red-200 bg-red-50 p-8 text-center">
            <p className="text-sm font-medium text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                void loadProducts(
                  pagination.current_page,
                )
              }
              className="mt-5 rounded-md bg-slate-950 px-4 py-2.5 text-sm font-medium text-white"
            >
              Intentar nuevamente
            </button>
          </div>
        )}

        {!isLoading &&
          !error &&
          products.length === 0 && (
            <div className="py-20 text-center">
              <h3 className="text-xl font-semibold text-slate-950">
                No hay productos disponibles
              </h3>

              <p className="mt-2 text-slate-500">
                Los productos activos aparecerán aquí.
              </p>
            </div>
          )}

        {!isLoading &&
          !error &&
          products.length > 0 && (
            <>
              <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => {
                  const imageUrl =
                    getImageUrl(product);

                  return (
                    <article
                      key={product.id}
                      className="group"
                    >
                      <Link
                        to={`/productos/${product.slug}`}
                        className="block"
                      >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-slate-100">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={product.name}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center px-6 text-center text-sm text-slate-400">
                              Sin imagen disponible
                            </div>
                          )}

                          {product.is_featured && (
                            <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-950 shadow-sm">
                              Destacado
                            </span>
                          )}

                          {product.total_stock === 0 && (
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50">
                              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950">
                                Agotado
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="mt-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            {product.brand?.name ??
                              "Sin marca"}
                          </p>

                          <h3 className="mt-2 text-base font-semibold text-slate-950 transition group-hover:text-slate-600">
                            {product.name}
                          </h3>

                          <div className="mt-2 flex items-center justify-between gap-4">
                            <p className="text-sm font-medium text-slate-950">
                              {getPrice(product)}
                            </p>

                            <p className="text-xs text-slate-500">
                              {product.category?.name ??
                                "Sin categoría"}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>

              {pagination.last_page > 1 && (
                <div className="mt-14 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={
                      pagination.current_page === 1 ||
                      isLoading
                    }
                    onClick={() =>
                      void loadProducts(
                        pagination.current_page - 1,
                      )
                    }
                    className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Anterior
                  </button>

                  <span className="px-3 text-sm text-slate-600">
                    Página {pagination.current_page} de{" "}
                    {pagination.last_page}
                  </span>

                  <button
                    type="button"
                    disabled={
                      pagination.current_page ===
                        pagination.last_page ||
                      isLoading
                    }
                    onClick={() =>
                      void loadProducts(
                        pagination.current_page + 1,
                      )
                    }
                    className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Siguiente
                  </button>
                </div>
              )}
            </>
          )}
      </section>
    </div>
  );
};

export default Home;