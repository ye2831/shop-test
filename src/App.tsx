import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

// Admin Pages
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    {/* Public Routes */}
                    <Route index element={<Home />} />
                    <Route path="product/:id" element={<ProductDetail />} />
                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />

                    {/* User Routes */}
                    <Route path="cart" element={<Cart />} />
                    <Route path="orders" element={<Orders />} />

                    {/* Admin Routes */}
                    <Route path="admin/products" element={<AdminProducts />} />
                    <Route path="admin/orders" element={<AdminOrders />} />
                    <Route path="admin/users" element={<AdminUsers />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
