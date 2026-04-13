import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Settings, Package, Heart, MessageSquare, Trash2 } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('listings');
  const [myListings, setMyListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (activeTab === 'listings') {
      const fetchMyListings = async () => {
        setLoading(true);
        try {
          const res = await axios.get(`http://localhost:5000/api/products?sellerId=${user._id}`);
          setMyListings(res.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchMyListings();
    } else {
      setLoading(false);
    }
  }, [user, navigate, activeTab]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`http://localhost:5000/api/products/${id}`, config);
        setMyListings(myListings.filter(p => p._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete listing.');
      }
    }
  };

  if (!user) return null;

  return (
    <div className="flex flex-col md:flex-row gap-8 min-h-[70vh]">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-shrink-0 h-fit">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-md uppercase">
            {user.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 line-clamp-1">{user.name}</h3>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('listings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${activeTab === 'listings' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Package className="w-5 h-5" /> My Listings
          </button>
          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${activeTab === 'messages' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <MessageSquare className="w-5 h-5" /> Messages
          </button>
          <button 
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${activeTab === 'wishlist' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Heart className="w-5 h-5" /> Wishlist
          </button>
          <button 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium text-gray-600 hover:bg-gray-50 mt-8"
          >
            <Settings className="w-5 h-5" /> Settings
          </button>
        </nav>
      </div>

      {/* Main Area */}
      <div className="flex-1 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        {activeTab === 'listings' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">My Listings</h2>
              <Link to="/add-product" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                Add New
              </Link>
            </div>

            {loading ? (
              <div className="animate-pulse space-y-4">
                 {[1,2].map(i => <div key={i} className="h-24 bg-gray-100 rounded-2xl w-full"></div>)}
              </div>
            ) : myListings.length > 0 ? (
              <div className="space-y-4">
                {myListings.map(product => (
                  <div key={product._id} className="flex flex-col sm:flex-row gap-4 items-center p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
                    <img 
                      src={product.images && product.images.length > 0 ? `http://localhost:5000${product.images[0]}` : 'https://placehold.co/100x100/e2e8f0/64748b'} 
                      className="w-20 h-20 rounded-xl object-cover"
                      alt={product.title}
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <Link to={`/product/${product._id}`} className="font-bold text-gray-900 hover:text-blue-600 transition-colors">
                        {product.title}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">${product.price}</p>
                      <span className="inline-block mt-2 text-xs bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full font-medium">
                        {product.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                       <button 
                         onClick={() => handleDelete(product._id)}
                         className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                       >
                         <Trash2 className="w-5 h-5" />
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
                <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No listings yet</h3>
                <p className="text-gray-500 mt-1">Start selling items to your campus community.</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'messages' && (
          <div className="text-center py-20">
             <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
             <h2 className="text-xl font-bold text-gray-900">Messages Coming Soon</h2>
             <p className="text-gray-500 mt-2">Real-time Socket.io integration will appear here under a unified inbox.</p>
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="text-center py-20">
             <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
             <h2 className="text-xl font-bold text-gray-900">Your Wishlist is Empty</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
