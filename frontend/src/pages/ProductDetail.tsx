import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getPublicProductBySlug } from "@/services/productService";
import { useCart } from "@/context/CartContext";
import type {
  PublicProductDetail,
  PublicProductVariant,
} from "@/types/product";

const API_STORAGE_URL = "http://127.0.0.1:8000/storage";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();

  const { addItem } = useCart();
  
  const [cartMessage, setCartMessage] =
    useState<string | null>(null);

  const [product, setProduct] =
    useState<PublicProductDetail | null>(null);

  const [selectedImageIndex, setSelectedImageIndex] =
    useState(0);

  const [selectedVariantId, setSelectedVariantId] =
    useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!slug) {
        setError("El producto solicitado no es válido.");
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
      if (!product || selectedVariantId === null) {
        return null;
      }

      return (
        product.variants.find(
          (variant) =>
            variant.id === selectedVariantId,
        ) ?? null
      );
    }, [product, selectedVariantId]);

  const getImageUrl = (path: string) => {
    const cleanPath = path.replace(/^\/+/, "");

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  const formatPrice = (price: number) => {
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

    image_path: primaryImage?.path ?? null,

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
      <div className="mx-auto max-w-7xl px-6 py-20 text-center text-slate-500">
        Cargando producto...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-2xl font-semibold text-slate-950">
          Producto no disponible
        </h1>

        <p className="mt-3 text-slate-500">
          {error ??
            "No encontramos el producto solicitado."}
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const selectedImage =
    product.images[selectedImageIndex] ?? null;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link
            to="/"
            className="transition hover:text-slate-950"
          >
            Inicio
          </Link>

          <span>/</span>

          <span>
            {product.category?.name ??
              "Productos"}
          </span>

          <span>/</span>

          <span className="text-slate-950">
            {product.name}
          </span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* GALERÍA */}
          <div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg bg-slate-100">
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
                <div className="flex h-full items-center justify-center text-slate-400">
                  Sin imagen disponible
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {product.images.map(
                  (image, index) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() =>
                        setSelectedImageIndex(index)
                      }
                      className={`aspect-square overflow-hidden rounded-md border-2 bg-slate-100 transition ${
                        selectedImageIndex === index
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
                          product.name
                        }
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ),
                )}
              </div>
            )}
          </div>

          {/* INFORMACIÓN */}
          <div className="lg:py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {product.brand?.name ??
                    "Sin marca"}
                </p>

                <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
                  {product.name}
                </h1>
              </div>

              {product.is_featured && (
                <span className="rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white">
                  Destacado
                </span>
              )}
            </div>

            <div className="mt-6">
              {selectedVariant ? (
                <p className="text-2xl font-semibold text-slate-950">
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

            {product.description && (
              <div className="mt-8 border-t border-slate-200 pt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-950">
                  Descripción
                </h2>

                <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
                  {product.description}
                </p>
              </div>
            )}

            <div className="mt-8 border-t border-slate-200 pt-8">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-950">
                  Selecciona una variante
                </h2>

                <span className="text-xs text-slate-500">
                  {product.variants.length}{" "}
                  {product.variants.length === 1
                    ? "opción"
                    : "opciones"}
                </span>
              </div>

              {product.variants.length === 0 ? (
                <p className="mt-5 text-sm text-slate-500">
                  No existen variantes disponibles.
                </p>
              ) : (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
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
                          disabled={isOutOfStock}
                          onClick={() =>
                            setSelectedVariantId(
                              variant.id,
                            )
                          }
                          className={`rounded-lg border p-4 text-left transition ${
                            isSelected
                              ? "border-slate-950 bg-slate-950 text-white"
                              : "border-slate-200 bg-white text-slate-950 hover:border-slate-400"
                          } ${
                            isOutOfStock
                              ? "cursor-not-allowed opacity-40"
                              : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-semibold">
                              {variant.color}
                            </span>

                            <span className="text-sm">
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

            {selectedVariant && (
              <div className="mt-6 rounded-lg bg-slate-50 p-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-500">
                    SKU
                  </span>

                  <span className="font-medium text-slate-950">
                    {selectedVariant.sku}
                  </span>
                </div>

                <div className="mt-3 flex justify-between gap-4 text-sm">
                  <span className="text-slate-500">
                    Disponibilidad
                  </span>

                  <span
                    className={
                      selectedVariant.stock > 0
                        ? "font-medium text-emerald-700"
                        : "font-medium text-red-600"
                    }
                  >
                    {selectedVariant.stock > 0
                      ? `${selectedVariant.stock} en stock`
                      : "Agotado"}
                  </span>
                </div>
              </div>
            )}

            <button
                type="button"
                disabled={
                    !selectedVariant ||
                    selectedVariant.stock <= 0
                }
                onClick={handleAddToCart}
                className="mt-8 w-full rounded-md bg-slate-950 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
                {!selectedVariant
                    ? "No disponible"
                    : selectedVariant.stock <= 0
                        ? "Agotado"
                        : "Agregar al carrito"}
            </button>

            {cartMessage && (
            <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;