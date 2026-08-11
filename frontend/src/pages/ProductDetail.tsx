import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Link,
  useParams,
} from "react-router-dom";

import { getPublicProductBySlug } from "@/services/productService";
import { useCart } from "@/context/CartContext";

import type {
  PublicProductDetail,
  PublicProductVariant,
} from "@/types/product";

const API_STORAGE_URL =
  "http://127.0.0.1:8000/storage";

const ProductDetail = () => {
  const { slug } = useParams<{
    slug: string;
  }>();

  const { addItem } = useCart();

  const [cartMessage, setCartMessage] =
    useState<string | null>(null);

  const [product, setProduct] =
    useState<PublicProductDetail | null>(null);

  const [
    selectedImageIndex,
    setSelectedImageIndex,
  ] = useState(0);

  const [
    selectedVariantId,
    setSelectedVariantId,
  ] = useState<number | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!slug) {
        setError(
          "El producto solicitado no es válido.",
        );

        setIsLoading(false);

        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const response =
          await getPublicProductBySlug(slug);

        setProduct(response);

        const firstAvailableVariant =
          response.variants.find(
            (variant) => variant.stock > 0,
          ) ?? response.variants[0];

        setSelectedVariantId(
          firstAvailableVariant?.id ?? null,
        );

        const primaryImageIndex =
          response.images.findIndex(
            (image) => image.is_primary,
          );

        setSelectedImageIndex(
          primaryImageIndex >= 0
            ? primaryImageIndex
            : 0,
        );
      } catch (requestError) {
        console.error(requestError);

        setError(
          "No fue posible cargar la información del producto.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadProduct();
  }, [slug]);

  const selectedVariant =
    useMemo<PublicProductVariant | null>(() => {
      if (
        !product ||
        selectedVariantId === null
      ) {
        return null;
      }

      return (
        product.variants.find(
          (variant) =>
            variant.id === selectedVariantId,
        ) ?? null
      );
    }, [product, selectedVariantId]);

  const getImageUrl = (
    path: string,
  ): string => {
    if (path.startsWith("http")) {
      return path;
    }

    const cleanPath = path.replace(
      /^\/+/,
      "",
    );

    if (cleanPath.startsWith("storage/")) {
      return `http://127.0.0.1:8000/${cleanPath}`;
    }

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  const formatPrice = (
    price: number,
  ): string => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!product || !selectedVariant) {
      return;
    }

    if (selectedVariant.stock <= 0) {
      return;
    }

    const primaryImage =
      product.images.find(
        (image) => image.is_primary,
      ) ?? product.images[0];

    addItem({
      product_id: product.id,
      product_name: product.name,
      product_slug: product.slug,

      image_path:
        primaryImage?.path ?? null,

      variant_id: selectedVariant.id,
      sku: selectedVariant.sku,
      size: selectedVariant.size,
      color: selectedVariant.color,
      price: selectedVariant.price,

      quantity: 1,
      stock: selectedVariant.stock,
    });

    setCartMessage(
      "Producto agregado al carrito.",
    );
  };

  if (isLoading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center text-slate-500 sm:px-6 sm:py-20">
        Cargando producto...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h1 className="text-2xl font-semibold text-slate-950 sm:text-3xl">
          Producto no disponible
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
          {error ??
            "No encontramos el producto solicitado."}
        </p>

        <Link
          to="/productos"
          className="mt-6 inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Volver al catálogo
        </Link>
      </main>
    );
  }

  const selectedImage =
    product.images[selectedImageIndex] ??
    null;

  return (
    <main className="min-w-0 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        {/* BREADCRUMBS */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-6 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 sm:mb-8 sm:text-sm"
        >
          <Link
            to="/"
            className="transition hover:text-slate-950"
          >
            Inicio
          </Link>

          <span aria-hidden="true">
            /
          </span>

          <Link
            to="/productos"
            className="transition hover:text-slate-950"
          >
            {product.category?.name ??
              "Productos"}
          </Link>

          <span aria-hidden="true">
            /
          </span>

          <span className="min-w-0 break-words text-slate-950">
            {product.name}
          </span>
        </nav>

        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* GALERÍA */}
          <section className="min-w-0">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100">
              {selectedImage ? (
                <img
                  src={getImageUrl(
                    selectedImage.path,
                  )}
                  alt={
                    selectedImage.alt_text ??
                    product.name
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center px-6 text-center text-sm text-slate-400">
                  Sin imagen disponible
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:grid-cols-5 sm:gap-3">
                {product.images.map(
                  (image, index) => {
                    const isSelected =
                      selectedImageIndex ===
                      index;

                    return (
                      <button
                        key={image.id}
                        type="button"
                        onClick={() =>
                          setSelectedImageIndex(
                            index,
                          )
                        }
                        aria-label={`Ver imagen ${
                          index + 1
                        } de ${product.name}`}
                        aria-pressed={
                          isSelected
                        }
                        className={`aspect-square min-w-0 overflow-hidden rounded-md border-2 bg-slate-100 transition ${
                          isSelected
                            ? "border-slate-950"
                            : "border-transparent hover:border-slate-300"
                        }`}
                      >
                        <img
                          src={getImageUrl(
                            image.path,
                          )}
                          alt={
                            image.alt_text ??
                            `${product.name} ${
                              index + 1
                            }`
                          }
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  },
                )}
              </div>
            )}
          </section>

          {/* INFORMACIÓN */}
          <section className="min-w-0 lg:py-4">
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="break-words text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 sm:text-sm sm:tracking-[0.2em]">
                  {product.brand?.name ??
                    "Sin marca"}
                </p>

                <h1 className="mt-2 break-words text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:mt-3 sm:text-4xl lg:text-5xl">
                  {product.name}
                </h1>
              </div>

              {product.is_featured && (
                <span className="w-fit shrink-0 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white">
                  Destacado
                </span>
              )}
            </div>

            {/* PRECIO */}
            <div className="mt-5 sm:mt-6">
              {selectedVariant ? (
                <p className="break-words text-2xl font-semibold text-slate-950 sm:text-3xl">
                  {formatPrice(
                    selectedVariant.price,
                  )}
                </p>
              ) : (
                <p className="text-lg text-slate-500">
                  Precio no disponible
                </p>
              )}
            </div>

            {/* DESCRIPCIÓN */}
            {product.description && (
              <div className="mt-7 border-t border-slate-200 pt-7 sm:mt-8 sm:pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-950 sm:text-sm">
                  Descripción
                </h2>

                <p className="mt-4 whitespace-pre-line break-words text-sm leading-7 text-slate-600 sm:text-base">
                  {product.description}
                </p>
              </div>
            )}

            {/* VARIANTES */}
            <div className="mt-7 border-t border-slate-200 pt-7 sm:mt-8 sm:pt-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-950 sm:text-sm">
                  Selecciona una variante
                </h2>

                <span className="text-xs text-slate-500">
                  {product.variants.length}{" "}
                  {product.variants.length ===
                  1
                    ? "opción"
                    : "opciones"}
                </span>
              </div>

              {product.variants.length ===
              0 ? (
                <p className="mt-5 text-sm text-slate-500">
                  No existen variantes
                  disponibles.
                </p>
              ) : (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {product.variants.map(
                    (variant) => {
                      const isSelected =
                        selectedVariantId ===
                        variant.id;

                      const isOutOfStock =
                        variant.stock <= 0;

                      return (
                        <button
                          key={variant.id}
                          type="button"
                          disabled={
                            isOutOfStock
                          }
                          onClick={() => {
                            setSelectedVariantId(
                              variant.id,
                            );

                            setCartMessage(
                              null,
                            );
                          }}
                          className={`min-w-0 rounded-lg border p-4 text-left transition ${
                            isSelected
                              ? "border-slate-950 bg-slate-950 text-white"
                              : "border-slate-200 bg-white text-slate-950 hover:border-slate-400"
                          } ${
                            isOutOfStock
                              ? "cursor-not-allowed opacity-40"
                              : ""
                          }`}
                        >
                          <div className="flex min-w-0 items-center justify-between gap-3">
                            <span className="min-w-0 break-words font-semibold">
                              {variant.color}
                            </span>

                            <span className="shrink-0 text-sm">
                              {variant.size}
                            </span>
                          </div>

                          <p
                            className={`mt-2 text-sm ${
                              isSelected
                                ? "text-slate-300"
                                : "text-slate-500"
                            }`}
                          >
                            {isOutOfStock
                              ? "Agotado"
                              : `${variant.stock} disponibles`}
                          </p>
                        </button>
                      );
                    },
                  )}
                </div>
              )}
            </div>

            {/* INFORMACIÓN DE VARIANTE */}
            {selectedVariant && (
              <div className="mt-6 rounded-lg bg-slate-50 p-4">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 text-sm">
                  <span className="text-slate-500">
                    SKU
                  </span>

                  <span className="min-w-0 break-all text-right font-medium text-slate-950">
                    {selectedVariant.sku}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-4 text-sm">
                  <span className="text-slate-500">
                    Disponibilidad
                  </span>

                  <span
                    className={`min-w-0 text-right font-medium ${
                      selectedVariant.stock >
                      0
                        ? "text-emerald-700"
                        : "text-red-600"
                    }`}
                  >
                    {selectedVariant.stock > 0
                      ? `${selectedVariant.stock} en stock`
                      : "Agotado"}
                  </span>
                </div>
              </div>
            )}

            {/* AGREGAR AL CARRITO */}
            <button
              type="button"
              disabled={
                !selectedVariant ||
                selectedVariant.stock <= 0
              }
              onClick={handleAddToCart}
              className="mt-7 w-full rounded-md bg-slate-950 px-4 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 sm:mt-8 sm:px-6 sm:text-sm"
            >
              {!selectedVariant
                ? "No disponible"
                : selectedVariant.stock <= 0
                  ? "Agotado"
                  : "Agregar al carrito"}
            </button>

            {/* MENSAJE DEL CARRITO */}
            {cartMessage && (
              <div
                role="status"
                className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700"
              >
                {cartMessage}

                <div className="mt-2">
                  <Link
                    to="/carrito"
                    className="font-semibold underline"
                  >
                    Ver carrito
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;