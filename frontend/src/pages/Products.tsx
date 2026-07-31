const Products = () => {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Catálogo
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Todos los productos
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600">
          Explora nuestra selección de prendas, calzado y accesorios de alta
          costura.
        </p>
      </div>

      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        Los productos se mostrarán aquí cuando conectemos el catálogo con
        Laravel.
      </div>
    </main>
  );
};

export default Products;