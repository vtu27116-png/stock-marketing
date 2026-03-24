import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IndianRupee, ArrowLeft, PackagePlus, PackageMinus, Save, Info, AlertTriangle, TrendingUp, TrendingDown, Layers, Box, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UpdateStock = () => {
    const { id } = useParams();
    const { products, updateProductStock, addTransaction } = useAuth();
    const navigate = useNavigate();

    const product = products.find(p => p.id === id);

    const [quantityChange, setQuantityChange] = useState(0);
    const [newPrice, setNewPrice] = useState(product?.price || 0);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (product) {
            setNewPrice(product.price);
        }
    }, [product]);

    if (!product) return null;

    const currentStock = product.quantity;
    const projectedStock = currentStock + quantityChange;

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (projectedStock < 0) {
            return setError('Stock quantity cannot be less than zero.');
        }

        if (quantityChange === 0 && newPrice === product.price) {
            return setError('No changes detected to update.');
        }

        // Update stock
        updateProductStock(product.id, projectedStock, newPrice);

        // Log transaction
        addTransaction({
            productId: product.id,
            productName: product.name,
            type: quantityChange > 0 ? 'PURCHASE' : 'SALE',
            delta: Math.abs(quantityChange),
            oldQuantity: currentStock,
            newQuantity: projectedStock,
            oldPrice: product.price,
            newPrice: newPrice,
            totalValue: Math.abs(quantityChange) * newPrice
        });

        setSuccess(true);
        setTimeout(() => {
            navigate('/inventory');
        }, 1500);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
            <Link to={`/inventory/${product.id}`} className="inline-flex items-center gap-3 text-gray-500 hover:text-primary-600 font-black text-sm uppercase tracking-widest mb-10 transition-colors group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Product
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Left Side: Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 flex flex-col items-center text-center space-y-8 h-full"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-50 text-indigo-700 rounded-full font-black text-[10px] uppercase tracking-widest border border-indigo-100 mb-2">
                        Inventory Snapshot
                    </div>

                    <div className="w-48 h-48 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                        <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-gray-900 leading-tight uppercase tracking-tight">{product.name}</h2>
                        <div className="flex items-center justify-center gap-4">
                            <span className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 rounded-xl text-xs font-black text-gray-600 uppercase tracking-widest">
                                <Layers className="w-4 h-4" />
                                {product.category}
                            </span>
                            <span className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 rounded-xl text-xs font-black text-gray-600 uppercase tracking-widest">
                                <Truck className="w-4 h-4" />
                                {product.supplier}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 w-full pt-8 border-t border-gray-50">
                        <div className="space-y-2">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Current Stock</span>
                            <div className="text-4xl font-black text-gray-900">{currentStock}</div>
                        </div>
                        <div className="space-y-2">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stock Unit</span>
                            <div className="text-4xl font-black text-gray-900 flex items-center justify-center">
                                <Box className="w-8 h-8 text-primary-600 mr-2" />
                                PCS
                            </div>
                        </div>
                    </div>

                    <div className="w-full bg-primary-600/5 rounded-3xl p-8 border border-primary-100/50 mt-auto">
                        <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest block mb-1">Projected Stock Level</span>
                        <div className="text-5xl font-black text-primary-600 flex items-center justify-center">
                            <span className="animate-pulse">{projectedStock}</span>
                            <span className="text-xs text-primary-400 ml-2 uppercase font-bold">Total Units</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-gray-100 space-y-10"
                >
                    <header className="space-y-4">
                        <h2 className="text-4xl font-black text-gray-900 tracking-tight uppercase leading-none">Update <span className="text-primary-600 font-black">Control</span></h2>
                        <p className="text-gray-500 font-bold leading-relaxed text-lg">Modify product inventory logs and update market pricing instantaneously.</p>
                    </header>

                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-5 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-bold shadow-lg shadow-red-100"
                            >
                                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-5 bg-green-50 border border-green-100 text-green-600 rounded-2xl flex items-center gap-3 text-sm font-bold shadow-lg shadow-green-100"
                            >
                                <Save className="w-6 h-6 flex-shrink-0" />
                                Inventory updated successfully! Redirecting...
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-4">
                            <label className="text-sm font-black text-gray-700 uppercase tracking-[0.1em] block ml-1 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-primary-600" />
                                Inventory Adjustment
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setQuantityChange(prev => Math.max(prev - 10, -currentStock))}
                                    className="flex items-center justify-center gap-3 py-6 bg-red-50 text-red-600 rounded-2xl font-black text-lg hover:bg-red-100 transition-all border border-red-100 transform active:scale-95 group"
                                >
                                    <PackageMinus className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                    -10 Units
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setQuantityChange(prev => prev + 10)}
                                    className="flex items-center justify-center gap-3 py-6 bg-green-50 text-green-600 rounded-2xl font-black text-lg hover:bg-green-100 transition-all border border-green-100 transform active:scale-95 group"
                                >
                                    <PackagePlus className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                    +10 Units
                                </button>
                            </div>
                            <div className="relative group overflow-hidden rounded-2xl shadow-inner bg-gray-50 border-2 border-transparent focus-within:border-primary-500 focus-within:bg-white transition-all">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-400 group-focus-within:text-primary-600">
                                    {quantityChange >= 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6 text-red-500" />}
                                </div>
                                <input
                                    type="number"
                                    value={quantityChange}
                                    onChange={(e) => setQuantityChange(parseInt(e.target.value) || 0)}
                                    className="w-full pl-16 pr-6 py-6 bg-transparent focus:outline-none font-black text-2xl placeholder:text-gray-300"
                                    placeholder="Enter custom adjustment quantity..."
                                    required
                                />
                            </div>
                            <div className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                                <Info className="w-4 h-4" />
                                Use negative values for stock exit (sales)
                            </div>
                        </div>

                        <div className="space-y-4 pt-4">
                            <label className="text-sm font-black text-gray-700 uppercase tracking-[0.1em] block ml-1 flex items-center gap-2">
                                <IndianRupee className="w-4 h-4 text-primary-600" />
                                Updated Pricing (Optional)
                            </label>
                            <div className="relative group overflow-hidden rounded-2xl shadow-inner bg-gray-50 border-2 border-transparent focus-within:border-primary-500 focus-within:bg-white transition-all">
                                <IndianRupee className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-primary-600" />
                                <input
                                    type="number"
                                    step="0.01"
                                    value={newPrice}
                                    onChange={(e) => setNewPrice(parseFloat(e.target.value) || 0)}
                                    className="w-full pl-16 pr-6 py-6 bg-transparent focus:outline-none font-black text-2xl placeholder:text-gray-300"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary-600 text-white py-6 rounded-3xl font-black text-xl hover:bg-primary-700 shadow-2xl shadow-primary-200 transition-all flex items-center justify-center gap-4 transform active:scale-[0.98]"
                        >
                            <Save className="w-7 h-7" />
                            Commit Updates
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default UpdateStock;
