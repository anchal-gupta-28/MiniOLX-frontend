import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  
  const categories = ['All', 'Books', 'Electronics', 'Furniture', 'Clothing', 'Other'];
  const conditions = ['All', 'Like New', 'Good', 'Fair', 'Poor'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = 'http://localhost:5000/api/products?';
        if (category && category !== 'All') url += `category=${category}&`;
        if (condition && condition !== 'All') url += `condition=${condition}&`;
        
        const res = await axios.get(url);
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category, condition]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-8">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filters
          </h3>
          
          <div className="mb-6">
            <h4 className="font-medium text-gray-700 mb-3 text-sm">Categories</h4>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="category"
                    value={cat}
                    checked={category === cat || (cat === 'All' && !category)}
                    onChange={() => setCategory(cat === 'All' ? '' : cat)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="text-gray-600 text-sm group-hover:text-blue-600 transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 mb-3 text-sm">Condition</h4>
            <div className="space-y-2">
              {conditions.map(cond => (
                <label key={cond} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="condition"
                    value={cond}
                    checked={condition === cond || (cond === 'All' && !condition)}
                    onChange={() => setCondition(cond === 'All' ? '' : cond)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="text-gray-600 text-sm group-hover:text-blue-600 transition-colors">{cond}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recommended for you</h2>
          <span className="text-sm text-gray-500">{products.length} items found</span>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 h-72 animate-pulse border border-gray-100">
                <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
                <div className="bg-gray-200 h-4 w-3/4 rounded mb-2"></div>
                <div className="bg-gray-200 h-6 w-1/3 rounded mb-4"></div>
                <div className="bg-gray-200 h-3 w-1/2 rounded"></div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 border-dashed">
            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No items found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your filters or search terms.</p>
            <button 
              onClick={() => { setCategory(''); setCondition(''); }}
              className="mt-6 text-blue-600 font-medium hover:text-blue-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
