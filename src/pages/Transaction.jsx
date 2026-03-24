import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { IndianRupee, ArrowLeft, ArrowUpRight, ArrowDownRight, Package, Search, ShoppingCart, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Transaction = () => {
    const { products, addTransaction, updateProductStock } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [type, setType] = useState('SALE'); // SALE or PURCHASE
    const [quantity, setQuantity] = useState(0);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!selectedProduct) return setError('Please select a product first');
        if (quantity <= 0) return setError('Quantity must be greater than zero');

        if (type === 'SALE' && selectedProduct.quantity < quantity) {
            return setError(`Insufficient stock. Only ${selectedProduct.quantity} units available.`);
        }

        setLoading(true);

        const newQuantity = type === 'PURCHASE' ?
            selectedProduct.quantity + quantity :
            selectedProduct.quantity - quantity;

        updateProductStock(selectedProduct.id, newQuantity, selectedProduct.price);

        addTransaction({
            productId: selectedProduct.id,
            productName: selectedProduct.name,
            type: type,
            delta: quantity,
            oldQuantity: selectedProduct.quantity,
            newQuantity: newQuantity,
            oldPrice: selectedProduct.price,
            newPrice: selectedProduct.price,
            totalValue: quantity * selectedProduct.price
        });

        setLoading(false);
        setSuccess(true);

        // Reset after success
        setTimeout(() => {
            setSuccess(false);
            setQuantity(0);
            setSelectedProduct(null);
            setSearchTerm('');
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 pb-20">
            <header className="text-center space-y-4 mb-12">
                <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tight">Stock <span className="text-primary-600">Movement</span></h1>
                <p className="text-gray-500 font-bold">Log sales and purchases to track your inventory flow.</p>
            </header>

            <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Left: Product Selection */}
                    <div className="p-8 md:p-12 bg-gray-50/50 border-r border-gray-100 flex flex-col">
                        <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Package className="w-5 h-5 text-primary-600" />
                            1. Select Product
                        </h3>

                        <div className="relative mb-6">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary-500 font-bold"
                            />
                        </div>

                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredProducts.map(p => (
                                <button
                                    key={p.id}
                                    onClick={() => setSelectedProduct(p)}
                                    className={`w-full text-left p-4 rounded-2xl transition-all border-2 flex items-center justify-between group ${selectedProduct?.id === p.id ? 'bg-primary-600 border-primary-600 text-white shadow-xl shadow-primary-100' : 'bg-white border-transparent hover:border-primary-200 hover:shadow-lg hover:-translate-y-1'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <img src={p.image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                                        <div>
                                            <h4 className="font-extrabold uppercase tracking-tight text-sm leading-none mb-1">{p.name}</h4>
                                            <p className={`text-[10px] font-black uppercase tracking-widest ${selectedProduct?.id === p.id ? 'text-primary-100' : 'text-gray-400'}`}>{p.quantity} Units</p>
                                        </div>
                                    </div>
                                    {selectedProduct?.id === p.id && <CheckCircle2 className="w-5 h-5" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Action Form */}
                    <div className="p-8 md:p-12 space-y-8 flex flex-col justify-center">
                        <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5 text-indigo-600" />
                            2. Transaction Details
                        </h3>

                        <AnimatePresence>
                            {error && (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 text-sm font-bold flex items-center gap-2">
                                    <AlertCircle className="w-6 h-6 flex-shrink-0" />
                                    {error}
                                </motion.div>
                            )}
                            {success && (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="p-4 bg-green-50 text-green-600 rounded-2xl border border-green-100 text-sm font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                                    Transaction logged successfully!
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setType('SALE')}
                                    className={`py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all border-2 ${type === 'SALE' ? 'bg-red-600 text-white border-red-600 shadow-xl shadow-red-100' : 'bg-white text-gray-400 border-gray-100 hover:border-red-200 hover:text-red-500'}`}
                                >
                                    <ArrowDownRight className="w-5 h-5" />
                                    Stock Out
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setType('PURCHASE')}
                                    className={`py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all border-2 ${type === 'PURCHASE' ? 'bg-green-600 text-white border-green-600 shadow-xl shadow-green-100' : 'bg-white text-gray-400 border-gray-100 hover:border-green-200 hover:text-green-500'}`}
                                >
                                    <ArrowUpRight className="w-5 h-5" />
                                    Stock In
                                </button>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Quantity</label>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                                    className="w-full px-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl focus:outline-none font-black text-3xl transition-all"
                                    placeholder="0"
                                    required
                                />
                            </div>

                            {selectedProduct && (
                                <div className="p-6 bg-primary-50 rounded-2xl space-y-2 border border-primary-100">
                                    <span className="text-[10px] font-black text-primary-400 uppercase tracking-widest block">Total Estimated Value</span>
                                    <div className="text-3xl font-black text-primary-700 flex items-center">
                                        <IndianRupee className="w-6 h-6 mr-1" />
                                        {(quantity * selectedProduct.price).toFixed(2)}
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading || !selectedProduct}
                                className="w-full bg-gray-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-black transition-all flex items-center justify-center gap-4 disabled:opacity-30 disabled:cursor-not-allowed group uppercase tracking-widest"
                            >
                                {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : 'Log Transaction'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Transaction;
