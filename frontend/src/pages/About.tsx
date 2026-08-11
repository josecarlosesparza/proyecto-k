import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="bg-white">
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
            Luxury Store
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Una experiencia de compra enfocada en diseño, estilo y exclusividad.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Luxury Store es una tienda en línea creada para ofrecer
            una selección cuidada de productos de moda, marcas
            reconocidas y piezas pensadas para diferentes estilos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              Nuestra propuesta
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Buscamos ofrecer una experiencia de compra clara,
              elegante y sencilla, donde los usuarios puedan explorar
              productos, consultar sus variantes, conocer la
              disponibilidad y realizar pedidos desde una misma
              plataforma.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              El objetivo es combinar una interfaz moderna con una
              administración eficiente del catálogo, inventario,
              imágenes y pedidos.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              Nuestra visión
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Queremos que Luxury Store represente una experiencia
              digital confiable y visualmente cuidada, donde la
              tecnología facilite tanto la compra del cliente como
              la gestión interna de la tienda.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              La plataforma está pensada para crecer con nuevas
              funciones, productos y servicios sin perder claridad
              ni facilidad de uso.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-950">
                Calidad
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Una selección de productos presentada con información
                clara, imágenes y variantes disponibles.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-950">
                Confianza
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Procesos organizados para autenticación, pedidos,
                inventario y administración del catálogo.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-950">
                Experiencia
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Una navegación limpia y consistente desde el catálogo
                hasta la confirmación de compra.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-xl bg-slate-950 px-6 py-12 text-center text-white sm:px-10">
          <h2 className="text-3xl font-bold tracking-tight">
            Descubre nuestra colección
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Explora los productos disponibles y encuentra la variante
            que mejor se adapte a tu estilo.
          </p>

          <Link
            to="/productos"
            className="mt-7 inline-flex rounded-md bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Ver productos
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;