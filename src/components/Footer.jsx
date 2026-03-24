import { Boxes, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-16 mt-20">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand */}
                <div className="col-span-1 md:col-span-1 space-y-4">
                    <Link to="/" className="flex items-center gap-2 group transition-all">
                        <div className="p-1.5 bg-primary-600 rounded shadow-md">
                            <Boxes className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-extrabold text-gray-800 tracking-tight">StockTrack<span className="text-primary-600">Pro</span></span>
                    </Link>
                    <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
                        The smart way to manage your warehouse and track inventory levels in real-time. Built for efficiency and scale.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-all">
                            <Github className="w-5 h-5 text-gray-400" />
                        </a>
                        <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-all">
                            <Linkedin className="w-5 h-5 text-gray-400" />
                        </a>
                        <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-all">
                            <Mail className="w-5 h-5 text-gray-400" />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Explore</h4>
                    <ul className="space-y-4 text-gray-600 font-medium">
                        <li><Link to="/" className="hover:text-primary-600 transition-colors">Home</Link></li>
                        <li><Link to="/inventory" className="hover:text-primary-600 transition-colors">Inventory</Link></li>
                        <li><Link to="/dashboard" className="hover:text-primary-600 transition-colors">Dashboard</Link></li>
                    </ul>
                </div>

                {/* Resources */}
                <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Resources</h4>
                    <ul className="space-y-4 text-gray-600 font-medium">
                        <li><a href="#" className="hover:text-primary-600 transition-colors">Documentation</a></li>
                        <li><a href="#" className="hover:text-primary-600 transition-colors">Contact Support</a></li>
                        <li><a href="#" className="hover:text-primary-600 transition-colors">Help Center</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Stay Updated</h4>
                    <div className="space-y-4">
                        <p className="text-gray-500 text-sm">Join our newsletter to receive stock tracking tips.</p>
                        <div className="flex overflow-hidden rounded-lg border border-gray-200">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full px-4 py-2 focus:outline-none text-sm bg-gray-50"
                            />
                            <button className="px-5 py-2 bg-primary-600 text-white font-bold text-sm hover:bg-primary-700 transition">
                                Join
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-6 border-t border-gray-100 mt-16 pt-8 text-center text-gray-400 text-sm">
                <p>&copy; {new Date().getFullYear()} StockTrackPro. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
