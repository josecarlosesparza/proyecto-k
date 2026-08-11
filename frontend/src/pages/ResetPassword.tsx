import axios from "axios";
import {
  type ChangeEvent,
  type FormEvent,
  useMemo,
  useState,
} from "react";

import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { resetPassword } from "@/services/authService";

interface ResetPasswordForm {
  password: string;
  password_confirmation: string;
}

const initialForm: ResetPasswordForm = {
  password: "",
  password_confirmation: "",
};

const ResetPassword = () => {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const token =
    searchParams.get("token") ?? "";

  const email =
    searchParams.get("email") ?? "";

  const [form, setForm] =
    useState<ResetPasswordForm>(
      initialForm,
    );

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const isLinkValid = useMemo(
    () =>
      token.trim() !== "" &&
      email.trim() !== "",
    [token, email],
  );

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setError(null);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!isLinkValid) {
      setError(
        "El enlace de recuperación no es válido.",
      );

      return;
    }

    if (
      form.password !==
      form.password_confirmation
    ) {
      setError(
        "Las contraseñas no coinciden.",
      );

      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      const response =
        await resetPassword({
          token,
          email,
          password: form.password,
          password_confirmation:
            form.password_confirmation,
        });

      setSuccessMessage(
        response.message,
      );

      setForm(initialForm);

      window.setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 2000);
    } catch (requestError: unknown) {
      console.error(requestError);

      if (
        axios.isAxiosError(requestError)
      ) {
        const response =
          requestError.response?.data;

        if (response?.errors) {
          const messages =
            Object.values(
              response.errors,
            ).flat() as string[];

          setError(
            messages.join(" "),
          );

          return;
        }

        setError(
          response?.message ??
            "No fue posible restablecer la contraseña.",
        );

        return;
      }

      setError(
        "Ocurrió un error inesperado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLinkValid) {
    return (
      <div className="w-full max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Luxury Store
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
          Enlace no válido
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-600">
          El enlace de recuperación está
          incompleto o no contiene la información
          necesaria.
        </p>

        <Link
          to="/forgot-password"
          className="mt-7 inline-flex rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
        >
          Solicitar otro enlace
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Luxury Store
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
          Nueva contraseña
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Estás restableciendo la contraseña
          de:
        </p>

        <p className="mt-1 break-all text-sm font-medium text-slate-950">
          {email}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mb-5 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-700"
        >
          {successMessage}

          <p className="mt-2 text-xs">
            Redirigiendo al inicio de sesión...
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Nueva contraseña
          </label>

          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
          />

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Utiliza al menos 8 caracteres,
            incluyendo letras y números.
          </p>
        </div>

        <div>
          <label
            htmlFor="password_confirmation"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Confirmar nueva contraseña
          </label>

          <input
            id="password_confirmation"
            name="password_confirmation"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={
              form.password_confirmation
            }
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
          />
        </div>

        <button
          type="submit"
          disabled={
            isSubmitting ||
            Boolean(successMessage)
          }
          className="w-full rounded-md bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isSubmitting
            ? "Actualizando..."
            : "Restablecer contraseña"}
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link
          to="/login"
          className="text-sm font-medium text-slate-600 underline underline-offset-4 transition hover:text-slate-950"
        >
          Volver a iniciar sesión
        </Link>
      </div>
    </div>
  );
};

export default ResetPassword;