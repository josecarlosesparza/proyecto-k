import { useEffect, useState } from "react";
import {
  Link,
  useParams,
} from "react-router-dom";

import { getOrder } from "@/services/orderService";

import type { Order } from "@/types/order";

const OrderDetail = () => {
  const { id } = useParams<{ id: string }>();

  const [order, setOrder] =
    useState<Order | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const formatPrice = (
    price: string | number,
  ) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(Number(price));
  };

  useEffect(() => {
    const loadOrder = async () => {
      if (!id) {
        setError("Pedido inválido.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);

        const response =
          await getOrder(Number(id));

        setOrder(response);
      } catch (requestError) {
        console.error(requestError);

        setError(
          "No fue posible cargar el pedido.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadOrder();
  }, [id]);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-20 text-center text-slate-500">
        Cargando pedido...
      </main>
    );
  }

  if (!order || error) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold">
          Pedido no disponible
        </h1>

        <Link
          to="/mis-pedidos"
          className="mt-6 inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
        >
          Volver a mis pedidos
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link
        to="/mis-pedidos"
        className="text-sm font-medium text-slate-500 hover:text-slate-950"
      >
        ← Mis pedidos
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-sm uppercase tracking-wider text-slate-500">
            Pedido
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            #{order.id}
          </h1>
        </div>

        <div className="text-right">
          <p className="text-sm text-slate-500">
            Total
          </p>

          <p className="mt-1 text-2xl font-bold">
            {formatPrice(order.total)}
          </p>
        </div>
      </div>

      <section className="mt-10 rounded-lg border border-slate-200 p-6">
        <h2 className="text-xl font-semibold">
          Productos
        </h2>

        <div className="mt-5 divide-y divide-slate-200">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-6 py-5"
            >
              <div>
                <p className="font-medium">
                  {item.product_name}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {item.color} · {item.size}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  SKU: {item.sku}
                </p>

                <p className="mt-2 text-sm">
                  {item.quantity} ×{" "}
                  {formatPrice(
                    item.unit_price,
                  )}
                </p>
              </div>

              <p className="font-semibold">
                {formatPrice(item.subtotal)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-lg border border-slate-200 p-6">
        <h2 className="text-xl font-semibold">
          Envío
        </h2>

        <div className="mt-4 text-sm leading-7 text-slate-600">
          <p>{order.shipping_name}</p>
          <p>{order.shipping_address}</p>

          <p>
            {order.shipping_city},{" "}
            {order.shipping_state}{" "}
            {order.shipping_postal_code}
          </p>

          <p>{order.shipping_phone}</p>
        </div>
      </section>
    </main>
  );
};

export default OrderDetail;