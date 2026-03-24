import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    PackagePlus, 
    ArrowLeft, 
    Save, 
    Image as ImageIcon, 
    Tag, 
    Truck, 
    Info, 
    Box, 
    IndianRupee,
    Loader2,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AddProduct = () => {
    const { addNewProduct } = useAuth();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        quantity: 0,
        price: '',
        supplier: '',
        description: '',
        image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=400'
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'quantity' ? parseInt(value) || 0 : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!formData.name || !formData.category || !formData.supplier || !formData.price) {
            return setError('Please fill in all required fields marked with *');
        }

        setLoading(true);

        addNewProduct({
            ...formData,
            price: parseFloat(formData.price)
        });
        
        setLoading(false);
        setSuccess(true);
        
        setTimeout(() => {
            navigate('/inventory');
        }, 1500);
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
            <Link to="/inventory" className="inline-flex items-center gap-3 text-gray-500 hover:text-primary-600 font-extrabold text-xs uppercase tracking-[0.2em] mb-10 transition-all group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Return to Catalog
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Side: Preview Card */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col items-center text-center space-y-6 sticky top-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full font-black text-[10px] uppercase tracking-widest border border-primary-100 mb-2">
                            Product Preview
                        </div>

                        <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl group">
                            <img 
                                src={formData.image || 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=400'} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                alt="Preview" 
                            />
                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-gray-900/80 to-transparent">
                                <p className="text-white font-black uppercase tracking-tight truncate">
                                    {formData.name || 'New Item Name'}
                                </p>
                                <p className="text-primary-200 text-[10px] font-bold uppercase tracking-widest">
                                    {formData.category || 'Category'}
                                </p>
                            </div>
                        </div>

                        <div className="w-full grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                            <div className="text-left space-y-1">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pricing</span>
                                <div className="text-xl font-black text-gray-900 flex items-center">
                                    <IndianRupee className="w-4 h-4 mr-0.5" />
                                    {formData.price || '0.00'}
                                </div>
                            </div>
                            <div className="text-right space-y-1">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stock Init</span>
                                <div className="text-xl font-black text-gray-900">{formData.quantity} PCS</div>
                            </div>
                        </div>

                        <div className="w-full bg-gray-50 p-6 rounded-2xl text-left border border-gray-100">
                             <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <Truck className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Provider</span>
                             </div>
                             <p className="font-extrabold text-gray-900 uppercase tracking-tight truncate">
                                 {formData.supplier || 'Unassigned Supplier'}
                             </p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Primary Form */}
                <div className="lg:col-span-8">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-gray-100 space-y-12"
                    >
                        <header className="space-y-4">
                            <div className="w-16 h-16 bg-primary-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-primary-200 mb-6">
                                <PackagePlus className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-none uppercase">Catalog <span className="text-primary-600">Expansion</span></h1>
                            <p className="text-gray-500 font-bold max-w-xl text-lg lg:text-xl">Initialize new stock identifiers and configure market availability parameters.</p>
                        </header>

                        <AnimatePresence>
                            {error && (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="p-6 bg-red-50 text-red-600 rounded-[2rem] border border-red-100 font-bold flex items-center gap-4 shadow-lg shadow-red-100/50">
                                    <AlertCircle className="w-7 h-7 flex-shrink-0" />
                                    {error}
                                </motion.div>
                            )}
                            {success && (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="p-6 bg-green-50 text-green-600 rounded-[2rem] border border-green-100 font-bold flex items-center gap-4 shadow-lg shadow-green-100/50">
                                    <CheckCircle2 className="w-7 h-7 flex-shrink-0" />
                                    Product successfully indexed into global registry.
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            {/* Identity Section */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                                    <div className="w-2 h-8 bg-primary-600 rounded-full"></div>
                                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Core Identity</h3>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Product Designation *</label>
                                        <div className="relative group">
                                            <Tag className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                            <input 
                                                autoFocus
                                                type="text" 
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-3xl focus:outline-none font-black text-xl transition-all shadow-inner"
                                                placeholder="e.g. Industrial Pivot Bolt"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Logical Category *</label>
                                        <div className="relative group">
                                            <Box className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600 pointer-events-none" />
                                            <select 
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                className="w-full pl-16 pr-10 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-3xl focus:outline-none font-black text-xl appearance-none transition-all cursor-pointer shadow-inner"
                                                required
                                            >
                                                <option value="" disabled>Select Segment</option>
                                                <option value="Hardware">Hardware</option>
                                                <option value="Plumbing">Plumbing</option>
                                                <option value="Tools">Tools</option>
                                                <option value="Safety Gear">Safety Gear</option>
                                                <option value="Electrical">Electrical</option>
                                                <option value="Machinery">Machinery</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Supplier Association *</label>
                                    <div className="relative group">
                                        <Truck className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                        <input 
                                            type="text" 
                                            name="supplier"
                                            value={formData.supplier}
                                            onChange={handleChange}
                                            className="w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-3xl focus:outline-none font-black text-xl transition-all shadow-inner"
                                            placeholder="Lead Manufacturer Name"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Logistics & Finance */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                                    <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Logistics & Value</h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Initial Inventory Balance *</label>
                                        <div className="relative group">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-gray-300 group-focus-within:text-primary-600">#</div>
                                            <input 
                                                type="number" 
                                                name="quantity"
                                                value={formData.quantity}
                                                onChange={handleChange}
                                                className="w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-3xl focus:outline-none font-black text-2xl transition-all shadow-inner"
                                                placeholder="0"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Market Unit Price *</label>
                                        <div className="relative group">
                                            <IndianRupee className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                            <input 
                                                type="number" 
                                                step="0.01"
                                                name="price"
                                                value={formData.price}
                                                onChange={handleChange}
                                                className="w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-3xl focus:outline-none font-black text-2xl transition-all shadow-inner"
                                                placeholder="0.00"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Visual & Assets */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                                    <div className="w-2 h-8 bg-gray-900 rounded-full"></div>
                                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Extended Parameters</h3>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Visual Asset URL</label>
                                    <div className="relative group">
                                        <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                        <input 
                                            type="url" 
                                            name="image"
                                            value={formData.image}
                                            onChange={handleChange}
                                            className="w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-3xl focus:outline-none font-bold text-lg transition-all shadow-inner"
                                            placeholder="https://images.unsplash.com/..."
                                        />
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                                        <Info className="w-3 h-3" />
                                        High resolution images are recommended for best clarity.
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Product Description</label>
                                    <textarea 
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full px-8 py-6 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-[2.5rem] focus:outline-none font-bold text-lg transition-all shadow-inner resize-none"
                                        placeholder="Detailed specifications, material composition, and usage guidelines..."
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gray-900 text-white py-8 rounded-[2.5rem] font-black text-2xl hover:bg-black shadow-2xl shadow-gray-200 transition-all flex items-center justify-center gap-6 group overflow-hidden relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-indigo-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                                {loading ? (
                                    <Loader2 className="w-8 h-8 animate-spin" />
                                ) : (
                                    <>
                                        <Save className="w-8 h-8 group-hover:scale-110 transition-transform" />
                                        Commit to Registry
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;
