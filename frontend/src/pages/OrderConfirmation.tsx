import {
  Link,
  Navigate,
  useLocation,
  useParams,
} from "react-router-dom";

import type { Order } from "@/types/order";

interface ConfirmationState {
  order?: Order;
}

const OrderConfirmation = () => {
  const { id } = useParams<{ id: string }>();

  const location = useLocation();

  const state =
    location.state as ConfirmationState | null;

  const order = state?.order;

  const formatPrice = (
    price: string | number,
  ) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(Number(price));
  };

  /*
   * Por ahora esta pantalla depende del pedido
   * recibido después del checkout.
   *
   * Más adelante crearemos GET /api/orders/{id}
   * para recuperar el pedido incluso después
   * de actualizar la página.
   */
  if (!order) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-3xl font-bold text-slate-950">
            Pedido no disponible
          </h1>

          <p className="mt-4 text-slate-500">
            No fue posible recuperar la
            información de este pedido.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Ir al inicio
          </Link>
        </div>
      </main>
    );
  }

  if (
    id &&
    Number(id) !== order.id
  ) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
          ✓
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Pedido confirmado
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
          Gracias por tu compra
        </h1>

        <p className="mt-4 text-slate-500">
          Tu pedido #{order.id} fue registrado
          correctamente.
        </p>
      </div>

      <div className="mt-12 rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Número de pedido
            </p>

            <p className="mt-1 font-semibold">
              #{order.id}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Estado
            </p>

            <span className="mt-1 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
              {order.status}
            </span>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Total
            </p>

            <p className="mt-1 font-bold">
              {formatPrice(order.total)}
            </p>
          </div>
        </div>

        <h2 className="mt-7 text-lg font-semibold">
          Productos
        </h2>

        <div className="mt-4 divide-y divide-slate-200">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-6 py-4"
            >
              <div>
                <p className="font-medium text-slate-950">
                  {item.product_name}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {item.color} · {item.size}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {item.quantity} ×{" "}
                  {formatPrice(item.unit_price)}
                </p>
              </div>

              <p className="font-semibold">
                {formatPrice(item.subtotal)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-slate-200 pt-6">
          <h2 className="font-semibold">
            Dirección de envío
          </h2>

          <div className="mt-3 text-sm leading-6 text-slate-600">
            <p>{order.shipping_name}</p>
            <p>{order.shipping_address}</p>

            <p>
              {order.shipping_city},{" "}
              {order.shipping_state}{" "}
              {order.shipping_postal_code}
            </p>

            <p>{order.shipping_phone}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          to="/"
          className="rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Continuar comprando
        </Link>
      </div>
    </main>
  );
};

export default OrderConfirmation;