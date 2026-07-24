import type { User } from "@/types/auth";

const Dashboard = () => {
  const storedUser = localStorage.getItem("auth_user");

  const user: User | null = storedUser
    ? JSON.parse(storedUser)
    : null;

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">
          Dashboard
        </h1>

        {user ? (
          <div className="mt-6 space-y-2 text-slate-700">
            <p>
              Bienvenido,{" "}
              <strong>
                {user.name} {user.last_name}
              </strong>
            </p>

            <p>
              Correo: <strong>{user.email}</strong>
            </p>

            <p>
              Rol: <strong>{user.role.name}</strong>
            </p>
          </div>
        ) : (
          <p className="mt-6 text-red-600">
            No se encontró información del usuario.
          </p>
        )}
      </div>
    </main>
  );
};

export default Dashboard;