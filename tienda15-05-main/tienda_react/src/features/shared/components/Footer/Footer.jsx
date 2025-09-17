function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400 py-10 w-full border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Información de la Tienda */}
        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
            🛍️ SportStore
          </h3>
          <p className="text-sm leading-relaxed">
            &copy; {currentYear} Todos los derechos reservados.
            <br />
            Proyecto desarrollado con fines formativos.
          </p>
        </div>

        {/* Enlaces Rápidos */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Enlaces Rápidos</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="mailto:contacto@tienda.com"
                className="hover:text-yellow-400 transition-colors"
              >
                📧 Contacto
              </a>
            </li>
            <li>
              <a
                href="/terminos"
                className="hover:text-yellow-400 transition-colors"
              >
                📜 Términos y Condiciones
              </a>
            </li>
            <li>
              <a
                href="/privacidad"
                className="hover:text-yellow-400 transition-colors"
              >
                🔒 Política de Privacidad
              </a>
            </li>
          </ul>
        </div>

        {/* Redes Sociales */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Síguenos</h3>
          <div className="flex space-x-6 text-2xl">
            <a
              href="https://github.com/tu-usuario"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-yellow-400 transition-colors"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://linkedin.com/in/tu-usuario"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-yellow-400 transition-colors"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Créditos */}
      <div className="mt-10 pt-4 border-t border-gray-800 text-center text-xs text-gray-500">
        <p>💻 Desarrollado por <span className="text-yellow-400">Andres Ruiz</span></p>
      </div>
    </footer>
  );
}

export default Footer;
