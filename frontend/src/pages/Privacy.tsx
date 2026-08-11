import { Link } from "react-router-dom";

const Privacy = () => {
  return (
    <main className="bg-white">
      {/* ENCABEZADO */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
            Luxury Store
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Aviso de privacidad
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            En Luxury Store reconocemos la importancia de proteger
            la información proporcionada por nuestros usuarios y de
            utilizarla únicamente para las finalidades necesarias
            para el funcionamiento de la plataforma.
          </p>

          <p className="mt-4 text-sm text-slate-400">
            Última actualización: agosto de 2026
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-12">
          {/* 1 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              1. Responsable de la información
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Luxury Store es responsable del tratamiento de la
              información proporcionada por los usuarios mediante
              las diferentes funciones disponibles dentro de la
              plataforma.
            </p>
          </article>

          {/* 2 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              2. Información que recopilamos
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Para proporcionar las funciones disponibles en Luxury
              Store, podemos solicitar y almacenar información
              relacionada con la cuenta del usuario y con las
              operaciones realizadas dentro de la plataforma.
            </p>

            <div className="mt-6 rounded-lg bg-slate-50 p-6">
              <ul className="space-y-3 text-sm leading-6 text-slate-600">
                <li>• Nombre y apellidos.</li>
                <li>• Correo electrónico.</li>
                <li>• Información asociada a la cuenta.</li>
                <li>• Teléfono de contacto.</li>
                <li>• Dirección de envío.</li>
                <li>• Ciudad, estado y código postal.</li>
                <li>• Información relacionada con pedidos.</li>
                <li>
                  • Productos, variantes y cantidades incluidas en
                  cada pedido.
                </li>
              </ul>
            </div>
          </article>

          {/* 3 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              3. Finalidad de la información
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              La información recopilada se utiliza para permitir el
              funcionamiento de Luxury Store y proporcionar los
              servicios solicitados por el usuario.
            </p>

            <div className="mt-6 space-y-3 text-slate-600">
              <p>
                • Crear y administrar cuentas de usuario.
              </p>

              <p>
                • Permitir el inicio y cierre de sesión.
              </p>

              <p>
                • Registrar y administrar pedidos.
              </p>

              <p>
                • Asociar las compras con el usuario correspondiente.
              </p>

              <p>
                • Gestionar la información necesaria para los envíos.
              </p>

              <p>
                • Mostrar el historial y estado de los pedidos.
              </p>

              <p>
                • Atender solicitudes relacionadas con productos,
                compras o servicios.
              </p>
            </div>
          </article>

          {/* 4 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              4. Información de autenticación
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Luxury Store utiliza mecanismos de autenticación para
              identificar a los usuarios y restringir el acceso a
              determinadas funciones de acuerdo con su cuenta y
              nivel de acceso.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Las contraseñas no deben almacenarse como texto legible.
              El sistema utiliza mecanismos de protección para evitar
              que las credenciales originales puedan ser consultadas
              directamente desde la base de datos.
            </p>
          </article>

          {/* 5 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              5. Información de pedidos
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Cuando un usuario realiza una compra, Luxury Store
              conserva la información necesaria para mantener un
              historial del pedido, incluyendo los productos
              adquiridos, cantidades, precios registrados, datos de
              envío y estado del pedido.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Esta información permite consultar posteriormente las
              compras realizadas y mantener la integridad del historial
              de operaciones de la plataforma.
            </p>
          </article>

          {/* 6 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              6. Protección de la información
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Luxury Store implementa medidas técnicas y controles de
              acceso destinados a proteger la información almacenada
              y limitar el acceso a funciones que requieren
              autenticación.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Algunas áreas de la plataforma están restringidas de
              acuerdo con el tipo de usuario. Las funciones
              administrativas únicamente pueden ser utilizadas por
              cuentas autorizadas.
            </p>
          </article>

          {/* 7 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              7. Conservación de la información
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              La información podrá mantenerse mientras sea necesaria
              para conservar las cuentas de usuario, el historial de
              pedidos y los registros necesarios para el funcionamiento
              de Luxury Store.
            </p>
          </article>

          {/* 8 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              8. Responsabilidad del usuario
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              El usuario es responsable de proporcionar información
              correcta y actualizada, así como de mantener la
              confidencialidad de sus credenciales de acceso.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Recomendamos no compartir contraseñas ni información de
              acceso con terceros.
            </p>
          </article>

          {/* 9 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              9. Cambios al aviso de privacidad
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Este aviso podrá actualizarse cuando se incorporen
              nuevas funciones o cuando cambie la manera en que
              Luxury Store utiliza la información necesaria para
              proporcionar sus servicios.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              La fecha de la última actualización se mostrará al
              inicio de esta página.
            </p>
          </article>

          {/* 10 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              10. Contacto
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Para realizar preguntas o solicitudes relacionadas con
              este aviso de privacidad, puedes comunicarte con Luxury
              Store mediante nuestra sección de contacto.
            </p>

            <Link
              to="/contacto"
              className="mt-5 inline-flex rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-950 hover:bg-slate-50"
            >
              Ir a contacto
            </Link>
          </article>

          {/* TÉRMINOS */}
          <div className="border-t border-slate-200 pt-10">
            <p className="text-sm leading-6 text-slate-500">
              El uso de Luxury Store también está sujeto a nuestros{" "}
              <Link
                to="/terminos"
                className="font-medium text-slate-950 underline underline-offset-4"
              >
                Términos y condiciones
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Privacy;