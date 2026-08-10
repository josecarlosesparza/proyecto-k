import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAdminOrders } from "@/services/orderService";

import type {
  AdminOrder,
  PaginatedAdminOrdersResponse,
} from "@/types/order";

const AdminOrders = () => {
  const [orders, setOrders] =
    useState<AdminOrder[]>([]);

  const [pagination, setPagination] =
    useState<PaginatedAdminOrdersResponse | null>(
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
    return new Intl.DateTimeFormat("es-MX", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(date));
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

  const loadOrders = async (page = 1) => {
    try {
      setIsLoading(true);
      setError(null);

      const response =
        await getAdminOrders(page);

      setOrders(response.data);
      setPagination(response);
    } catch (requestError) {
      console.error(requestError);

      setError(
        "No fue posible cargar los pedidos.",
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
      <div className="rounded-lg bg-white p-10 text-center shadow-sm">
        <p className="text-slate-500">
          Cargando pedidos...
        </p>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950">
          Pedidos
        </h2>

        <p className="mt-2 text-slate-600">
          Consulta y administra las compras realizadas
          por los clientes.
        </p>
      </div>

      {error && (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="mt-8 rounded-lg bg-white p-12 text-center shadow-sm">
          <h3 className="text-lg font-semibold text-slate-950">
            No hay pedidos registrados
          </h3>
        </div>
      )}

      {!error && orders.length > 0 && (
        <section className="mt-8 overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Pedido
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Cliente
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Fecha
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Estado
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Total
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Acción
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-950">
                      #{order.id}
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-950">
                        {order.user.name}{" "}
                        {order.user.last_name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {order.user.email}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {formatDate(order.created_at)}
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {getStatusLabel(order.status)}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-950">
                      {formatPrice(order.total)}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <Link
                        to={`/admin/pedidos/${order.id}`}
                        className="text-sm font-medium text-slate-700 hover:text-slate-950"
                      >
                        Ver pedido
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pagination && (
            <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
              <p className="text-sm text-slate-500">
                {pagination.total} pedidos
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={
                    pagination.current_page <= 1
                  }
                  onClick={() =>
                    void loadOrders(
                      pagination.current_page - 1,
                    )
                  }
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm disabled:opacity-40"
                >
                  Anterior
                </button>

                <button
                  type="button"
                  disabled={
                    pagination.current_page >=
                    pagination.last_page
                  }
                  onClick={() =>
                    void loadOrders(
                      pagination.current_page + 1,
                    )
                  }
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm disabled:opacity-40"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default AdminOrders;