import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-slate-950"
        : "text-slate-600 hover:text-slate-950"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-xl font-bold uppercase tracking-[0.18em] text-slate-950"
        >
          Luxury Store
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          <NavLink to="/" end className={navLinkClass}>
            Inicio
          </NavLink>

          <NavLink to="/productos" className={navLinkClass}>
            Productos
          </NavLink>

          <NavLink to="/categorias" className={navLinkClass}>
            Categorías
          </NavLink>

          <NavLink to="/marcas" className={navLinkClass}>
            Marcas
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden text-sm font-medium text-slate-700 transition hover:text-slate-950 sm:inline"
          >
            Iniciar sesión
          </Link>

          <Link
            to="/register"
            className="rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Crear cuenta
          </Link>

          <Link
            to="/carrito"
            aria-label="Abrir carrito"
            className="relative rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 transition hover:border-slate-950"
          >
            Carrito
            <span className="ml-2 rounded-full bg-slate-950 px-2 py-0.5 text-xs text-white">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;