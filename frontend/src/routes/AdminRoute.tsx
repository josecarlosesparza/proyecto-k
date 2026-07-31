import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import type { User } from "@/types/auth";

interface AdminRouteProps {
  children: ReactNode;
}

const AdminRoute = ({ children }: AdminRouteProps) => {
  const token = localStorage.getItem("auth_token");
  const storedUser = localStorage.getItem("auth_user");

  if (!token || !storedUser) {
    return <Navigate to="/login" replace />;
  }

  try {
    const user: User = JSON.parse(storedUser);

    if (user.role.name !== "Administrador") {
      return <Navigate to="/" replace />;
    }

    return children;
  } catch {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");

    return <Navigate to="/login" replace />;
  }
};

export default AdminRoute;