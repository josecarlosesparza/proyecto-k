import axios from "axios";
import {
  type ChangeEvent,
  type FormEvent,
  useState,
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "@/context/AuthContext";
import { loginUser } from "@/services/authService";

import type {
  LoginData,
  ValidationErrors,
} from "@/types/auth";

interface LoginLocationState {
  from?: string;
}

const initialForm: LoginData = {
  email: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    setAuthenticatedUser,
  } = useAuth();

  const [form, setForm] =
    useState<LoginData>(initialForm);

  const [errors, setErrors] =
    useState<ValidationErrors>({});

  const [generalError, setGeneralError] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: [],
    }));

    setGeneralError("");
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setErrors({});
    setGeneralError("");

    try {
      const response = await loginUser(form);

      setAuthenticatedUser(
        response.user,
        response.token,
      );

      const roleName =
        response.user.role?.name;

      if (roleName === "Administrador") {
        navigate("/admin", {
          replace: true,
        });

        return;
      }

      const state =
        location.state as LoginLocationState | null;

      const destination =
        state?.from &&
        !state.from.startsWith("/admin")
          ? state.from
          : "/";

      navigate(destination, {
        replace: true,
      });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 422) {
          setErrors(
            error.response.data.errors ?? {},
          );

          return;
        }

        setGeneralError(
          error.response?.data?.message ??
            "No fue posible iniciar sesión.",
        );

        return;
      }

      setGeneralError(
        "Ocurrió un error inesperado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">
          Iniciar sesión
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Ingresa a tu cuenta de Luxury Store.
        </p>
      </div>

      {generalError && (
        <div className="mb-5 rounded-md bg-red-50 p-3 text-sm text-red-700">
          {generalError}
        </div>
      )}

      <form
        className="space-y-5"
        onSubmit={handleSubmit}
      >
        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Correo electrónico
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-900"
          />

          {errors.email?.[0] && (
            <p className="mt-1 text-sm text-red-600">
              {errors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Contraseña
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-900"
          />

          {errors.password?.[0] && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password[0]}
            </p>
          )}
          <div className="mt-2 text-right">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-slate-600 underline underline-offset-4 transition hover:text-slate-950"
              >
                ¿Olvidaste tu contraseña?
              </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Iniciando sesión..."
            : "Iniciar sesión"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        ¿No tienes una cuenta?{" "}
        <Link
          to="/register"
          className="font-medium text-slate-900 underline"
        >
          Regístrate
        </Link>
      </p>
    </div>
  );
};

export default Login;