import { NavLink } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

function LandingPage() {
  const { products, loading, error } = useCart();

  return (
    <div className="flex flex-col items-center text-center w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Hero */}
      <section
        className="relative w-full h-[80vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/b6/c1/87/b6c187a41f26ce3a29012f271ab820e2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-gray-900/80 to-black/90"></div>
        <div className="relative z-10 text-white max-w-2xl px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg animate-pulse">
            Bienvenido a nuestra{" "}
            <span className="text-yellow-400">Tienda</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-300 drop-shadow">
            En nuestra tienda podrás encontrar todo tipo de prendas únicas y
            deportivas.
          </p>
          <NavLink
            to="/productos"
            className="inline-flex items-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-yellow-300 hover:scale-105 transition-transform"
          >
            <span>Ver productos</span>
          </NavLink>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="py-20 px-6 w-full max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl shadow-2xl border border-gray-700 p-10">
          <h2 className="text-4xl font-extrabold mb-12 text-yellow-400 text-center drop-shadow-lg animate-bounce">
            Productos Destacados
          </h2>

          {loading && (
            <p className="text-center text-yellow-400 bg-black px-4 py-2 rounded-lg shadow inline-block animate-pulse">
              Cargando productos...
            </p>
          )}

          {error && (
            <p className="text-center text-red-500 bg-black px-4 py-2 rounded-lg shadow inline-block">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {products.slice(0, 3).map((producto) => (
              <div
                key={producto.id}
                className="bg-black text-white shadow-lg rounded-2xl overflow-hidden hover:shadow-yellow-400/30 hover:-translate-y-2 hover:scale-105 transform transition border border-gray-700 group flex flex-col"
              >
                <div className="overflow-hidden flex justify-center items-center p-4">
                  <img
                    src={producto.image}
                    alt={producto.title}
                    className="w-full h-48 object-cover rounded-xl shadow-md group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-left flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2 drop-shadow">
                    {producto.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1">
                    {producto.description.slice(0, 70)}...
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-yellow-400 font-bold text-lg drop-shadow">
                      ${producto.price}
                    </p>
                    <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-2 px-4 rounded-xl shadow transition">
                      Comprar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
