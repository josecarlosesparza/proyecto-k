import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <main className="bg-white">
      {/* ENCABEZADO */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
            Luxury Store
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Términos y condiciones
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Estos términos establecen las condiciones generales
            para el uso de Luxury Store y la realización de compras
            dentro de la plataforma.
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
              1. Aceptación de los términos
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Al acceder, navegar o utilizar Luxury Store, el usuario
              acepta los presentes términos y condiciones. Si no está
              de acuerdo con alguna de estas disposiciones, deberá
              abstenerse de utilizar la plataforma.
            </p>
          </article>

          {/* 2 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              2. Uso de la plataforma
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Luxury Store permite a los usuarios consultar productos,
              categorías, marcas, variantes y disponibilidad, así como
              agregar artículos al carrito y realizar pedidos mediante
              las funciones disponibles en el sitio.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              El usuario se compromete a utilizar la plataforma de
              manera responsable y a proporcionar información correcta
              cuando sea necesaria para completar un registro o pedido.
            </p>
          </article>

          {/* 3 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              3. Registro y cuentas de usuario
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Algunas funciones requieren que el usuario cree una
              cuenta e inicie sesión. El usuario es responsable de
              proporcionar información válida y de mantener la
              confidencialidad de sus credenciales de acceso.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Cada cuenta es personal y deberá utilizarse únicamente
              por su titular.
            </p>
          </article>

          {/* 4 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              4. Productos y disponibilidad
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Los productos publicados pueden contar con diferentes
              variantes de talla, color, precio y disponibilidad.
              Luxury Store mantiene información de inventario para
              determinar la existencia disponible al momento de
              realizar un pedido.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              La disponibilidad de un producto puede cambiar conforme
              se registren nuevas compras o se actualice el inventario.
            </p>
          </article>

          {/* 5 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              5. Precios
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Los precios mostrados en la plataforma corresponden a
              las variantes disponibles de cada producto y se
              presentan en pesos mexicanos (MXN), salvo que se
              indique expresamente lo contrario.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              El importe final del pedido será calculado utilizando
              la información registrada en el sistema al momento de
              confirmar la compra.
            </p>
          </article>

          {/* 6 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              6. Pedidos
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Para realizar un pedido, el usuario deberá iniciar
              sesión, seleccionar los productos y variantes deseados,
              indicar las cantidades correspondientes y proporcionar
              la información requerida para el envío.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Una vez registrado el pedido, el usuario podrá consultar
              su información y estado desde la sección de pedidos de
              su cuenta.
            </p>
          </article>

          {/* 7 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              7. Estados de los pedidos
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Los pedidos pueden pasar por diferentes estados durante
              su procesamiento, incluyendo pendiente, pagado, enviado,
              entregado o cancelado.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              El estado disponible en la plataforma permite al usuario
              conocer el progreso actual de su pedido.
            </p>
          </article>

          {/* 8 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              8. Envíos
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              El usuario es responsable de proporcionar correctamente
              el nombre del destinatario, teléfono, dirección, ciudad,
              estado y código postal necesarios para gestionar la
              entrega de su pedido.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Cualquier indicación adicional relacionada con la entrega
              podrá ser proporcionada durante el proceso de compra.
            </p>
          </article>

          {/* 9 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              9. Cancelaciones y devoluciones
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Las solicitudes relacionadas con cancelaciones,
              devoluciones o aclaraciones deberán ser comunicadas
              mediante los medios de contacto disponibles en Luxury
              Store e incluir, cuando corresponda, el número de pedido.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Cada solicitud podrá ser revisada de acuerdo con el
              estado del pedido y las circunstancias correspondientes.
            </p>
          </article>

          {/* 10 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              10. Privacidad y datos personales
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              La información proporcionada por los usuarios será
              utilizada para permitir el funcionamiento de la
              plataforma, administrar cuentas, procesar pedidos y
              prestar los servicios asociados.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Para conocer más sobre el tratamiento de la información,
              consulta nuestro{" "}
              <Link
                to="/privacidad"
                className="font-medium text-slate-950 underline underline-offset-4"
              >
                Aviso de privacidad
              </Link>
              .
            </p>
          </article>

          {/* 11 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              11. Modificaciones
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Luxury Store podrá actualizar estos términos y
              condiciones cuando sea necesario para reflejar cambios
              en las características, servicios o funcionamiento de
              la plataforma.
            </p>
          </article>

          {/* 12 */}
          <article>
            <h2 className="text-2xl font-semibold text-slate-950">
              12. Contacto
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Para dudas, aclaraciones o solicitudes relacionadas con
              estos términos y condiciones, el usuario puede utilizar
              los medios disponibles en nuestra sección de contacto.
            </p>

            <Link
              to="/contacto"
              className="mt-5 inline-flex rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-950 hover:bg-slate-50"
            >
              Ir a contacto
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Terms;