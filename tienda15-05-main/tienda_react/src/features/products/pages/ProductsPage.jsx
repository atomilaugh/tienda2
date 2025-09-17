import { useCart } from '../../../context/CartContext';
import { FaShoppingCart, FaSpinner, FaExclamationCircle } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export function ProductsPage() {
  const { addToCart, products, loading, error } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.title} añadido al carrito!`, {
      position: 'bottom-right',
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'dark',
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-4xl font-extrabold mb-12 text-center text-gray-900">
        Catálogo de Productos
      </h1>

      {loading && (
        <div className="flex flex-col items-center justify-center text-gray-700 text-lg">
          <FaSpinner className="animate-spin text-4xl text-green-500 mb-4" />
          <p>Cargando productos...</p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center text-red-600 text-lg">
          <FaExclamationCircle className="text-4xl mb-4" />
          <p>Hubo un error al cargar los productos: {error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-full max-w-sm bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-64 object-cover"
              />
              <span className="absolute top-4 right-4 bg-green-500 text-white font-bold py-1 px-3 rounded-full text-sm shadow-lg">
                ${product.price}
              </span>
            </div>

            <div className="p-5 flex flex-col items-start">
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {product.title}
              </h2>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {product.description}
              </p>

              <button
                onClick={() => handleAddToCart(product)}
                className="mt-auto w-full flex items-center justify-center gap-2 bg-yellow-500 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-yellow-400 transition-colors transform hover:scale-105 shadow-md"
              >
                <FaShoppingCart />
                Añadir al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer />
    </div>
  );
}