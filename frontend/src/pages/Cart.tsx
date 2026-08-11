import { Link } from "react-router-dom";

import { useCart } from "@/context/CartContext";

const API_STORAGE_URL =
  "http://127.0.0.1:8000/storage";

const Cart = () => {
  const {
    items,
    totalItems,
    totalPrice,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price);
  };

  const getImageUrl = (
    path: string | null,
  ): string | null => {
    if (!path) {
      return null;
    }

    if (path.startsWith("http")) {
      return path;
    }

    const cleanPath = path.replace(/^\/+/, "");

    if (cleanPath.startsWith("storage/")) {
      return `http://127.0.0.1:8000/${cleanPath}`;
    }

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Tu carrito está vacío
          </h1>

          <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base">
            Explora nuestro catálogo y agrega los
            productos que quieras comprar.
          </p>

          <Link
            to="/productos"
            className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Explorar productos
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 sm:text-sm">
            Luxury Store
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Mi carrito
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {totalItems}{" "}
            {totalItems === 1
              ? "artículo"
              : "artículos"}
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="w-fit text-sm font-medium text-red-600 transition hover:text-red-700"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="mt-8 grid min-w-0 gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
        {/* PRODUCTOS */}
        <section className="min-w-0">
          <div className="divide-y divide-slate-200">
            {items.map((item) => {
              const imageUrl =
                getImageUrl(item.image_path);

              return (
                <article
                  key={item.variant_id}
                  className="grid min-w-0 gap-4 py-6 first:pt-0 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[150px_minmax(0,1fr)]"
                >
                  <Link
                    to={`/productos/${item.product_slug}`}
                    className="mx-auto aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-lg bg-slate-100 sm:mx-0 sm:max-w-none"
                  >
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={item.product_name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center p-4 text-center text-xs text-slate-400">
                        Sin imagen
                      </div>
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-col justify-between gap-5">
                    <div className="min-w-0">
                      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <Link
                            to={`/productos/${item.product_slug}`}
                            className="block break-words text-lg font-semibold text-slate-950 transition hover:text-slate-600"
                          >
                            {item.product_name}
                          </Link>

                          <p className="mt-2 text-sm text-slate-500">
                            {item.color} · {item.size}
                          </p>

                          <p className="mt-1 break-all text-xs text-slate-400">
                            SKU: {item.sku}
                          </p>

                          <p className="mt-2 text-sm text-slate-500">
                            Precio unitario:{" "}
                            {formatPrice(item.price)}
                          </p>
                        </div>

                        <p className="shrink-0 text-lg font-semibold text-slate-950">
                          {formatPrice(
                            item.price *
                              item.quantity,
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="w-fit">
                        <p className="mb-2 text-xs text-slate-500">
                          Cantidad
                        </p>

                        <div className="flex items-center rounded-md border border-slate-300 bg-white">
                          <button
                            type="button"
                            disabled={
                              item.quantity <= 1
                            }
                            onClick={() =>
                              updateQuantity(
                                item.variant_id,
                                item.quantity - 1,
                              )
                            }
                            className="h-10 w-10 text-lg text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
                            aria-label="Disminuir cantidad"
                          >
                            −
                          </button>

                          <span className="min-w-10 text-center text-sm font-medium">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            disabled={
                              item.quantity >=
                              item.stock
                            }
                            onClick={() =>
                              updateQuantity(
                                item.variant_id,
                                item.quantity + 1,
                              )
                            }
                            className="h-10 w-10 text-lg text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
                            aria-label="Aumentar cantidad"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(
                            item.variant_id,
                          )
                        }
                        className="w-fit text-sm font-medium text-red-600 transition hover:text-red-700"
                      >
                        Eliminar
                      </button>
                    </div>

                    <p className="text-xs text-slate-400">
                      Máximo disponible:{" "}
                      {item.stock}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* RESUMEN */}
        <aside className="min-w-0">
          <div className="rounded-lg bg-slate-50 p-5 sm:p-6 lg:sticky lg:top-6">
            <h2 className="text-xl font-semibold text-slate-950">
              Resumen
            </h2>

            <div className="mt-6 space-y-4 border-b border-slate-200 pb-6">
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-slate-500">
                  Artículos
                </span>

                <span className="font-medium">
                  {totalItems}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-slate-500">
                  Envío
                </span>

                <span className="max-w-[180px] text-right font-medium">
                  Calculado al finalizar
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 py-6">
              <span className="text-lg font-semibold text-slate-950">
                Total
              </span>

              <span className="break-words text-right text-xl font-bold text-slate-950">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="block w-full rounded-md bg-slate-950 px-4 py-4 text-center text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-slate-800 sm:px-6 sm:text-sm"
            >
              Continuar compra
            </Link>

            <Link
              to="/productos"
              className="mt-4 block text-center text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Seguir comprando
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Cart;