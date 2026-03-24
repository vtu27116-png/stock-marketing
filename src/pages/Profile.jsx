import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Save, Loader2, CheckCircle, ArrowLeft, Building2, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = () => {
    const { user, updateUserProfile } = useAuth();
    const [formData, setFormData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        department: user?.department || '',
        location: user?.location || '',
        bio: user?.bio || ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await updateUserProfile(user.uid, formData);
        
        setLoading(false);
        if (result.success) {
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 font-extrabold text-[10px] uppercase tracking-[0.2em] transition-all group mb-10">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Return to Command
            </Link>

            <header className="flex flex-col md:flex-row items-center gap-8 mb-12">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-primary-600 to-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-primary-200">
                        {user?.fullName?.charAt(0) || user?.email?.charAt(0).toUpperCase()}
                    </div>
                    <div className="absolute -bottom-2 -right-2 p-3 bg-white border border-gray-100 rounded-2xl shadow-xl text-primary-600">
                        <Shield className="w-6 h-6" />
                    </div>
                </div>
                <div className="text-center md:text-left space-y-2">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full font-black text-[10px] uppercase tracking-widest border border-primary-100">
                        System User Profile
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight uppercase">{user?.fullName || 'Warehouse Personnel'}</h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs flex items-center justify-center md:justify-start gap-2">
                        <Shield className="w-4 h-4" />
                        Access Role: <span className="text-primary-600 font-black">{user?.role || 'Staff'}</span>
                    </p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Info Cards */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-6">
                        <div className="flex items-center gap-4 text-primary-600">
                            <Shield className="w-6 h-6" />
                            <h3 className="font-black uppercase tracking-widest text-xs">Access Level</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Standard Operations</span>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                    <span className="font-bold text-sm text-gray-700">Stock Logging</span>
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 opacity-60">
                                <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">High-Level Operations</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full border-2 border-gray-300 mr-2" />
                                    <span className="font-bold text-sm text-gray-700">Catalog Modification</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-indigo-600 text-white rounded-[2.5rem] shadow-2xl shadow-indigo-200 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                        <h4 className="font-black uppercase tracking-widest text-xs mb-4">Support Direct</h4>
                        <p className="font-bold text-indigo-100 text-sm leading-relaxed relative z-10">Contact the master registry administrator to elevate your access privileges or modify protected stock fields.</p>
                    </div>
                </div>

                {/* Form Section */}
                <div className="lg:col-span-2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-2xl border border-gray-100 space-y-8"
                    >
                        <AnimatePresence>
                            {success && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-5 bg-green-50 text-green-600 rounded-2xl border border-green-100 font-bold flex items-center gap-3">
                                    <CheckCircle className="w-6 h-6" />
                                    Profile synchronization completed.
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Legal Identity</label>
                                    <div className="relative group">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl transition-all focus:outline-none font-bold text-gray-900 shadow-inner"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Digital Liaison (Email)</label>
                                    <div className="relative group opacity-50">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                                        <input
                                            type="email"
                                            value={formData.email}
                                            readOnly
                                            className="w-full pl-14 pr-6 py-5 bg-gray-100 border-2 border-transparent rounded-2xl font-bold text-gray-900 shadow-inner cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mobile Access</label>
                                    <div className="relative group">
                                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                        <input
                                            type="text"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 XXXXX XXXXX"
                                            className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl transition-all focus:outline-none font-bold text-gray-900 shadow-inner"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Department</label>
                                    <div className="relative group">
                                        <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                        <input
                                            type="text"
                                            name="department"
                                            value={formData.department}
                                            onChange={handleChange}
                                            placeholder="Logistics / Management"
                                            className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl transition-all focus:outline-none font-bold text-gray-900 shadow-inner"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 col-span-full">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Operational Location</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary-600" />
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="Warehouse Central, Zone B"
                                            className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl transition-all focus:outline-none font-bold text-gray-900 shadow-inner"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 col-span-full">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Professional Abstract (Bio)</label>
                                    <textarea
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Briefly describe your responsibilities in the warehouse..."
                                        className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-[2rem] transition-all focus:outline-none font-bold text-gray-900 shadow-inner resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gray-900 text-white py-6 rounded-[2rem] font-black text-xl hover:bg-black shadow-2xl transition-all flex items-center justify-center gap-4 group"
                            >
                                {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : (
                                    <>
                                        <Save className="w-7 h-7 group-hover:scale-110 transition-transform" />
                                        Commit Changes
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

export default Profile;
