import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-semibold text-slate-900">
            Luxury Store
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-700 hover:text-slate-950"
            >
              Iniciar sesión
            </Link>

            <Link
              to="/register"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Crear cuenta
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500">
            Ropa de alta costura
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Descubre prendas de marcas exclusivas
          </h1>

          <p className="mt-5 text-lg text-slate-600">
            Explora nuestro catálogo de productos, consulta sus detalles y
            encuentra prendas de acuerdo con tu estilo.
          </p>
        </div>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">
              Productos destacados
            </h2>

            <button
              type="button"
              className="text-sm font-medium text-slate-700 hover:text-slate-950"
            >
              Ver todos
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="overflow-hidden rounded-lg bg-white shadow-sm">
              <div className="h-64 bg-slate-200" />

              <div className="p-5">
                <p className="text-sm text-slate-500">Marca</p>

                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  Producto de ejemplo
                </h3>

                <p className="mt-3 font-medium text-slate-900">
                  $5,000.00 MXN
                </p>
              </div>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Home;