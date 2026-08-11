import axios from "axios";
import {
  type ChangeEvent,
  type FormEvent,
  useState,
} from "react";

import { Link } from "react-router-dom";

import { forgotPassword } from "@/services/authService";

const ForgotPassword = () => {
  const [email, setEmail] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    setEmail(event.target.value);

    setError(null);
    setSuccessMessage(null);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      const response =
        await forgotPassword({
          email: email.trim(),
        });

      setSuccessMessage(
        response.message,
      );
    } catch (requestError: unknown) {
      console.error(requestError);

      if (
        axios.isAxiosError(requestError)
      ) {
        const response =
          requestError.response?.data;

        if (
          response?.errors?.email?.[0]
        ) {
          setError(
            response.errors.email[0],
          );

          return;
        }

        setError(
          response?.message ??
            "No fue posible solicitar la recuperación de contraseña.",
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

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Luxury Store
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
          Recuperar contraseña
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Ingresa el correo asociado a tu
          cuenta. Te enviaremos un enlace para
          establecer una nueva contraseña.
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

          <p className="mt-2 text-xs text-emerald-600">
            Revisa tu correo electrónico y sigue
            las instrucciones del enlace.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Correo electrónico
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
            className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isSubmitting
            ? "Enviando..."
            : "Enviar enlace de recuperación"}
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

export default ForgotPassword;