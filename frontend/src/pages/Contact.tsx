import {
  type ChangeEvent,
  type FormEvent,
  useState,
} from "react";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: ContactForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] =
    useState<ContactForm>(initialForm);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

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

    setSuccessMessage(null);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setSuccessMessage(
      "Tu mensaje fue registrado correctamente. Nos pondremos en contacto contigo pronto.",
    );

    setForm(initialForm);
  };

  return (
    <main className="bg-white">
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
            Luxury Store
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Contacto
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Si tienes alguna pregunta sobre nuestros productos,
            pedidos o servicios, puedes comunicarte con nosotros
            mediante el siguiente formulario.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">
            Información de contacto
          </h2>

          <div className="mt-8 space-y-7">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Correo electrónico
              </p>

              <p className="mt-2 text-slate-700">
                contacto@luxurystore.com
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Teléfono
              </p>

              <p className="mt-2 text-slate-700">
                +52 449 000 0000
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Horario de atención
              </p>

              <p className="mt-2 leading-7 text-slate-700">
                Lunes a viernes
                <br />
                9:00 a.m. - 6:00 p.m.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Ubicación
              </p>

              <p className="mt-2 leading-7 text-slate-700">
                Aguascalientes, México
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-lg bg-slate-50 p-6">
            <h3 className="font-semibold text-slate-950">
              Atención a pedidos
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Para consultas relacionadas con una compra,
              recomendamos incluir el número de pedido en el
              asunto o mensaje.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-950">
            Envíanos un mensaje
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Completa los siguientes campos y revisaremos tu
            solicitud.
          </p>

          {successMessage && (
            <div className="mt-6 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {successMessage}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nombre
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Correo electrónico
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Asunto
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Ejemplo: Consulta sobre pedido #12"
                className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Mensaje
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                required
                value={form.message}
                onChange={handleChange}
                className="w-full resize-y rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-slate-950 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
            >
              Enviar mensaje
            </button>
          </form>

          <p className="mt-5 text-xs leading-5 text-slate-400">
            Este formulario funciona actualmente como demostración
            dentro del proyecto y no realiza el envío de correos
            electrónicos externos.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Contact;