import {
  type ChangeEvent,
  useEffect,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  getAdminOrder,
  updateAdminOrderStatus,
} from "@/services/orderService";

import type { AdminOrder } from "@/types/order";

const AdminOrderDetail = () => {
  const { id } = useParams<{ id: string }>();

  const [order, setOrder] =
    useState<AdminOrder | null>(null);

  const [status, setStatus] =
    useState("");

  const [isLoading, setIsLoading] =
    useState(true);

  const [isUpdating, setIsUpdating] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const formatPrice = (
    price: string | number,
  ) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(Number(price));

  useEffect(() => {
    const loadOrder = async () => {
      if (!id) {
        return;
      }

      try {
        setIsLoading(true);

        const response =
          await getAdminOrder(Number(id));

        setOrder(response);
        setStatus(response.status);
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

  const handleStatusChange = async (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    if (!order) {
      return;
    }

    const newStatus = event.target.value;

    setStatus(newStatus);

    try {
      setIsUpdating(true);
      setError(null);
      setSuccessMessage(null);

      const updatedOrder =
        await updateAdminOrderStatus(
          order.id,
          newStatus,
        );

      setOrder((currentOrder) =>
        currentOrder
          ? {
              ...currentOrder,
              status: updatedOrder.status,
            }
          : currentOrder,
      );

      setSuccessMessage(
        "Estado actualizado correctamente.",
      );
    } catch (requestError) {
      console.error(requestError);

      setStatus(order.status);

      setError(
        "No fue posible actualizar el estado.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return <p>Cargando pedido...</p>;
  }

  if (!order) {
    return <p>Pedido no encontrado.</p>;
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        to="/admin/pedidos"
        className="text-sm font-medium text-slate-500 hover:text-slate-950"
      >
        ← Volver a pedidos
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-sm text-slate-500">
            Pedido
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            #{order.id}
          </h1>

          <p className="mt-2 text-slate-500">
            {order.user.name}{" "}
            {order.user.last_name}
          </p>

          <p className="text-sm text-slate-400">
            {order.user.email}
          </p>
        </div>

        <div className="min-w-52">
          <label
            htmlFor="order-status"
            className="block text-sm font-medium text-slate-700"
          >
            Estado
          </label>

          <select
            id="order-status"
            value={status}
            disabled={isUpdating}
            onChange={handleStatusChange}
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5"
          >
            <option value="pending">
              Pendiente
            </option>
            <option value="paid">
              Pagado
            </option>
            <option value="shipped">
              Enviado
            </option>
            <option value="delivered">
              Entregado
            </option>
            <option value="cancelled">
              Cancelado
            </option>
          </select>
        </div>
      </div>

      {successMessage && (
        <div className="mt-6 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="mt-8 rounded-lg bg-white p-6 shadow-sm">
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

                <p className="text-xs text-slate-400">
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

        <div className="mt-6 border-t border-slate-200 pt-6 text-right">
          <p className="text-sm text-slate-500">
            Total
          </p>

          <p className="mt-1 text-2xl font-bold">
            {formatPrice(order.total)}
          </p>
        </div>
      </section>

      <section className="mt-6 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">
          Dirección de envío
        </h2>

        <div className="mt-4 leading-7 text-slate-600">
          <p>{order.shipping_name}</p>
          <p>{order.shipping_address}</p>
          <p>
            {order.shipping_city},{" "}
            {order.shipping_state}{" "}
            {order.shipping_postal_code}
          </p>
          <p>{order.shipping_phone}</p>
        </div>

        {order.notes && (
          <div className="mt-5 border-t border-slate-200 pt-5">
            <p className="text-sm font-medium text-slate-700">
              Notas
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {order.notes}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminOrderDetail;