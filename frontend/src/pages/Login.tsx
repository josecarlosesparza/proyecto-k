import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import { loginUser } from "@/services/authService";
import type {
  LoginData,
  ValidationErrors,
} from "@/types/auth";

const initialForm: LoginData = {
  email: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginData>(initialForm);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [generalError, setGeneralError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>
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
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setErrors({});
    setGeneralError("");

    try {
      const response = await loginUser(form);

      localStorage.setItem("auth_token", response.token);
      localStorage.setItem(
        "auth_user",
        JSON.stringify(response.user)
      );

      if (response.user.role.name === "Administrador") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 422) {
          setErrors(error.response.data.errors ?? {});
          return;
        }

        setGeneralError(
          error.response?.data?.message ??
            "No fue posible iniciar sesión."
        );

        return;
      }

      setGeneralError("Ocurrió un error inesperado.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-semibold text-slate-900">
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

      <form className="space-y-5" onSubmit={handleSubmit}>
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
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-900"
          />

          {errors.password?.[0] && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password[0]}
            </p>
          )}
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