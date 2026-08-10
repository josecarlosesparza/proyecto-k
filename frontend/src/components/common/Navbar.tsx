import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

interface NavbarProps {
  totalItems: number;
}

const Navbar = ({ totalItems }: NavbarProps) => {
  const navigate = useNavigate();

  const {
    user,
    isAuthenticated,
    isAdmin,
    logout,
  } = useAuth();

  const navLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-slate-950"
        : "text-slate-600 hover:text-slate-950"
    }`;

  const handleLogout = async () => {
    await logout();

    navigate("/", {
      replace: true,
    });
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        {/* LOGO */}
        <Link
          to="/"
          className="shrink-0 text-xl font-bold tracking-tight text-slate-950"
        >
          Luxury Store
        </Link>

        {/* NAVEGACIÓN */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          <NavLink
            to="/"
            end
            className={navLinkClass}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/productos"
            className={navLinkClass}
          >
            Productos
          </NavLink>

          <NavLink
            to="/categorias"
            className={navLinkClass}
          >
            Categorías
          </NavLink>

          <NavLink
            to="/marcas"
            className={navLinkClass}
          >
            Marcas
          </NavLink>
        </nav>

        {/* ACCIONES */}
        <div className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="hidden text-sm font-medium text-slate-700 transition hover:text-slate-950 sm:inline"
              >
                Iniciar sesión
              </Link>

              <Link
                to="/register"
                className="hidden rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 sm:inline-flex"
              >
                Crear cuenta
              </Link>
            </>
          ) : (
            <>
              <span className="hidden text-sm text-slate-600 lg:inline">
                Hola, {user?.name}
              </span>

              {!isAdmin && (
                <Link
                  to="/mis-pedidos"
                  className="hidden text-sm font-medium text-slate-700 transition hover:text-slate-950 sm:inline"
                >
                  Mis pedidos
                </Link>
              )}

              {isAdmin && (
                <Link
                  to="/admin"
                  className="hidden text-sm font-medium text-slate-700 transition hover:text-slate-950 sm:inline"
                >
                  Administración
                </Link>
              )}

              <button
                type="button"
                onClick={() => void handleLogout()}
                className="hidden text-sm font-medium text-red-600 transition hover:text-red-700 sm:inline"
              >
                Cerrar sesión
              </button>
            </>
          )}

          {/* CARRITO */}
          <Link
            to="/carrito"
            aria-label={`Abrir carrito. ${totalItems} artículos`}
            className="relative rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 transition hover:border-slate-950"
          >
            Carrito

            {totalItems > 0 && (
              <span className="ml-2 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-slate-950 px-1.5 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;