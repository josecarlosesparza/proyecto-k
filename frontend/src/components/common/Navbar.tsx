import { useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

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

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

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

  const mobileNavLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `block rounded-md px-3 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-slate-100 text-slate-950"
        : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
    }`;

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();

    setIsMenuOpen(false);

    navigate("/", {
      replace: true,
    });
  };

  return (
    <header className="relative z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0 text-xl font-bold tracking-tight text-slate-950"
        >
          Luxury Store
        </Link>

        {/* NAVEGACIÓN DE ESCRITORIO */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex"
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
        <div className="flex items-center gap-2">
          {/* ACCIONES DE ESCRITORIO */}
          <div className="hidden items-center gap-3 lg:flex">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-700 transition hover:text-slate-950"
                >
                  Iniciar sesión
                </Link>

                <Link
                  to="/register"
                  className="rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Crear cuenta
                </Link>
              </>
            ) : (
              <>
                <span className="text-sm text-slate-600">
                  Hola, {user?.name}
                </span>

                {!isAdmin && (
                  <Link
                    to="/mis-pedidos"
                    className="text-sm font-medium text-slate-700 transition hover:text-slate-950"
                  >
                    Mis pedidos
                  </Link>
                )}

                {isAdmin && (
                  <Link
                    to="/admin"
                    className="text-sm font-medium text-slate-700 transition hover:text-slate-950"
                  >
                    Administración
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() =>
                    void handleLogout()
                  }
                  className="text-sm font-medium text-red-600 transition hover:text-red-700"
                >
                  Cerrar sesión
                </button>
              </>
            )}
          </div>

          {/* CARRITO */}
          <Link
            to="/carrito"
            onClick={closeMenu}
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

          {/* BOTÓN MÓVIL */}
          <button
            type="button"
            onClick={() =>
              setIsMenuOpen(
                (currentValue) =>
                  !currentValue,
              )
            }
            aria-label={
              isMenuOpen
                ? "Cerrar menú"
                : "Abrir menú"
            }
            aria-expanded={isMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-800 transition hover:border-slate-950 lg:hidden"
          >
            {isMenuOpen ? (
              <span className="text-2xl leading-none">
                ×
              </span>
            ) : (
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* MENÚ MÓVIL / TABLET */}
      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl px-6 py-5">
            <nav
              aria-label="Navegación móvil"
              className="space-y-1"
            >
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className={mobileNavLinkClass}
              >
                Inicio
              </NavLink>

              <NavLink
                to="/productos"
                onClick={closeMenu}
                className={mobileNavLinkClass}
              >
                Productos
              </NavLink>

              <NavLink
                to="/categorias"
                onClick={closeMenu}
                className={mobileNavLinkClass}
              >
                Categorías
              </NavLink>

              <NavLink
                to="/marcas"
                onClick={closeMenu}
                className={mobileNavLinkClass}
              >
                Marcas
              </NavLink>
            </nav>

            <div className="mt-5 border-t border-slate-200 pt-5">
              {!isAuthenticated ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-md border border-slate-300 px-4 py-3 text-center text-sm font-medium text-slate-800 transition hover:border-slate-950"
                  >
                    Iniciar sesión
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="rounded-md bg-slate-950 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Crear cuenta
                  </Link>
                </div>
              ) : (
                <div>
                  <div className="rounded-md bg-slate-50 px-4 py-3">
                    <p className="text-sm text-slate-500">
                      Sesión iniciada como
                    </p>

                    <p className="mt-1 font-semibold text-slate-950">
                      {user?.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {user?.email}
                    </p>
                  </div>

                  <div className="mt-3 grid gap-2">
                    {!isAdmin && (
                      <Link
                        to="/mis-pedidos"
                        onClick={closeMenu}
                        className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                      >
                        Mis pedidos
                      </Link>
                    )}

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={closeMenu}
                        className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                      >
                        Administración
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        void handleLogout()
                      }
                      className="rounded-md px-3 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;