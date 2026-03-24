import { useAuth } from '../context/AuthContext';
import { 
    History, 
    ArrowLeft, 
    TrendingUp, 
    TrendingDown, 
    Search, 
    Calendar, 
    Clock, 
    Package, 
    Filter,
    ArrowRightCircle,
    Download
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';

const TransactionsLog = () => {
    const { products, transactions } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.productName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'ALL' || t.type === typeFilter;
        
        const txDate = new Date(t.timestamp).setHours(0, 0, 0, 0);
        const start = startDate ? new Date(startDate).setHours(0, 0, 0, 0) : null;
        const end = endDate ? new Date(endDate).setHours(0, 0, 0, 0) : null;

        const matchesStart = !start || txDate >= start;
        const matchesEnd = !end || txDate <= end;

        return matchesSearch && matchesType && matchesStart && matchesEnd;
    });

    const handleExport = () => {
        const headers = ['Timestamp', 'Product', 'Type', 'Adjustment', 'Balance After', 'Price'];
        const csvData = filteredTransactions.map(t => [
            new Date(t.timestamp).toLocaleString(),
            t.productName,
            t.type,
            `${t.type === 'PURCHASE' ? '+' : '-'}${t.delta}`,
            t.newQuantity,
            t.newPrice
        ].join(','));
        const csvContent = [headers.join(','), ...csvData].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `ledger_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const resetFilters = () => {
        setSearchTerm('');
        setTypeFilter('ALL');
        setStartDate('');
        setEndDate('');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between items-center text-center md:text-left gap-8 mb-12">
                <div className="space-y-3">
                    <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 font-extrabold text-[10px] uppercase tracking-[0.2em] transition-all group mb-4">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Executive Dashboard
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none uppercase">Transactional <span className="text-primary-600">Ledger</span></h1>
                    <p className="text-gray-500 font-bold max-w-xl text-lg">Central history of all stock movements, inventory resets, and logistical updates.</p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={resetFilters}
                        className="px-6 py-5 bg-white border border-gray-100 text-gray-400 rounded-3xl font-black text-xs uppercase tracking-widest hover:text-primary-600 transition-all shadow-xl"
                    >
                        Reset
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-3 px-8 py-5 bg-gray-900 text-white rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-gray-900/20"
                    >
                        <Download className="w-6 h-6" />
                        Export Audit
                    </button>
                </div>
            </header>

            {/* Filter Hub */}
            <section className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 mb-12 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                        <input
                            type="text"
                            placeholder="Journal lookup (search by product name)..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-[2rem] focus:outline-none font-bold transition-all shadow-inner"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative group">
                            <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-focus-within:text-primary-600" />
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-full pl-16 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-[2rem] focus:outline-none font-bold transition-all shadow-inner uppercase text-xs tracking-widest"
                            />
                        </div>
                        <div className="relative group">
                            <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-focus-within:text-primary-600" />
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="w-full pl-16 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-[2rem] focus:outline-none font-bold transition-all shadow-inner uppercase text-xs tracking-widest"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-6 border-t border-gray-50">
                    <div className="flex flex-wrap items-center gap-4">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">Operation Type:</span>
                        {['ALL', 'PURCHASE', 'SALE'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setTypeFilter(type)}
                                className={`px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all border-2 ${typeFilter === type ? 'bg-primary-600 border-primary-600 text-white shadow-lg' : 'bg-white border-gray-100 text-gray-400 hover:border-primary-200'}`}
                            >
                                {type === 'ALL' ? 'Total History' : type === 'PURCHASE' ? 'Inward (+)' : 'Outward (-)'}
                            </button>
                        ))}
                    </div>

                    <Link to="/transactions" className="inline-flex items-center gap-3 px-8 py-4 bg-primary-50 text-primary-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-600 hover:text-white transition-all shadow-lg">
                        <Package className="w-4 h-4" />
                        Log New Operation
                    </Link>
                </div>
            </section>

            {/* Ledger List */}
            <div className="space-y-6">
                {filteredTransactions.length > 0 ? (
                    filteredTransactions.map((t, idx) => (
                        <motion.div
                            key={t.id || idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-8 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-10 group-hover:scale-150 transition-transform duration-700"></div>
                            
                            <div className="flex items-center gap-8">
                                <div className={`w-20 h-20 rounded-[1.5rem] ${t.type === 'PURCHASE' ? 'bg-green-100 text-green-600 shadow-green-50' : 'bg-red-100 text-red-600 shadow-red-50'} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                                    {t.type === 'PURCHASE' ? <TrendingUp className="w-10 h-10" /> : <TrendingDown className="w-10 h-10" />}
                                </div>
                                
                                <div className="space-y-2 text-left">
                                    <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight leading-none group-hover:text-primary-600 transition-colors">
                                        {t.productName}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                            <Calendar className="w-4 h-4 text-indigo-400" />
                                            {new Date(t.timestamp).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest border-l border-gray-100 pl-4">
                                            <Clock className="w-4 h-4 text-indigo-400" />
                                            {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-black text-gray-900 bg-gray-50 px-3 py-1 rounded-full uppercase tracking-widest">
                                            <Package className="w-3.5 h-3.5" />
                                            ID: {t.productId}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between lg:justify-end gap-12 border-t lg:border-t-0 pt-6 lg:pt-0">
                                <div className="text-left lg:text-right space-y-1">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Adjustment</span>
                                    <div className={`text-3xl font-black ${t.type === 'PURCHASE' ? 'text-green-600' : 'text-red-600'}`}>
                                        {t.type === 'PURCHASE' ? '+' : '-'}{t.delta} Units
                                    </div>
                                </div>

                                <div className="text-right space-y-1 border-l border-gray-100 pl-12">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Closing Balance</span>
                                    <div className="text-3xl font-black text-gray-900 group-hover:text-primary-600 transition-colors">
                                        {t.newQuantity}
                                    </div>
                                </div>

                                <Link to={`/inventory/${t.productId}`} className="hidden lg:flex p-4 bg-gray-900 text-white rounded-2xl hover:bg-primary-600 hover:scale-110 transition-all shadow-xl group/btn">
                                    <ArrowRightCircle className="w-7 h-7" />
                                </Link>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div className="py-40 flex flex-col items-center text-center space-y-6 bg-white rounded-[3rem] shadow-xl border border-gray-100">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
                            <History className="w-12 h-12" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Ledger Empty</h3>
                            <p className="text-gray-500 font-bold text-lg max-w-sm">No inventory operations have been logged in the current verification cycle.</p>
                        </div>
                        <Link to="/transactions" className="px-8 py-4 bg-primary-600 text-white rounded-2xl font-black text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-200">
                            Initialize First Entry
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TransactionsLog;
