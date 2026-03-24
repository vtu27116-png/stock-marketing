import { Link } from 'react-router-dom';
import { getStatus, getStatusColor } from '../data/productsData';
import { IndianRupee, Eye, ArrowRight } from 'lucide-react';

const ProductCard = ({ product }) => {
    const status = getStatus(product.quantity);
    const statusColor = getStatusColor(status);

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all p-5 group flex flex-col h-full relative overflow-hidden">
            {/* Image Wrapper */}
            <div className="relative aspect-square mb-6 rounded-2xl overflow-hidden bg-gray-50 group-hover:shadow-lg transition-all duration-500">
                <img
                    src={product.image || 'https://images.unsplash.com/photo-1586769852044-692d6e671f00?auto=format&fit=crop&q=80&w=400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex justify-center gap-3">
                    <Link
                        to={`/inventory/${product.id}`}
                        className="p-3 bg-white text-primary-600 rounded-xl hover:bg-primary-600 hover:text-white transition-all shadow-xl"
                        title="View Details"
                    >
                        <Eye className="w-5 h-5" />
                    </Link>
                    <Link
                        to={`/update-stock/${product.id}`}
                        className="px-5 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-xl font-bold flex items-center gap-2"
                    >
                        Update
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Quick Stock Badge */}
                <div className={`absolute top-4 left-4 inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider backdrop-blur-md border border-white/30 shadow-sm ${statusColor}`}>
                    <div className={`w-2 h-2 rounded-full mr-2 animate-pulse ${status === 'In Stock' ? 'bg-green-500' : status === 'Low Stock' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                    {status}
                </div>
            </div>

            <div className="space-y-4 flex-grow px-2">
                <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                        <span className="text-xs font-black uppercase tracking-widest text-primary-500 block">{product.category}</span>
                        <h3 className="text-lg font-black text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                    </div>
                </div>

                <div className="flex items-end justify-between gap-4 pt-2 border-t border-gray-50">
                    <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">Available</span>
                        <div className={`text-2xl font-black ${product.quantity === 0 ? 'text-red-600' : 'text-gray-900'} flex items-baseline`}>
                            {product.quantity}
                            <span className="text-xs text-gray-400 font-bold ml-1 uppercase">units</span>
                        </div>
                    </div>
                    <div className="text-right space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">Unit Price</span>
                        <div className="text-xl font-black text-gray-900 flex items-center">
                            <IndianRupee className="w-4 h-4 mr-0.5" />
                            {product.price.toFixed(2)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
