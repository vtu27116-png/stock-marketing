import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Inventory from '../pages/Inventory';
import ProductDetails from '../pages/ProductDetails';
import UpdateStock from '../pages/UpdateStock';
import Dashboard from '../pages/Dashboard';
import Transaction from '../pages/Transaction';
import AddProduct from '../pages/AddProduct';
import EditProduct from '../pages/EditProduct';
import TransactionsLog from '../pages/TransactionsLog';
import Profile from '../pages/Profile';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes for logged-in users */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/inventory/:id" element={<ProductDetails />} />
                <Route path="/update-stock/:id" element={<UpdateStock />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/edit-product/:id" element={<EditProduct />} />
                <Route path="/transactions" element={<Transaction />} />
                <Route path="/ledger" element={<TransactionsLog />} />
                <Route path="/profile" element={<Profile />} />
            </Route>

            <Route path="*" element={<Home />} />
        </Routes>
    );
};

export default AppRoutes;
