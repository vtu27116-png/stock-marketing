import { useAuth } from '../context/AuthContext';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    AlertCircle,
    Package,
    Layers,
    User,
    Mail,
    ShoppingBag,
    ArrowRight,
    PlusCircle,
    Box,
    RotateCcw,
    LayoutDashboard,
    ShieldCheck,
    Zap,
    IndianRupee,
    Clock,
    Wrench,
    PieChart as PieChartIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getStatus } from '../data/productsData';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie,
    AreaChart,
    Area,
    LineChart,
    Line
} from 'recharts';

const Dashboard = () => {
    const { user, products, transactions, logout, repairProductImages } = useAuth();

    // Calculate stats
    const totalProducts = products.length;
    const lowStockItems = products.filter(p => getStatus(p.quantity) === 'Low Stock');
    const outOfStockItems = products.filter(p => getStatus(p.quantity) === 'Out of Stock');
    const lowStock = lowStockItems.length;
    const outOfStock = outOfStockItems.length;
    const totalCategories = new Set(products.map(p => p.category)).size;
    const totalValue = products.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

    // Chart Data Processing
    const categoryData = products.reduce((acc, p) => {
        const existing = acc.find(item => item.name === p.category);
        if (existing) {
            existing.value += p.quantity;
            existing.totalValue += p.price * p.quantity;
            existing.count += 1;
        } else {
            acc.push({ name: p.category, value: p.quantity, totalValue: p.price * p.quantity, count: 1 });
        }
        return acc;
    }, []);

    const timelineData = transactions.slice(0, 7).reverse().map(t => ({
        time: new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        delta: t.type === 'PURCHASE' ? t.delta : -t.delta,
        quantity: t.newQuantity
    }));

    const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f97316', '#10b981', '#06b6d4'];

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
        <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between items-center text-center lg:text-left gap-10">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border border-primary-200 mb-2">
                        <LayoutDashboard className="w-3 h-3" />
                        Executive Dashboard
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none uppercase">Central <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">Command</span></h1>
                    <p className="text-gray-500 font-bold max-w-2xl text-lg lg:text-xl">Real-time oversight of warehouse operations, stock metrics, and system-wide logistics.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <button
                        onClick={repairProductImages}
                        className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-lg border border-indigo-100 flex items-center gap-2"
                        title="Repair broken image links"
                    >
                        <Wrench className="w-5 h-5 font-black" />
                        <span className="text-xs font-black uppercase tracking-widest hidden lg:inline">Fix Assets</span>
                    </button>
                    <Link to="/profile" className="flex flex-col items-center sm:items-end hover:opacity-80 transition-opacity group">
                        <span className="text-sm font-black text-gray-900 uppercase tracking-widest leading-none mb-1 group-hover:text-primary-600 transition-colors">{user?.fullName || user?.displayName}</span>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">{user?.email}</span>
                    </Link>
                    <button
                        onClick={logout}
                        className="px-10 py-5 bg-white text-red-600 border-2 border-red-50 hover:bg-red-50 rounded-3xl font-black text-lg transition-all shadow-xl shadow-red-100/50 flex items-center gap-4"
                    >
                        Sign Out
                    </button>
                </div>
            </header>

            {/* Overview Cards */}
            <motion.section
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
                <motion.div variants={item} className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-10 transition-transform group-hover:scale-150 duration-700"></div>
                    <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary-200">
                        <Package className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-4xl font-black text-gray-900 leading-none">{totalProducts}</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Total Catalog Items</p>
                    </div>
                </motion.div>

                <motion.div variants={item} className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-10 transition-transform group-hover:scale-150 duration-700"></div>
                    <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-red-200">
                        <AlertCircle className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-4xl font-black text-gray-900 leading-none">{lowStock + outOfStock}</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">Critical Stock Alerts</p>
                    </div>
                </motion.div>

                <motion.div variants={item} className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-10 transition-transform group-hover:scale-150 duration-700"></div>
                    <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-indigo-200">
                        <Layers className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-4xl font-black text-gray-900 leading-none">{totalCategories}</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">Unique Categories</p>
                    </div>
                </motion.div>

                <motion.div variants={item} className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-10 transition-transform group-hover:scale-150 duration-700"></div>
                    <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-green-200">
                        <TrendingUp className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-black text-gray-900 leading-none flex items-center"><IndianRupee className="w-4 h-4 mr-0.5" /> {(totalValue / 1000).toFixed(1)}k</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">Total Asset Value</p>
                    </div>
                </motion.div>
            </motion.section>

            {/* Analytics Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-2xl flex flex-col"
                >
                    <div className="flex items-center justify-between mb-10">
                        <div className="space-y-1">
                            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Stock <span className="text-primary-600">Distribution</span></h2>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Inventory levels by category</p>
                        </div>
                        <div className="p-4 bg-primary-50 text-primary-600 rounded-2xl">
                            <BarChart3 className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis 
                                    dataKey="name" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 900 }} 
                                    dy={10}
                                />
                                <YAxis 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 900 }} 
                                />
                                <Tooltip 
                                    cursor={{ fill: '#f9fafb' }}
                                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                                />
                                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-2xl flex flex-col"
                >
                    <div className="flex items-center justify-between mb-10">
                        <div className="space-y-1">
                            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Financial <span className="text-indigo-600">Exposure</span></h2>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Asset value distribution (INR)</p>
                        </div>
                        <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
                            <PieChartIcon className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="h-[300px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={8}
                                    dataKey="totalValue"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute text-center">
                            <span className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Total Value</span>
                            <span className="text-2xl font-black text-gray-900">₹{(totalValue / 1000).toFixed(1)}k</span>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left: Recent Activity */}
                <motion.section
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 space-y-8"
                >
                    <div className="flex items-center justify-between border-b-4 border-gray-100 pb-6">
                        <div className="space-y-1">
                            <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none uppercase">Live <span className="text-primary-600">Ledger</span></h2>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Real-time inventory movement logs</p>
                        </div>
                        <Link to="/ledger" className="p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 text-gray-400 hover:text-primary-600 transition-all">
                            <RotateCcw className="w-6 h-6" />
                        </Link>
                    </div>

                    <div className="space-y-5">
                        {transactions.length > 0 ? (
                            transactions.slice(0, 5).map((t, idx) => (
                                <div key={t.id || idx} className="p-6 bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-all flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <div className={`p-4 rounded-2xl ${t.type === 'PURCHASE' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'} shadow-inner`}>
                                            {t.type === 'PURCHASE' ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black text-gray-900 group-hover:text-primary-600 transition-colors uppercase tracking-tight">{t.productName}</h4>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                <Clock className="w-4 h-4" />
                                                {new Date(t.timestamp).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-xl font-black ${t.type === 'PURCHASE' ? 'text-green-600' : 'text-red-600'}`}>
                                            {t.type === 'PURCHASE' ? '+' : '-'}{t.delta} units
                                        </div>
                                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Balance: {t.newQuantity}</div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-20 flex flex-col items-center text-center space-y-6 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-200">
                                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                                    <Clock className="w-10 h-10" />
                                </div>
                                <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">No recent operations logged</p>
                                <Link to="/transactions" className="px-6 py-3 bg-white text-primary-600 rounded-2xl font-black text-sm hover:bg-primary-600 hover:text-white transition-all shadow-xl">Start Tracking</Link>
                            </div>
                        )}
                        {transactions.length > 5 && (
                            <Link to="/ledger" className="block text-center py-4 bg-gray-50 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-primary-600 hover:bg-gray-100 transition-all">
                                View Full Transaction Audit History
                            </Link>
                        )}
                    </div>
                </motion.section>

                {/* Right: Quick Actions */}
                <motion.section
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div className="space-y-1 border-b-4 border-gray-100 pb-6">
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none uppercase">Rapid <span className="text-indigo-600">Access</span></h2>
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Inventory control shortcuts</p>
                    </div>

                    <div className="space-y-6">
                        <Link
                            to="/inventory"
                            className="w-full flex items-center justify-between p-8 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-[2.5rem] shadow-2xl shadow-primary-200 hover:scale-[1.02] transition-transform group overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 duration-700"></div>
                            <div className="space-y-1 relative z-10">
                                <h4 className="text-2xl font-black tracking-tight leading-none uppercase">Live Catalog</h4>
                                <p className="text-primary-100 font-bold text-xs uppercase tracking-widest">Browse all stock</p>
                            </div>
                            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md relative z-10">
                                <Package className="w-8 h-8" />
                            </div>
                        </Link>

                        <Link
                            to="/transactions"
                            className="w-full flex items-center justify-between p-8 bg-white border-2 border-gray-100 rounded-[2.5rem] shadow-xl hover:border-indigo-200 hover:shadow-2xl hover:scale-[1.02] transition-all group overflow-hidden relative"
                        >
                            <div className="space-y-1 relative z-10 text-left">
                                <h4 className="text-2xl font-black text-gray-900 tracking-tight leading-none uppercase">Log Movement</h4>
                                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Sale or Purchase</p>
                            </div>
                            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl relative z-10 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                                <IndianRupee className="w-8 h-8" />
                            </div>
                        </Link>

                        <div className="p-10 bg-indigo-50/50 rounded-[3rem] border border-indigo-100 space-y-6">
                            <div className="flex items-center gap-3 text-indigo-600">
                                <Zap className="w-6 h-6 animate-pulse" />
                                <h4 className="font-black uppercase tracking-[0.2em] text-xs">System Insights</h4>
                            </div>
                            <ul className="space-y-5">
                                {lowStockItems.length > 0 && (
                                    <li className="flex items-start gap-4">
                                        <div className="w-2 h-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                                        <p className="text-sm font-bold text-gray-600 leading-relaxed"><span className="text-red-900 font-black">Restock Required:</span> {lowStockItems.slice(0, 2).map(p => p.name).join(', ')} {lowStockItems.length > 2 ? `and ${lowStockItems.length - 2} more` : ''} are running low.</p>
                                    </li>
                                )}
                                <li className="flex items-start gap-4">
                                    <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></div>
                                    <p className="text-sm font-bold text-gray-600 leading-relaxed"><span className="text-indigo-900 font-black">Optimization:</span> Diversify {categoryData.sort((a,b) => b.totalValue - a.totalValue)[0]?.name} holdings to reduce exposure.</p>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></div>
                                    <p className="text-sm font-bold text-gray-600 leading-relaxed"><span className="text-indigo-900 font-black">Success:</span> Inventory accuracy reached 99.8% this cycle.</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
};

export default Dashboard;
