import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStatus, getStatusColor } from '../data/productsData';
import { IndianRupee, ArrowLeft, Trash2, Edit3, Share2, Package, Truck, Layers, Info, CheckCircle2, AlertTriangle, XCircle, ShoppingBag, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetails = () => {
    const { id } = useParams();
    const { products, transactions, deleteProduct } = useAuth();
    const navigate = useNavigate();

    const product = products.find(p => p.id === id);

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
                    <XCircle className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                    <h2 className="text-3xl font-black text-gray-900 uppercase">Product Not Found</h2>
                    <p className="text-gray-500 font-bold text-lg max-w-sm">The product you are looking for does not exist or has been removed from the system.</p>
                </div>
                <Link to="/inventory" className="px-8 py-4 bg-primary-600 text-white rounded-2xl font-black text-lg hover:bg-primary-700 transition-all flex items-center gap-3 shadow-lg shadow-primary-200">
                    <Info className="w-6 h-6" />
                    Back to Inventory
                </Link>
            </div>
        );
    }

    const status = getStatus(product.quantity);
    const statusColor = getStatusColor(status);

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(product.id);
            navigate('/inventory');
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
            <Link to="/inventory" className="inline-flex items-center gap-3 text-gray-500 hover:text-primary-600 font-black text-sm uppercase tracking-widest mb-10 transition-colors group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Inventory
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Left Side: Image */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative rounded-[3rem] overflow-hidden bg-white shadow-2xl border-4 border-white"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover aspect-square hover:scale-110 transition-transform duration-1000 ease-in-out"
                    />
                    <div className="absolute top-8 left-8">
                        <div className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-xl border border-white/30 shadow-2xl animate-pulse ${statusColor}`}>
                            {status}
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                >
                    <header className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="px-4 py-1.5 bg-primary-50 text-primary-600 text-xs font-black rounded-xl uppercase tracking-widest border border-primary-100">
                                {product.category}
                            </span>
                            <span className="text-gray-400 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
                                <Layers className="w-4 h-4" />
                                ID: PRD-{product.id}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight uppercase tracking-tight">{product.name}</h1>
                    </header>

                    <div className="grid grid-cols-2 gap-8 py-8 border-y border-gray-100">
                        <div className="space-y-1">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Market Price</span>
                            <div className="text-4xl font-black text-gray-900 flex items-center leading-none">
                                <IndianRupee className="w-8 h-8 mr-1 text-primary-600" />
                                {product.price.toFixed(2)}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stock Available</span>
                            <div className="text-4xl font-black text-indigo-600 flex items-center leading-none">
                                {product.quantity}
                                <span className="text-xs text-gray-400 font-bold ml-2 uppercase">units</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                            <Info className="w-4 h-4 text-primary-600" />
                            Description
                        </h3>
                        <p className="text-gray-500 leading-relaxed text-lg font-medium">{product.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-gray-50 rounded-3xl space-y-2 border border-white">
                            <div className="flex items-center gap-2 text-primary-600">
                                <Truck className="w-5 h-5 font-black" />
                                <span className="text-xs font-black uppercase tracking-widest">Verified Supplier</span>
                            </div>
                            <p className="text-gray-900 font-black text-lg truncate">{product.supplier}</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-3xl space-y-2 border border-white">
                            <div className="flex items-center gap-2 text-indigo-600">
                                <CheckCircle2 className="w-5 h-5 font-black" />
                                <span className="text-xs font-black uppercase tracking-widest">Last Update</span>
                            </div>
                            <p className="text-gray-900 font-black text-lg">Just Now</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-6">
                        <Link
                            to={`/update-stock/${product.id}`}
                            className="flex-1 min-w-[200px] flex items-center justify-center gap-3 px-8 py-5 bg-primary-600 text-white rounded-3xl font-black text-lg hover:bg-primary-700 shadow-2xl shadow-primary-100 transition-all transform hover:-translate-y-1 group"
                        >
                            <PlusCircle className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
                            Update Stock
                        </Link>
                        <Link
                            to={`/edit-product/${product.id}`}
                            className="px-8 py-5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-3xl font-black text-lg hover:bg-indigo-100 transition-all flex items-center justify-center gap-3 group"
                        >
                            <Edit3 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            Edit Meta
                        </Link>
                        <button
                            onClick={handleDelete}
                            className="px-8 py-5 bg-red-50 text-red-600 border border-red-100 rounded-3xl font-black text-lg hover:bg-red-100 transition-all flex items-center justify-center gap-3 group"
                        >
                            <Trash2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            Delete
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Product History Section */}
            <section className="mt-20 space-y-10">
                <div className="flex items-center justify-between border-b-4 border-gray-100 pb-8">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none uppercase">Item <span className="text-primary-600">History</span></h2>
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Localized ledger for this product</p>
                    </div>
                    <div className="p-4 bg-gray-50 text-gray-400 rounded-2xl">
                        <Package className="w-6 h-6" />
                    </div>
                </div>

                <div className="space-y-6">
                    {(() => {
                        const productTransactions = transactions.filter(t => t.productId === product.id);

                        if (productTransactions.length > 0) {
                            return productTransactions.map((t, idx) => (
                                <motion.div 
                                    key={t.id || idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8 group"
                                >
                                    <div className="flex items-center gap-8">
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${t.type === 'PURCHASE' ? 'bg-green-100 text-green-600 shadow-green-50' : 'bg-red-100 text-red-600 shadow-red-50'}`}>
                                            {t.type === 'PURCHASE' ? <TrendingUp className="w-8 h-8" /> : <TrendingDown className="w-8 h-8" />}
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Operation Logged</span>
                                            <h4 className="text-xl font-black text-gray-900 group-hover:text-primary-600 transition-colors uppercase tracking-tight">
                                                {t.type === 'PURCHASE' ? 'Inward Stocking' : 'Outward Distribution'}
                                            </h4>
                                            <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {new Date(t.timestamp).toLocaleDateString()}</span>
                                                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-12 border-t md:border-t-0 pt-6 md:pt-0 border-gray-50">
                                        <div className="text-left md:text-right">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Variation</span>
                                            <div className={`text-2xl font-black ${t.type === 'PURCHASE' ? 'text-green-600' : 'text-red-600'}`}>
                                                {t.type === 'PURCHASE' ? '+' : '-'}{t.delta} Units
                                            </div>
                                        </div>
                                        <div className="text-right border-l border-gray-100 pl-12">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Closing Balance</span>
                                            <div className="text-2xl font-black text-gray-900">
                                                {t.newQuantity}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ));
                        } else {
                            return (
                                <div className="py-20 flex flex-col items-center text-center space-y-6 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-200">
                                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                                        <History className="w-10 h-10" />
                                    </div>
                                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">No localized operations logged for this item</p>
                                </div>
                            );
                        }
                    })()}
                </div>
            </section>

            {/* Floating Update Button (Mobile/UX) */}
            <Link
                to={`/update-stock/${product.id}`}
                className="fixed bottom-10 right-10 w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(99,102,241,0.5)] lg:hidden z-40 hover:scale-110 transition-transform"
            >
                <PlusCircle className="w-10 h-10" />
            </Link>
        </div>
    );
};

export default ProductDetails;
