import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getMyOrders,
  type PaginatedOrdersResponse,
} from "@/services/orderService";

import type { Order } from "@/types/order";

const MyOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [pagination, setPagination] =
    useState<PaginatedOrdersResponse | null>(
      null,
    );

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

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat(
      "es-MX",
      {
        dateStyle: "medium",
        timeStyle: "short",
      },
    ).format(new Date(date));
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: "Pendiente",
      paid: "Pagado",
      shipped: "Enviado",
      delivered: "Entregado",
      cancelled: "Cancelado",
    };

    return labels[status] ?? status;
  };

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await getMyOrders();

      setOrders(response.data);
      setPagination(response);
    } catch (requestError) {
      console.error(requestError);

      setError(
        "No fue posible cargar tus pedidos.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadOrders();
  }, []);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-20 text-center text-slate-500">
        Cargando pedidos...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Mi cuenta
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Mis pedidos
        </h1>

        <p className="mt-3 text-slate-500">
          Consulta el historial y estado de tus compras.
        </p>
      </div>

      {error && (
        <div className="mt-8 rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="mt-12 rounded-lg border border-slate-200 p-10 text-center">
          <h2 className="text-xl font-semibold">
            Todavía no tienes pedidos
          </h2>

          <Link
            to="/"
            className="mt-6 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Explorar catálogo
          </Link>
        </div>
      )}

      {!error && orders.length > 0 && (
        <div className="mt-10 space-y-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Pedido
                  </p>

                  <h2 className="mt-1 text-lg font-semibold text-slate-950">
                    #{order.id}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    {formatDate(order.created_at)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Estado
                  </p>

                  <span className="mt-1 inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                    {getStatusLabel(order.status)}
                  </span>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Total
                  </p>

                  <p className="mt-1 text-lg font-bold text-slate-950">
                    {formatPrice(order.total)}
                  </p>
                </div>

                <Link
                  to={`/mis-pedidos/${order.id}`}
                  className="rounded-md border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Ver detalle
                </Link>
              </div>

              <p className="mt-5 border-t border-slate-200 pt-5 text-sm text-slate-500">
                {order.items.length}{" "}
                {order.items.length === 1
                  ? "producto"
                  : "productos"}
              </p>
            </article>
          ))}
        </div>
      )}

      {pagination &&
        pagination.last_page > 1 && (
          <p className="mt-8 text-center text-sm text-slate-500">
            Página {pagination.current_page} de{" "}
            {pagination.last_page}
          </p>
        )}
    </main>
  );
};

export default MyOrders;