import { useState } from "react";

import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

const AdminLayout = () => {
  const navigate = useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const navLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `block rounded-md px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-slate-900 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
    }`;

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();

    setIsMenuOpen(false);

    navigate("/login", {
      replace: true,
    });
  };

  const navigation = (
    <nav className="space-y-2 p-4">
      <NavLink
        to="/admin"
        end
        onClick={closeMenu}
        className={navLinkClass}
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/admin/productos"
        onClick={closeMenu}
        className={navLinkClass}
      >
        Productos
      </NavLink>

      <NavLink
        to="/admin/inventario"
        onClick={closeMenu}
        className={navLinkClass}
      >
        Inventario
      </NavLink>

      <NavLink
        to="/admin/categorias"
        onClick={closeMenu}
        className={navLinkClass}
      >
        Categorías
      </NavLink>

      <NavLink
        to="/admin/marcas"
        onClick={closeMenu}
        className={navLinkClass}
      >
        Marcas
      </NavLink>

      <NavLink
        to="/admin/pedidos"
        onClick={closeMenu}
        className={navLinkClass}
      >
        Pedidos
      </NavLink>
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {/* SIDEBAR DE ESCRITORIO */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white lg:block">
        <div className="border-b border-slate-200 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Administración
          </p>

          <h1 className="mt-1 text-xl font-bold text-slate-950">
            Luxury Store
          </h1>
        </div>

        {navigation}
      </aside>

      {/* FONDO DEL MENÚ MÓVIL */}
      {isMenuOpen && (
        <button
          type="button"
          aria-label="Cerrar menú administrativo"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* SIDEBAR MÓVIL / TABLET */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[85%] max-w-72 border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 lg:hidden ${
          isMenuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Administración
            </p>

            <h1 className="mt-1 text-xl font-bold text-slate-950">
              Luxury Store
            </h1>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Cerrar menú"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-2xl leading-none text-slate-700 transition hover:bg-slate-50"
          >
            ×
          </button>
        </div>

        {navigation}

        {/* INFORMACIÓN DEL ADMIN EN MÓVIL */}
        <div className="mx-4 mt-4 border-t border-slate-200 pt-5">
          <p className="text-xs text-slate-500">
            Sesión iniciada como
          </p>

          <p className="mt-1 break-words text-sm font-semibold text-slate-950">
            {user?.name} {user?.last_name}
          </p>

          <p className="mt-1 break-all text-xs text-slate-500">
            {user?.email}
          </p>
        </div>
      </aside>

      {/* CONTENIDO */}
      <div className="min-w-0 lg:pl-64">
        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
          <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex min-w-0 items-center gap-3">
              {/* BOTÓN HAMBURGUESA */}
              <button
                type="button"
                onClick={() =>
                  setIsMenuOpen(true)
                }
                aria-label="Abrir menú administrativo"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-300 text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 lg:hidden"
              >
                <span className="flex flex-col gap-1.5">
                  <span className="block h-0.5 w-5 bg-current" />
                  <span className="block h-0.5 w-5 bg-current" />
                  <span className="block h-0.5 w-5 bg-current" />
                </span>
              </button>

              <div className="min-w-0">
                <p className="hidden text-xs text-slate-500 sm:block sm:text-sm">
                  Panel administrativo
                </p>

                <p className="truncate text-sm font-semibold text-slate-950 sm:text-base">
                  {user?.name}{" "}
                  {user?.last_name}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden text-sm text-slate-500 md:inline">
                {user?.role?.name}
              </span>

              <button
                type="button"
                onClick={() =>
                  void handleLogout()
                }
                className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 sm:px-4 sm:text-sm"
              >
                <span className="hidden sm:inline">
                  Cerrar sesión
                </span>

                <span className="sm:hidden">
                  Salir
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* PÁGINA ADMINISTRATIVA */}
        <main className="min-w-0 p-4 sm:p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;