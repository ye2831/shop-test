import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User as UserIcon, ShieldAlert } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const Layout = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen flex flex-col pt-16">
            <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 h-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
                    <Link to="/" className="text-2xl font-bold tracking-tighter text-indigo-600">
                        SHOP.TEST
                    </Link>

                    <nav className="flex items-center gap-6">
                        <Link to="/cart" className="relative text-gray-600 hover:text-indigo-600 transition-colors">
                            <ShoppingCart size={24} />
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-4">
                                {user.role === 'admin' && (
                                    <Link to="/admin/products" className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700 bg-red-50 px-3 py-1.5 rounded-full">
                                        <ShieldAlert size={16} />
                                        <span>Admin</span>
                                    </Link>
                                )}
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <UserIcon size={18} />
                                    <span>{user.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100"
                                    aria-label="Logout"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
                                    Login
                                </Link>
                                <Link to="/register" className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>
            </header>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full">
                {user?.role === 'admin' && window.location.pathname.startsWith('/admin') ? (
                    <div className="flex flex-col md:flex-row gap-8">
                        <aside className="w-full md:w-64 flex-shrink-0">
                            <nav className="flex flex-col gap-2 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-2">Admin Menu</span>
                                <Link to="/admin/products" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">상품 관리</Link>
                                <Link to="/admin/orders" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">주문 관리</Link>
                                <Link to="/admin/users" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">회원 관리</Link>
                            </nav>
                        </aside>
                        <div className="flex-1">
                            <Outlet />
                        </div>
                    </div>
                ) : (
                    <Outlet />
                )}
            </main>

            <footer className="bg-white border-t border-gray-200 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <p className="text-center text-gray-500 text-sm">
                        © 2026 SHOP.TEST. All rights reserved. (Test Environment Only)
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
