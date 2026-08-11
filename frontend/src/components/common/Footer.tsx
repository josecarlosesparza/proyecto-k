import { Link } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const {
    user,
    isAuthenticated,
    isAdmin,
  } = useAuth();

  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-white"
          >
            Luxury Store
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Una tienda en línea especializada en ropa y accesorios de
            alta costura de marcas exclusivas.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-white">
            Tienda
          </h2>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link
                to="/productos"
                className="transition hover:text-white"
              >
                Productos
              </Link>
            </li>

            <li>
              <Link
                to="/categorias"
                className="transition hover:text-white"
              >
                Categorías
              </Link>
            </li>

            <li>
              <Link
                to="/marcas"
                className="transition hover:text-white"
              >
                Marcas
              </Link>
            </li>

            <li>
              <Link
                to="/carrito"
                className="transition hover:text-white"
              >
                Carrito
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white">
            Mi cuenta
          </h2>

          <ul className="mt-4 space-y-3 text-sm">
            {!isAuthenticated ? (
              <>
                <li>
                  <Link
                    to="/login"
                    className="transition hover:text-white"
                  >
                    Iniciar sesión
                  </Link>
                </li>

                <li>
                  <Link
                    to="/register"
                    className="transition hover:text-white"
                  >
                    Crear cuenta
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span className="text-slate-300">
                    Hola, {user?.name}
                  </span>
                </li>

                {!isAdmin && (
                  <li>
                    <Link
                      to="/mis-pedidos"
                      className="transition hover:text-white"
                    >
                      Mis pedidos
                    </Link>
                  </li>
                )}

                {isAdmin && (
                  <li>
                    <Link
                      to="/admin"
                      className="transition hover:text-white"
                    >
                      Administración
                    </Link>
                  </li>
                )}
              </>
            )}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white">
            Información
          </h2>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link
                to="/nosotros"
                className="transition hover:text-white"
              >
                Nosotros
              </Link>
            </li>

            <li>
              <Link
                to="/contacto"
                className="transition hover:text-white"
              >
                Contacto
              </Link>
            </li>

            <li>
              <Link
                to="/terminos"
                className="transition hover:text-white"
              >
                Términos y condiciones
              </Link>
            </li>

            <li>
              <Link
                to="/privacidad"
                className="transition hover:text-white"
              >
                Aviso de privacidad
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} Luxury Store. Todos los derechos reservados.
          </p>

          <p>
            Precios expresados en pesos mexicanos.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;