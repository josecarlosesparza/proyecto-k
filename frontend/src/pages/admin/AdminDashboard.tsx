const AdminDashboard = () => {
  return (
    <div>
      <div className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950">
          Dashboard
        </h2>

        <p className="mt-2 text-slate-600">
          Consulta un resumen general del catálogo y el inventario.
        </p>
      </div>

      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Productos registrados
          </p>

          <p className="mt-2 text-3xl font-semibold text-slate-950">
            0
          </p>
        </article>

        <article className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Unidades disponibles
          </p>

          <p className="mt-2 text-3xl font-semibold text-slate-950">
            0
          </p>
        </article>

        <article className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Productos agotados
          </p>

          <p className="mt-2 text-3xl font-semibold text-slate-950">
            0
          </p>
        </article>

        <article className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Productos con stock bajo
          </p>

          <p className="mt-2 text-3xl font-semibold text-slate-950">
            0
          </p>
        </article>
      </section>

      <section className="mt-8 rounded-lg bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-950">
          Actividad reciente
        </h3>

        <p className="mt-4 text-sm text-slate-500">
          Aquí mostraremos los productos registrados y las modificaciones
          recientes del inventario.
        </p>
      </section>
    </div>
  );
};

export default AdminDashboard;