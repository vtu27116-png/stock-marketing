import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, LogIn, UserPlus, LogOut, PackageSearch, Boxes, IndianRupee, PlusCircle, History, Bell, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-md border-b sticky top-0 z-50">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group transition-all">
                    <div className="p-2 bg-primary-600 rounded-lg group-hover:bg-primary-700 shadow-lg shadow-primary-200">
                        <Boxes className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-extrabold text-gray-800 tracking-tight">StockTrack<span className="text-primary-600">Pro</span></span>
                </Link>

                {/* Links */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors text-sm uppercase tracking-widest">Home</Link>
                    <Link to="/inventory" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-1.5 transition-colors text-sm uppercase tracking-widest">
                        <PackageSearch className="w-4 h-4" />
                        Inventory
                    </Link>
                    {user && (
                        <>
                            <Link to="/add-product" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-1.5 transition-colors text-sm uppercase tracking-widest">
                                <PlusCircle className="w-4 h-4" />
                                Add
                            </Link>
                            <Link to="/transactions" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-1.5 transition-colors text-sm uppercase tracking-widest">
                                <IndianRupee className="w-4 h-4" />
                                Log Stock
                            </Link>
                            <Link to="/ledger" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-1.5 transition-colors text-sm uppercase tracking-widest">
                                <History className="w-4 h-4" />
                                Ledger
                            </Link>
                            <Link to="/dashboard" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-1.5 transition-colors text-sm uppercase tracking-widest">
                                <LayoutDashboard className="w-4 h-4" />
                                Dashboard
                            </Link>
                        </>
                    )}
                </div>

                {/* Auth Actions */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-5">
                            {/* Desktop Profile Info */}
                            <Link to="/profile" className="hidden sm:flex flex-col text-right hover:text-primary-600 transition-colors">
                                <span className="text-sm font-black text-gray-900 leading-tight uppercase tracking-tight">{user.fullName || user.displayName || 'Staff'}</span>
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">{user.role || 'Personnel'}</span>
                            </Link>
                            
                            {/* Notification Bell */}
                            <button className="relative p-2.5 bg-gray-50 text-gray-400 hover:text-primary-600 rounded-2xl border border-gray-100 transition-all hover:bg-white hover:shadow-xl">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                            </button>

                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center p-2.5 bg-red-50 text-red-600 border border-red-100 rounded-2xl hover:bg-red-600 hover:text-white transition-all hover:shadow-xl group"
                                title="Sign Out"
                            >
                                <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link
                                to="/login"
                                className="flex items-center gap-2 px-5 py-2.5 text-gray-700 hover:text-primary-600 font-semibold transition-all"
                            >
                                <LogIn className="w-4 h-4" />
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-full hover:bg-primary-700 shadow-lg shadow-primary-200 font-semibold transition-all"
                            >
                                <UserPlus className="w-4 h-4" />
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
