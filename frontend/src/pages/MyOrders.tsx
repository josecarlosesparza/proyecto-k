import {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  getMyOrders,
  type PaginatedOrdersResponse,
} from "@/services/orderService";

import type { Order } from "@/types/order";

const MyOrders = () => {
  const [orders, setOrders] =
    useState<Order[]>([]);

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
  ): string => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(Number(price));
  };

  const formatDate = (
    date: string,
  ): string => {
    return new Intl.DateTimeFormat(
      "es-MX",
      {
        dateStyle: "medium",
        timeStyle: "short",
      },
    ).format(new Date(date));
  };

  const getStatusLabel = (
    status: string,
  ): string => {
    const labels: Record<string, string> = {
      pending: "Pendiente",
      paid: "Pagado",
      shipped: "Enviado",
      delivered: "Entregado",
      cancelled: "Cancelado",
    };

    return labels[status] ?? status;
  };

  const getStatusClass = (
    status: string,
  ): string => {
    const classes: Record<string, string> = {
      pending:
        "bg-amber-50 text-amber-700 ring-amber-600/20",

      paid:
        "bg-blue-50 text-blue-700 ring-blue-600/20",

      shipped:
        "bg-indigo-50 text-indigo-700 ring-indigo-600/20",

      delivered:
        "bg-emerald-50 text-emerald-700 ring-emerald-600/20",

      cancelled:
        "bg-red-50 text-red-700 ring-red-600/20",
    };

    return (
      classes[status] ??
      "bg-slate-100 text-slate-700 ring-slate-600/20"
    );
  };

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response =
        await getMyOrders();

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
      <main className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500 sm:px-6 sm:py-20">
        Cargando pedidos...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      {/* ENCABEZADO */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-sm">
          Mi cuenta
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Mis pedidos
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Consulta el historial y estado de tus
          compras.
        </p>
      </div>

      {/* ERROR */}
      {error && (
        <div
          role="alert"
          className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700 sm:p-5"
        >
          <p>{error}</p>

          <button
            type="button"
            onClick={() => void loadOrders()}
            className="mt-3 font-semibold underline"
          >
            Intentar nuevamente
          </button>
        </div>
      )}

      {/* SIN PEDIDOS */}
      {!error && orders.length === 0 && (
        <div className="mt-10 rounded-lg border border-slate-200 px-4 py-10 text-center sm:mt-12 sm:p-10">
          <h2 className="text-xl font-semibold text-slate-950">
            Todavía no tienes pedidos
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
            Cuando realices una compra podrás
            consultar aquí su información y estado.
          </p>

          <Link
            to="/productos"
            className="mt-6 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Explorar catálogo
          </Link>
        </div>
      )}

      {/* PEDIDOS */}
      {!error && orders.length > 0 && (
        <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300 sm:p-6"
            >
              <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center">
                {/* PEDIDO */}
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Pedido
                  </p>

                  <h2 className="mt-1 text-lg font-semibold text-slate-950">
                    #{order.id}
                  </h2>

                  <p className="mt-2 break-words text-sm text-slate-500">
                    {formatDate(
                      order.created_at,
                    )}
                  </p>
                </div>

                {/* ESTADO */}
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Estado
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusClass(
                      order.status,
                    )}`}
                  >
                    {getStatusLabel(
                      order.status,
                    )}
                  </span>
                </div>

                {/* TOTAL */}
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Total
                  </p>

                  <p className="mt-1 break-words text-lg font-bold text-slate-950">
                    {formatPrice(
                      order.total,
                    )}
                  </p>
                </div>

                {/* DETALLE */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <Link
                    to={`/mis-pedidos/${order.id}`}
                    className="inline-flex w-full items-center justify-center rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 lg:w-auto"
                  >
                    Ver detalle
                  </Link>
                </div>
              </div>

              {/* NÚMERO DE PRODUCTOS */}
              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-sm text-slate-500">
                  {order.items.length}{" "}
                  {order.items.length === 1
                    ? "producto"
                    : "productos"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* INFORMACIÓN DE PAGINACIÓN */}
      {pagination &&
        pagination.last_page > 1 && (
          <div className="mt-8 border-t border-slate-200 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Página{" "}
              <span className="font-medium text-slate-950">
                {pagination.current_page}
              </span>{" "}
              de{" "}
              <span className="font-medium text-slate-950">
                {pagination.last_page}
              </span>
            </p>
          </div>
        )}
    </main>
  );
};

export default MyOrders;