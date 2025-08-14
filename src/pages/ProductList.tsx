
import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import type { Product } from '../types';
import { useNavigate } from 'react-router-dom';
import { fetchProducts } from '../api/product';
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function ProductList() {
  const { token, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      fetchProducts()
        .then(setProducts)
        .catch(() => setError('Failed to load products.'));
    }
  }, [token]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

 
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  return (
    <main className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Product List</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
  {currentProducts.map((product) => (
    <div
      key={product.Id}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      <div className="h-48 w-full overflow-hidden">
        <img
          src={`${BASE_URL}/api/Item/GetItemImage?img=${product.ImagePath}`}
          alt={product.ItemName}
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{product.ItemName}</h2>
          <p className="text-gray-600 text-sm">SKU: {product.SKU}</p>
        </div>
        <div>
          <p className="text-green-600 font-bold text-lg">Rs. {product.SellingPrice.toLocaleString()}</p>
          <p className="text-gray-500 text-sm">Stock: {product.OpeningStock}</p>
          <p className="text-gray-500 text-sm">Category: {product.Category}</p>
        </div>
      </div>
    </div>
  ))}
</div>


      
      <div className="flex justify-center mt-8 space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded border ${
              currentPage === page
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </main>
  );
}
