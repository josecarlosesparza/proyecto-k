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

    const cleanPath = path.replace(/^\/+/, "");

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-950">
            Tu carrito está vacío
          </h1>

          <p className="mt-4 text-slate-500">
            Explora nuestro catálogo y agrega los
            productos que quieras comprar.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Explorar productos
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Luxury Store
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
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
          className="text-sm font-medium text-red-600 hover:text-red-700"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* PRODUCTOS */}
        <section>
          <div className="divide-y divide-slate-200">
            {items.map((item) => {
              const imageUrl = getImageUrl(
                item.image_path,
              );

              return (
                <article
                  key={item.variant_id}
                  className="grid gap-5 py-7 first:pt-0 sm:grid-cols-[150px_1fr]"
                >
                  <Link
                    to={`/productos/${item.product_slug}`}
                    className="aspect-[4/5] overflow-hidden rounded-lg bg-slate-100"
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

                  <div className="flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-5">
                        <div>
                          <Link
                            to={`/productos/${item.product_slug}`}
                            className="text-lg font-semibold text-slate-950 hover:text-slate-600"
                          >
                            {item.product_name}
                          </Link>

                          <p className="mt-2 text-sm text-slate-500">
                            {item.color} ·{" "}
                            {item.size}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            SKU: {item.sku}
                          </p>
                        </div>

                        <p className="font-semibold text-slate-950">
                          {formatPrice(
                            item.price *
                              item.quantity,
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-5">
                      <div className="flex items-center rounded-md border border-slate-300">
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
                          className="h-10 w-10 text-lg text-slate-700 disabled:opacity-30"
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
                          className="h-10 w-10 text-lg text-slate-700 disabled:opacity-30"
                          aria-label="Aumentar cantidad"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(
                            item.variant_id,
                          )
                        }
                        className="text-sm font-medium text-red-600 hover:text-red-700"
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
        <aside>
          <div className="sticky top-6 rounded-lg bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-950">
              Resumen
            </h2>

            <div className="mt-6 space-y-4 border-b border-slate-200 pb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Artículos
                </span>

                <span className="font-medium">
                  {totalItems}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Envío
                </span>

                <span className="font-medium">
                  Calculado al finalizar
                </span>
              </div>
            </div>

            <div className="flex justify-between py-6">
              <span className="text-lg font-semibold text-slate-950">
                Total
              </span>

              <span className="text-xl font-bold text-slate-950">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="block w-full rounded-md bg-slate-950 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-slate-800"
            >
              Continuar compra
            </Link>

            <Link
              to="/"
              className="mt-4 block text-center text-sm font-medium text-slate-600 hover:text-slate-950"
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