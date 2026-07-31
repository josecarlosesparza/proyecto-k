import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { logoutUser } from "@/services/authService";
import type { User } from "@/types/auth";

const AdminLayout = () => {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("auth_user");

  const user: User | null = storedUser
    ? JSON.parse(storedUser)
    : null;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-md px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-slate-900 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
    }`;

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");

      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white lg:block">
        <div className="border-b border-slate-200 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Administración
          </p>

          <h1 className="mt-1 text-xl font-bold text-slate-950">
            Luxury Store
          </h1>
        </div>

        <nav className="space-y-2 p-4">
          <NavLink to="/admin" end className={navLinkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/productos" className={navLinkClass}>
            Productos
          </NavLink>

          <NavLink to="/admin/inventario" className={navLinkClass}>
            Inventario
          </NavLink>

          <NavLink to="/admin/categorias" className={navLinkClass}>
            Categorías
          </NavLink>

          <NavLink to="/admin/marcas" className={navLinkClass}>
            Marcas
          </NavLink>

          <NavLink to="/admin/pedidos" className={navLinkClass}>
            Pedidos
          </NavLink>
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-sm text-slate-500">
                Panel administrativo
              </p>

              <p className="font-semibold text-slate-950">
                {user?.name} {user?.last_name}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden text-sm text-slate-500 sm:inline">
                {user?.role.name}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;