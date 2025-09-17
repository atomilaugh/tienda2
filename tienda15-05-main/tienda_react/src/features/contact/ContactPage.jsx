import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaUser, FaEnvelope, FaPen, FaPaperPlane, FaSpinner } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function ContactPage() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm("service_cbnio14", "template_pnmnbzk", form.current, {
        publicKey: "Ito1uYNjKEbQUf4W3",
      })
      .then(
        () => {
          toast.success("¡Mensaje enviado con éxito!", {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
          form.current.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          toast.error("Hubo un error al enviar el mensaje. Intenta de nuevo.", {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="flex flex-col items-center text-center w-full min-h-screen bg-gray-950 text-white p-8">
      <section className="w-full py-16 flex-grow flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-green-400 drop-shadow-lg">
          Contáctanos <span className="text-white"></span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-12 text-gray-400">
          ¿Tienes alguna pregunta, sugerencia o necesitas ayuda? Estamos aquí para escucharte.
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="w-full max-w-xl p-8 bg-gray-900 rounded-3xl shadow-2xl border border-gray-800"
        >
          {/* Nombre */}
          <div className="mb-6 relative">
            <label
              htmlFor="user_name"
              className="block text-left text-gray-300 font-semibold mb-2"
            >
              Nombre
            </label>
            <div className="relative">
              <input
                type="text"
                id="user_name"
                name="user_name"
                placeholder="Ej: Juan Pérez"
                className="w-full px-4 py-3 pl-10 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400"
                required
              />
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Correo */}
          <div className="mb-6 relative">
            <label
              htmlFor="user_email"
              className="block text-left text-gray-300 font-semibold mb-2"
            >
              Correo Electrónico
            </label>
            <div className="relative">
              <input
                type="email"
                id="user_email"
                name="user_email"
                placeholder="ejemplo@correo.com"
                className="w-full px-4 py-3 pl-10 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400"
                required
              />
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Mensaje */}
          <div className="mb-8 relative">
            <label
              htmlFor="message"
              className="block text-left text-gray-300 font-semibold mb-2"
            >
              Mensaje
            </label>
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Escribe tu mensaje aquí..."
                className="w-full px-4 py-3 pl-10 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400"
                required
              ></textarea>
              <FaPen className="absolute left-3 top-4 text-gray-400" />
            </div>
          </div>

          {/* Botón */}
          <button
            type="submit"
            disabled={isSending}
            className={`w-full flex items-center justify-center gap-3 py-3 rounded-lg font-bold shadow-xl transition ${
              isSending
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-green-700 to-green-500 text-white hover:from-green-600 hover:to-green-400"
            }`}
          >
            {isSending ? (
              <>
                <FaSpinner className="animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <FaPaperPlane />
                Enviar Mensaje
              </>
            )}
          </button>
        </form>
      </section>
      <ToastContainer />
    </div>
  );
}

export default ContactPage;