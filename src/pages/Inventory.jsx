import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getStatus, getStatusColor } from '../data/productsData';
import { Search, Filter, IndianRupee, Eye, ArrowRight, Grid, List, ChevronRight, PackageCheck, AlertCircle, FileDown, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Inventory = () => {
    const { products, deleteProduct } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [viewType, setViewType] = useState('grid'); // grid or list

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const handleExport = () => {
        const headers = ['ID', 'Name', 'Category', 'Quantity', 'Price', 'Supplier'];
        const csvData = filteredProducts.map(p => [p.id, p.name, p.category, p.quantity, p.price, p.supplier].join(','));
        const csvContent = [headers.join(','), ...csvData].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `inventory_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDelete = (id, name) => {
        if (window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
            deleteProduct(id);
        }
    };

    return (
        <div className="space-y-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
            <header className="flex flex-col md:flex-row md:items-end justify-between items-center text-center md:text-left gap-8">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border border-indigo-100 mb-2">
                        Warehouse Live Control
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">System <span className="text-primary-600">Inventory</span></h1>
                    <p className="text-gray-500 font-bold max-w-xl text-lg">Manage all your products, monitor stock levels, and coordinate logistics in one dashboard.</p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={handleExport}
                        className="hidden sm:flex items-center gap-2 px-6 py-4 bg-white border border-gray-100 text-gray-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-50 hover:text-primary-600 transition-all shadow-lg"
                    >
                        <FileDown className="w-5 h-5" />
                        Export CSV
                    </button>

                    <div className="bg-white p-2 rounded-2xl shadow-xl flex gap-2 border border-gray-100">
                        <button
                            onClick={() => setViewType('grid')}
                            className={`p-3 rounded-xl transition-all ${viewType === 'grid' ? 'bg-primary-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
                        >
                            <Grid className="w-6 h-6" />
                        </button>
                        <button
                            onClick={() => setViewType('list')}
                            className={`p-3 rounded-xl transition-all ${viewType === 'list' ? 'bg-primary-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
                        >
                            <List className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Filters & Search */}
            <section className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                    <div className="lg:col-span-2 relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search products by name or category..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl focus:outline-none font-bold transition-all shadow-inner"
                        />
                    </div>

                    <div className="relative group">
                        <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors pointer-events-none" />
                        <select
                            className="w-full pl-14 pr-10 py-4 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl focus:outline-none font-bold appearance-none transition-all cursor-pointer shadow-inner"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="text-right">
                        <Link
                            to="/dashboard"
                            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-black text-lg group transition-all"
                        >
                            System Overview
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Results */}
            <motion.div layout>
                {filteredProducts.length > 0 ? (
                    viewType === 'grid' ? (
                        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            <AnimatePresence>
                                {filteredProducts.map(product => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <InventoryItem product={product} onDelete={() => handleDelete(product.id, product.name)} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50/50 border-b border-gray-100">
                                        <tr>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Product</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Category</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Inventory Status</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-right">Price/Qty</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {filteredProducts.map(product => {
                                            const status = getStatus(product.quantity);
                                            const statusColor = getStatusColor(status);
                                            return (
                                                <tr key={product.id} className="hover:bg-primary-50/40 transition-colors group">
                                                    <td className="px-8 py-6">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md flex-shrink-0 border border-gray-100 bg-gray-50">
                                                                <img src={product.image || 'https://images.unsplash.com/photo-1586769852044-692d6e671f00?auto=format&fit=crop&q=80&w=400'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.name} />
                                                            </div>
                                                            <div className="space-y-1">
                                                                <span className="text-lg font-black text-gray-900 group-hover:text-primary-600 transition-colors uppercase tracking-tight">{product.name}</span>
                                                                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest">{product.supplier}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <span className="px-4 py-1.5 bg-gray-100 rounded-lg text-xs font-black text-gray-600 uppercase tracking-widest">{product.category}</span>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${statusColor}`}>
                                                            <div className="w-2 h-2 rounded-full mr-2 bg-current" />
                                                            {status}
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6 text-right">
                                                        <div className="space-y-0.5">
                                                            <div className="text-lg font-black text-gray-900 flex items-center justify-end">
                                                                <IndianRupee className="w-4 h-4 mr-0.5" />
                                                                {product.price.toFixed(2)}
                                                            </div>
                                                            <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{product.quantity} UNITS</div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <Link to={`/inventory/${product.id}`} className="p-3 bg-white text-gray-600 rounded-xl hover:text-primary-600 border border-gray-100 shadow-sm transition-all"><Eye className="w-5 h-5" /></Link>
                                                            <Link to={`/update-stock/${product.id}`} className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 shadow-lg shadow-primary-200 transition-all font-bold">Update</Link>
                                                            <button onClick={() => handleDelete(product.id, product.name)} className="p-3 bg-white text-red-400 rounded-xl hover:text-red-600 border border-gray-100 shadow-sm transition-all"><Trash2 className="w-5 h-5" /></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )
                ) : (
                    <div className="py-32 flex flex-col items-center text-center space-y-6 bg-white rounded-[3rem] shadow-xl border border-gray-100">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                            <PackageCheck className="w-12 h-12" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tight">No products found</h3>
                            <p className="text-gray-500 font-bold text-lg max-w-sm">We couldn't find any products matching your search criteria.</p>
                        </div>
                        <button
                            onClick={() => { setSearchTerm(''); setCategoryFilter('All'); }}
                            className="px-8 py-3 bg-primary-600 text-white rounded-2xl font-black text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

const InventoryItem = ({ product, onDelete }) => {
    const status = getStatus(product.quantity);
    const statusColor = getStatusColor(status);

    return (
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl p-5 group flex flex-col h-full hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
            <div className="relative aspect-[4/5] mb-6 rounded-2xl overflow-hidden bg-gray-50 group-hover:shadow-2xl transition-all duration-700">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-wrap justify-center gap-2">
                    <Link
                        to={`/inventory/${product.id}`}
                        className="px-4 py-2.5 bg-white text-gray-900 rounded-xl hover:bg-primary-600 hover:text-white transition-all shadow-2xl font-black text-[10px] uppercase flex items-center gap-1.5"
                    >
                        Details
                    </Link>
                    <Link
                        to={`/update-stock/${product.id}`}
                        className="px-4 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all shadow-2xl font-black text-[10px] uppercase flex items-center gap-1.5"
                    >
                        Stock
                    </Link>
                    <button
                        onClick={(e) => { e.preventDefault(); onDelete(); }}
                        className="p-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all shadow-2xl flex items-center justify-center"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="space-y-4 px-1">
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary-500 block">{product.category}</span>
                        <h3 className="text-xl font-black text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-50 mt-auto">
                    <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full animate-pulse ${status === 'In Stock' ? 'bg-green-500' : status === 'Low Stock' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                        <span className="text-xs font-black uppercase tracking-widest text-gray-400">{product.quantity} Left</span>
                    </div>
                    <div className="text-xl font-black text-gray-900 flex items-center">
                        <IndianRupee className="w-4 h-4 mr-0.5" />
                        {product.price.toFixed(2)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Inventory;
