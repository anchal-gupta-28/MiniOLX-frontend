import { Link } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const ProductCard = ({ product }) => {
  const imageUrl = product.images && product.images.length > 0 
    ? `http://localhost:5001${product.images[0]}` 
    : 'https://placehold.co/400x300/e2e8f0/64748b?text=No+Image';

  return (
    <Link to={`/product/${product._id}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 h-full flex flex-col flex-grow">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img 
            src={imageUrl} 
            alt={product.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-semibold text-gray-700 shadow-sm">
            {product.condition}
          </div>
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
              {product.title}
            </h3>
          </div>
          
          <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            ${product.price}
          </p>
          
          <div className="flex-grow"></div>
          
          <div className="flex flex-col gap-2 pt-4 border-t border-gray-50 text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span className="truncate">{product.location || (product.sellerId && product.sellerId.location) || 'Campus'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>{formatDistanceToNow(new Date(product.createdAt), { addSuffix: true })}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
