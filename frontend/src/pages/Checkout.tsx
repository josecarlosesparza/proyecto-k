import {
  type ChangeEvent,
  type FormEvent,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/orderService";

interface CheckoutForm {
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_postal_code: string;
  notes: string;
}

const initialForm: CheckoutForm = {
  shipping_name: "",
  shipping_phone: "",
  shipping_address: "",
  shipping_city: "",
  shipping_state: "Aguascalientes",
  shipping_postal_code: "",
  notes: "",
};

const Checkout = () => {
  const navigate = useNavigate();

  const {
    items,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  const [form, setForm] =
    useState<CheckoutForm>(initialForm);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price);
  };

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (items.length === 0) {
      setError(
        "Tu carrito está vacío.",
      );

      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const response = await createOrder({
        shipping_name:
          form.shipping_name.trim(),

        shipping_phone:
          form.shipping_phone.trim(),

        shipping_address:
          form.shipping_address.trim(),

        shipping_city:
          form.shipping_city.trim(),

        shipping_state:
          form.shipping_state.trim(),

        shipping_postal_code:
          form.shipping_postal_code.trim(),

        notes:
          form.notes.trim() || null,

        items: items.map((item) => ({
          variant_id: item.variant_id,
          quantity: item.quantity,
        })),
      });

      clearCart();

      navigate(
        `/pedido-confirmado/${response.order.id}`,
        {
          state: {
            order: response.order,
          },
        },
      );
    } catch (requestError: any) {
      console.error(requestError);

      const response =
        requestError?.response?.data;

      if (response?.errors) {
        const validationMessages =
          Object.values(
            response.errors,
          ).flat() as string[];

        setError(
          validationMessages.join(" "),
        );

        return;
      }

      setError(
        response?.message ??
          "No fue posible crear el pedido.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            No hay productos para comprar
          </h1>

          <p className="mt-4 text-slate-500">
            Agrega productos al carrito antes
            de continuar con el checkout.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Volver al catálogo
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Luxury Store
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Finalizar compra
        </h1>

        <p className="mt-3 text-slate-500">
          Completa tus datos de envío para
          generar el pedido.
        </p>
      </div>

      {error && (
        <div className="mb-8 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid gap-12 lg:grid-cols-[1fr_380px]"
      >
        {/* DATOS DE ENVÍO */}
        <section>
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-slate-950">
              Información de envío
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Ingresa la dirección donde quieres
              recibir tu pedido.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="shipping_name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Nombre completo
                </label>

                <input
                  id="shipping_name"
                  name="shipping_name"
                  type="text"
                  required
                  value={form.shipping_name}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>

              <div>
                <label
                  htmlFor="shipping_phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Teléfono
                </label>

                <input
                  id="shipping_phone"
                  name="shipping_phone"
                  type="tel"
                  required
                  value={form.shipping_phone}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>

              <div>
                <label
                  htmlFor="shipping_postal_code"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Código postal
                </label>

                <input
                  id="shipping_postal_code"
                  name="shipping_postal_code"
                  type="text"
                  required
                  value={
                    form.shipping_postal_code
                  }
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="shipping_address"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Dirección
                </label>

                <input
                  id="shipping_address"
                  name="shipping_address"
                  type="text"
                  required
                  placeholder="Calle, número, colonia..."
                  value={form.shipping_address}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>

              <div>
                <label
                  htmlFor="shipping_city"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Ciudad
                </label>

                <input
                  id="shipping_city"
                  name="shipping_city"
                  type="text"
                  required
                  value={form.shipping_city}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>

              <div>
                <label
                  htmlFor="shipping_state"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Estado
                </label>

                <input
                  id="shipping_state"
                  name="shipping_state"
                  type="text"
                  required
                  value={form.shipping_state}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="notes"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Indicaciones adicionales
                </label>

                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Opcional"
                  className="w-full resize-none rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </div>
            </div>
          </div>
        </section>

        {/* RESUMEN */}
        <aside>
          <div className="sticky top-6 rounded-lg bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-950">
              Tu pedido
            </h2>

            <div className="mt-6 space-y-5">
              {items.map((item) => (
                <div
                  key={item.variant_id}
                  className="flex justify-between gap-4 border-b border-slate-200 pb-4"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-950">
                      {item.product_name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {item.color} · {item.size}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Cantidad: {item.quantity}
                    </p>
                  </div>

                  <p className="whitespace-nowrap text-sm font-medium">
                    {formatPrice(
                      item.price *
                        item.quantity,
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Artículos
                </span>

                <span>
                  {totalItems}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Subtotal
                </span>

                <span>
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Envío
                </span>

                <span>
                  Gratis
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-between border-t border-slate-300 pt-6">
              <span className="text-lg font-semibold">
                Total
              </span>

              <span className="text-xl font-bold">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 w-full rounded-md bg-slate-950 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting
                ? "Procesando..."
                : "Confirmar pedido"}
            </button>

            <Link
              to="/carrito"
              className="mt-4 block text-center text-sm font-medium text-slate-600 hover:text-slate-950"
            >
              Regresar al carrito
            </Link>
          </div>
        </aside>
      </form>
    </main>
  );
};

export default Checkout;