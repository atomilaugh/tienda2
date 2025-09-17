import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaSearch } from "react-icons/fa";

function Header() {
  return (
    <header className="bg-black w-full shadow-lg">
      <div className="w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between py-4 gap-4">
        
        {/* Logo / Nombre */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-yellow-400 text-3xl font-extrabold tracking-wide hover:text-yellow-300 transition-colors"
        >
          <div className="bg-yellow-400 text-black w-10 h-10 flex items-center justify-center rounded-full font-bold">
            S
          </div>
          <span className="hidden sm:inline">SurtiCamisetas</span>
        </NavLink>

        {/* Barra de búsqueda */}
        <div className="relative w-full max-w-md">
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 rounded-full border border-yellow-500 bg-neutral-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Buscar camisetas, balones..."
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400" />
        </div>

        {/* Menú de navegación */}
        <nav className="flex gap-6 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-yellow-400 text-black font-bold"
                  : "text-white hover:text-yellow-300"
              }`
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/productos"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-yellow-400 text-black font-bold"
                  : "text-white hover:text-yellow-300"
              }`
            }
          >
            Productos
          </NavLink>

          <NavLink
            to="/carrito"
            className={({ isActive }) =>
              `px-3 py-2 flex items-center gap-2 rounded-md transition-colors ${
                isActive
                  ? "bg-yellow-400 text-black font-bold"
                  : "text-white hover:text-yellow-300"
              }`
            }
          >
            <FaShoppingCart /> Carrito
          </NavLink>

          <NavLink
            to="/contactanos"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-yellow-400 text-black font-bold"
                  : "text-white hover:text-yellow-300"
              }`
            }
          >
            Contáctanos
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
