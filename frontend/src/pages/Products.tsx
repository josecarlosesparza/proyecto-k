import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  getPublicProductFilters,
  getPublicProducts,
} from "@/services/productService";

import type {
  PaginatedPublicProductsResponse,
  PublicProduct,
  PublicProductFiltersResponse,
  PublicProductQuery,
} from "@/types/product";

const API_STORAGE_URL =
  import.meta.env.VITE_STORAGE_URL ??
  "http://127.0.0.1:8000/storage";

interface FilterForm {
  search: string;
  brand_id: string;
  category_id: string;
  size: string;
  color: string;
  min_price: string;
  max_price: string;
  sort:
    | "newest"
    | "name_asc"
    | "name_desc"
    | "price_asc"
    | "price_desc";
}

const initialFilters: FilterForm = {
  search: "",
  brand_id: "",
  category_id: "",
  size: "",
  color: "",
  min_price: "",
  max_price: "",
  sort: "newest",
};

const Products = () => {
  const [products, setProducts] =
    useState<PublicProduct[]>([]);

  const [filterOptions, setFilterOptions] =
    useState<PublicProductFiltersResponse>({
      brands: [],
      categories: [],
      sizes: [],
      colors: [],
    });

  const [filters, setFilters] =
    useState<FilterForm>(initialFilters);

  const [appliedFilters, setAppliedFilters] =
    useState<FilterForm>(initialFilters);

  const [pagination, setPagination] =
    useState<PaginatedPublicProductsResponse | null>(
      null,
    );

  const [isLoading, setIsLoading] =
    useState(true);

  const [isLoadingFilters, setIsLoadingFilters] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const buildQuery = (
    values: FilterForm,
    page = 1,
  ): PublicProductQuery => {
    return {
      page,

      search:
        values.search.trim() ||
        undefined,

      brand_id:
        values.brand_id
          ? Number(values.brand_id)
          : undefined,

      category_id:
        values.category_id
          ? Number(values.category_id)
          : undefined,

      size:
        values.size || undefined,

      color:
        values.color || undefined,

      min_price:
        values.min_price
          ? Number(values.min_price)
          : undefined,

      max_price:
        values.max_price
          ? Number(values.max_price)
          : undefined,

      sort: values.sort,
    };
  };

  const loadProducts = async (
    values: FilterForm,
    page = 1,
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const response =
        await getPublicProducts(
          buildQuery(values, page),
        );

      setProducts(response.data);
      setPagination(response);
    } catch (requestError) {
      console.error(requestError);

      setError(
        "No fue posible cargar los productos.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setIsLoadingFilters(true);

        const options =
          await getPublicProductFilters();

        setFilterOptions(options);
      } catch (requestError) {
        console.error(
          "No fue posible cargar los filtros:",
          requestError,
        );
      } finally {
        setIsLoadingFilters(false);
      }
    };

    void loadInitialData();
    void loadProducts(initialFilters);
  }, []);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >,
  ) => {
    const {
      name,
      value,
    } = event.target;

    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setAppliedFilters(filters);

    void loadProducts(
      filters,
      1,
    );
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);

    void loadProducts(
      initialFilters,
      1,
    );
  };

  const changePage = (
    page: number,
  ) => {
    void loadProducts(
      appliedFilters,
      page,
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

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

  const formatPrice = (
    price: number | null,
  ) => {
    if (price === null) {
      return "Precio no disponible";
    }

    return new Intl.NumberFormat(
      "es-MX",
      {
        style: "currency",
        currency: "MXN",
      },
    ).format(price);
  };

  const getProductPrice = (
    product: PublicProduct,
  ) => {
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
      return formatPrice(
        product.minimum_price,
      );
    }

    return `${formatPrice(
      product.minimum_price,
    )} - ${formatPrice(
      product.maximum_price,
    )}`;
  };

  const activeFilterCount = [
    appliedFilters.search,
    appliedFilters.brand_id,
    appliedFilters.category_id,
    appliedFilters.size,
    appliedFilters.color,
    appliedFilters.min_price,
    appliedFilters.max_price,
  ].filter(Boolean).length;

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Catálogo
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Todos los productos
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600">
          Explora nuestra selección de prendas,
          calzado y accesorios de alta costura.
        </p>
      </div>

      {/* FILTROS */}
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              Buscar y filtrar
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Encuentra productos por marca,
              categoría, talla, color o precio.
            </p>
          </div>

          {activeFilterCount > 0 && (
            <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
              {activeFilterCount}{" "}
              {activeFilterCount === 1
                ? "filtro activo"
                : "filtros activos"}
            </span>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* BUSCADOR */}
            <div className="sm:col-span-2">
              <label
                htmlFor="search"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Buscar producto
              </label>

              <input
                id="search"
                name="search"
                type="search"
                value={filters.search}
                onChange={handleChange}
                placeholder="Nombre, marca o categoría..."
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              />
            </div>

            {/* MARCA */}
            <div>
              <label
                htmlFor="brand_id"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Marca
              </label>

              <select
                id="brand_id"
                name="brand_id"
                value={filters.brand_id}
                onChange={handleChange}
                disabled={isLoadingFilters}
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              >
                <option value="">
                  Todas las marcas
                </option>

                {filterOptions.brands.map(
                  (brand) => (
                    <option
                      key={brand.id}
                      value={brand.id}
                    >
                      {brand.name}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* CATEGORÍA */}
            <div>
              <label
                htmlFor="category_id"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Categoría
              </label>

              <select
                id="category_id"
                name="category_id"
                value={filters.category_id}
                onChange={handleChange}
                disabled={isLoadingFilters}
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              >
                <option value="">
                  Todas las categorías
                </option>

                {filterOptions.categories.map(
                  (category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* TALLA */}
            <div>
              <label
                htmlFor="size"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Talla
              </label>

              <select
                id="size"
                name="size"
                value={filters.size}
                onChange={handleChange}
                disabled={isLoadingFilters}
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              >
                <option value="">
                  Todas las tallas
                </option>

                {filterOptions.sizes.map(
                  (size) => (
                    <option
                      key={size}
                      value={size}
                    >
                      {size}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* COLOR */}
            <div>
              <label
                htmlFor="color"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Color
              </label>

              <select
                id="color"
                name="color"
                value={filters.color}
                onChange={handleChange}
                disabled={isLoadingFilters}
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              >
                <option value="">
                  Todos los colores
                </option>

                {filterOptions.colors.map(
                  (color) => (
                    <option
                      key={color}
                      value={color}
                    >
                      {color}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* PRECIO MÍNIMO */}
            <div>
              <label
                htmlFor="min_price"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Precio mínimo
              </label>

              <input
                id="min_price"
                name="min_price"
                type="number"
                min="0"
                step="0.01"
                value={filters.min_price}
                onChange={handleChange}
                placeholder="$0"
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              />
            </div>

            {/* PRECIO MÁXIMO */}
            <div>
              <label
                htmlFor="max_price"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Precio máximo
              </label>

              <input
                id="max_price"
                name="max_price"
                type="number"
                min="0"
                step="0.01"
                value={filters.max_price}
                onChange={handleChange}
                placeholder="Sin límite"
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              />
            </div>

            {/* ORDEN */}
            <div>
              <label
                htmlFor="sort"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Ordenar
              </label>

              <select
                id="sort"
                name="sort"
                value={filters.sort}
                onChange={handleChange}
                className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-950"
              >
                <option value="newest">
                  Más recientes
                </option>

                <option value="name_asc">
                  Nombre A-Z
                </option>

                <option value="name_desc">
                  Nombre Z-A
                </option>

                <option value="price_asc">
                  Menor precio
                </option>

                <option value="price_desc">
                  Mayor precio
                </option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={handleClearFilters}
              className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-950"
            >
              Limpiar filtros
            </button>

            <button
              type="submit"
              className="rounded-md bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Aplicar filtros
            </button>
          </div>
        </form>
      </section>

      {/* RESULTADOS */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">
              Productos
            </h2>

            {!isLoading &&
              pagination && (
                <p className="mt-2 text-sm text-slate-500">
                  {pagination.total}{" "}
                  {pagination.total === 1
                    ? "producto encontrado"
                    : "productos encontrados"}
                </p>
              )}
          </div>

          {pagination &&
            pagination.last_page > 1 && (
              <p className="text-sm text-slate-500">
                Página{" "}
                {pagination.current_page} de{" "}
                {pagination.last_page}
              </p>
            )}
        </div>

        {isLoading && (
          <div className="py-20 text-center text-slate-500">
            Cargando productos...
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-8 rounded-lg border border-red-200 bg-red-50 p-8 text-center">
            <p className="text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                void loadProducts(
                  appliedFilters,
                  1,
                )
              }
              className="mt-5 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Intentar nuevamente
            </button>
          </div>
        )}

        {!isLoading &&
          !error &&
          products.length === 0 && (
            <div className="mt-8 rounded-lg border border-slate-200 bg-white px-6 py-16 text-center">
              <h3 className="text-xl font-semibold text-slate-950">
                No encontramos productos
              </h3>

              <p className="mt-3 text-slate-500">
                Intenta cambiar o eliminar
                algunos filtros.
              </p>

              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Ver todos los productos
              </button>
            </div>
          )}

        {!isLoading &&
          !error &&
          products.length > 0 && (
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
                          <div className="flex h-full items-center justify-center px-5 text-center text-sm text-slate-400">
                            Sin imagen disponible
                          </div>
                        )}

                        {product.is_featured && (
                          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-950 shadow-sm">
                            Destacado
                          </span>
                        )}

                        {product.total_stock <= 0 && (
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45">
                            <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950">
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

                        <h3 className="mt-2 font-semibold text-slate-950 transition group-hover:text-slate-600">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {product.category?.name ??
                            "Sin categoría"}
                        </p>

                        <p className="mt-3 font-semibold text-slate-950">
                          {getProductPrice(
                            product,
                          )}
                        </p>

                        {product.total_stock > 0 && (
                          <p className="mt-1 text-xs text-emerald-700">
                            Disponible
                          </p>
                        )}
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}

        {/* PAGINACIÓN */}
        {!isLoading &&
          !error &&
          pagination &&
          pagination.last_page > 1 && (
            <div className="mt-14 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={
                  pagination.current_page <= 1
                }
                onClick={() =>
                  changePage(
                    pagination.current_page -
                      1,
                  )
                }
                className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Anterior
              </button>

              <span className="text-sm text-slate-500">
                {pagination.current_page} /{" "}
                {pagination.last_page}
              </span>

              <button
                type="button"
                disabled={
                  pagination.current_page >=
                  pagination.last_page
                }
                onClick={() =>
                  changePage(
                    pagination.current_page +
                      1,
                  )
                }
                className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Siguiente
              </button>
            </div>
          )}
      </section>
    </main>
  );
};

export default Products;