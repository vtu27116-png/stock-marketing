import { Link } from 'react-router-dom';
import { Search, ArrowRight, Package, ShieldCheck, Zap, Layers, BarChart3, TrendingUp } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Home = () => {
    const { products } = useAuth();

    // Featured products (first 4)
    const featuredProducts = products.slice(0, 4);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10 animate-pulse delay-1000"></div>

                <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-bold border border-primary-100 shadow-sm"
                    >
                        <ShieldCheck className="w-4 h-4" />
                        Reliable Stock Tracking Systems
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black text-gray-900 leading-tight tracking-tight px-4"
                    >
                        Track <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">Smart.</span><br />
                        Manage Inventory <br />
                        <span className="relative">
                            Efficiently.
                            <svg className="absolute -bottom-2 left-0 w-full h-2 text-primary-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                            </svg>
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed px-4"
                    >
                        Empower your warehouse operations with real-time stock insights, automated alerts, and detailed analytics. Every product, every movement, one platform.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-5 items-center w-full max-w-lg px-4"
                    >
                        <div className="relative w-full group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search products / categories..."
                                className="w-full pl-12 pr-6 py-4 bg-white rounded-2xl border-2 border-gray-100 focus:border-primary-500 focus:outline-none shadow-xl shadow-gray-200/50 transition-all font-medium"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-6 pt-6"
                    >
                        <Link to="/inventory" className="group flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-2xl hover:bg-primary-700 font-extrabold text-lg shadow-xl shadow-primary-200 transition-all transform hover:-translate-y-1">
                            Browse Inventory
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/signup" className="group flex items-center gap-2 px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl hover:bg-gray-50 font-extrabold text-lg shadow-lg hover:border-gray-200 transition-all transform hover:-translate-y-1">
                            Get Started Free
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group">
                        <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                            <Zap className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Updates</h3>
                        <p className="text-gray-500 leading-relaxed font-medium">Real-time stock level monitoring ensures you never miss a sale or overstock items.</p>
                    </div>

                    <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group">
                        <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                            <Layers className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Batch Management</h3>
                        <p className="text-gray-500 leading-relaxed font-medium">Effortlessly manage product categories and bulk stock operations in one place.</p>
                    </div>

                    <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group">
                        <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                            <BarChart3 className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Growth Analytics</h3>
                        <p className="text-gray-500 leading-relaxed font-medium">Detailed reports on stock movements help you make data-driven decisions.</p>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="container mx-auto px-6 space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between items-center text-center md:text-left gap-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">Featured <span className="text-primary-600 font-black">Stock</span></h2>
                        <p className="text-gray-500 font-bold tracking-wide uppercase text-sm">Quick look at your inventory highlights</p>
                    </div>
                    <Link to="/inventory" className="inline-flex items-center gap-2 group text-primary-600 font-extrabold text-lg hover:underline transition-all underline-offset-4 decoration-2">
                        View All Products
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {featuredProducts.map((product) => (
                        <motion.div key={product.id} variants={item}>
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="container mx-auto px-6">
                <div className="bg-gradient-to-br from-primary-600 to-indigo-800 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center items-center relative z-10">
                        <div className="space-y-2">
                            <div className="text-5xl font-black">{products.length}+</div>
                            <div className="text-primary-100 font-bold uppercase tracking-wider text-xs">Products Managed</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl font-black">2.4k</div>
                            <div className="text-primary-100 font-bold uppercase tracking-wider text-xs">Monthly Transactions</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl font-black">100%</div>
                            <div className="text-primary-100 font-bold uppercase tracking-wider text-xs">Accuracy Rate</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl font-black">24/7</div>
                            <div className="text-primary-100 font-bold uppercase tracking-wider text-xs">Uptime Support</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
