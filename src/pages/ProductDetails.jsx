import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { MapPin, Clock, ShieldAlert, MessageCircle, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
        if (res.data.images?.length > 0) {
          setMainImage(`http://localhost:5000${res.data.images[0]}`);
        }
        
        // Fetch similar items
        const simRes = await axios.get(`http://localhost:5000/api/products?category=${res.data.category}`);
        setSimilar(simRes.data.filter(p => p._id !== id).slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center py-20 animate-pulse text-gray-500">Loading details...</div>;
  if (!product) return <div className="text-center py-20 text-red-500">Product not found</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Images */}
          <div className="w-full md:w-1/2 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-gray-100">
              {mainImage ? (
                <img src={mainImage} className="w-full h-full object-cover" alt={product.title} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image provided</div>
              )}
            </div>
            
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => {
                  const url = `http://localhost:5000${img}`;
                  return (
                    <button 
                      key={idx} 
                      onClick={() => setMainImage(url)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${mainImage === url ? 'border-blue-500 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <img src={url} className="w-full h-full object-cover" alt="thumbnail" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 flex flex-col">
            <div className="mb-2 flex items-center justify-between">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.category}
              </span>
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <Clock className="w-4 h-4" /> 
                {formatDistanceToNow(new Date(product.createdAt), { addSuffix: true })}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
            <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              ${product.price}
            </p>

            <div className="bg-gray-50 rounded-2xl p-5 mb-8 border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Seller Details</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {product.sellerId?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{product.sellerId?.name || 'Unknown User'}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {product.location}
                  </p>
                </div>
              </div>

              {user?._id !== product.sellerId?._id ? (
                <button className="mt-5 w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat with Seller
                </button>
              ) : (
                 <div className="mt-5 text-center text-sm font-medium text-blue-600 bg-blue-50 py-2 rounded-lg">This is your listing</div>
              )}
            </div>

            <div className="mb-8 flex-grow">
              <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-2 border-gray-100">Description</h3>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="flex justify-between items-center bg-red-50 p-4 rounded-xl border border-red-100">
              <p className="text-sm text-red-800 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                Never pay in advance. Meet in a public campus area.
              </p>
            </div>

          </div>
        </div>
      </div>
      
      {similar.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Items</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similar.map(p => (
              <Link key={p._id} to={`/product/${p._id}`} className="block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all">
                  <div className="aspect-[4/3] bg-gray-100">
                     <img src={`http://localhost:5000${p.images[0]}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3">
                     <h4 className="font-semibold text-gray-900 truncate">{p.title}</h4>
                     <p className="text-blue-600 font-bold">${p.price}</p>
                  </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
