import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaSearch, FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black w-full shadow-lg">
      <div className="w-[90%] mx-auto flex items-center justify-between py-4">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-yellow-400 text-2xl md:text-3xl font-extrabold tracking-wide hover:text-yellow-300 transition-colors"
        >
          <div className="bg-yellow-400 text-black w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full font-bold">
            S
          </div>
          <span className="hidden sm:inline">SurtiCamisetas</span>
        </NavLink>

        {/* Barra de búsqueda */}
        <div className="hidden md:block relative w-full max-w-md mx-6">
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 rounded-full border border-yellow-500 bg-neutral-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Buscar camisetas, balones..."
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400" />
        </div>

        {/* Botón menú móvil */}
        <button
          className="md:hidden text-yellow-400 text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Menú desktop */}
        <nav className="hidden md:flex gap-6 text-lg">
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

      {/* Menú móvil desplegable */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-t border-gray-700">
          <div className="p-4 space-y-4 flex flex-col items-center">
            {/* Barra de búsqueda en móviles */}
            <div className="relative w-full">
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2 rounded-full border border-yellow-500 bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Buscar camisetas, balones..."
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400" />
            </div>

            {/* Links */}
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2 text-white hover:text-yellow-300 transition"
            >
              Inicio
            </NavLink>
            <NavLink
              to="/productos"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2 text-white hover:text-yellow-300 transition"
            >
              Productos
            </NavLink>
            <NavLink
              to="/carrito"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2 text-white hover:text-yellow-300 transition flex items-center justify-center gap-2"
            >
              <FaShoppingCart /> Carrito
            </NavLink>
            <NavLink
              to="/contactanos"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2 text-white hover:text-yellow-300 transition"
            >
              Contáctanos
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
