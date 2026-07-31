const Categories = () => {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Explorar
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Categorías
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600">
          Encuentra productos organizados por tipo de prenda o accesorio.
        </p>
      </div>

      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        Las categorías se mostrarán aquí desde la API.
      </div>
    </main>
  );
};

export default Categories;