import { useCart } from "../../../context/CartContext";
import { FaTrash, FaSadTear, FaCheckCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const handleClearCart = () => {
    clearCart();
    toast.info("Carrito vaciado exitosamente.", {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  // total general sumando cantidades
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-extrabold mb-8 text-center drop-shadow-lg">
        <span className="text-yellow-400">🛒</span> Tu Carrito de Compras
      </h1>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 p-8">
          <FaSadTear className="text-6xl text-gray-200 mb-4" />
          <p className="text-xl text-gray-400 mb-6">
            El carrito está vacío. ¡Añade algunos productos!
          </p>
          <NavLink
            to="/productos"
            className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold text-lg shadow-xl hover:bg-yellow-200 transition-colors"
          >
            Ver productos
          </NavLink>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-800 rounded-3xl p-6 md:p-10 shadow-2xl">
            <div className="space-y-6">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row items-center bg-gray-900 rounded-2xl shadow-lg p-4 transition-transform duration-200 hover:scale-[1.02]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-xl border-2 border-gray-700 mr-0 md:mr-6 mb-4 md:mb-0"
                  />
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="font-bold text-lg text-white">
                      {item.title}
                    </h2>
                    <p className="text-gray-400 text-sm">
                      {item.description.substring(0, 100)}...
                    </p>
                    <p className="text-yellow-400 font-semibold mt-1">
                      Cantidad: {item.quantity}
                    </p>
                    <p className="text-green-400 text-2xl font-bold mt-2">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:bg-red-700 transition-colors mt-4 md:mt-0"
                  >
                    <FaTrash />
                    Eliminar
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <h2 className="text-3xl font-bold text-gray-200">
                  Total del Pedido:{" "}
                  <span className="text-yellow-400">${total.toFixed(2)}</span>
                </h2>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                <button
                  onClick={handleClearCart}
                  className="flex-1 w-full bg-red-600 text-white py-3 rounded-full font-bold shadow hover:bg-red-700 transition"
                >
                  Vaciar Carrito
                </button>
                <button className="flex-1 w-full flex items-center justify-center gap-2 bg-green-500 text-gray-900 py-3 rounded-full font-bold shadow hover:bg-green-400 transition">
                  <FaCheckCircle />
                  Finalizar compra
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
}
