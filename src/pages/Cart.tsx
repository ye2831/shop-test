import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShopStore } from '../store/useShopStore';
import { useAuthStore } from '../store/useAuthStore';
import { Trash2, Plus, Minus, CreditCard } from 'lucide-react';

const Cart = () => {
    const navigate = useNavigate();
    const { cart, updateCartQuantity, removeFromCart, placeOrder } = useShopStore();
    const { user } = useAuthStore();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleOrder = () => {
        if (!user) {
            alert('로그인이 필요합니다.');
            navigate('/login');
            return;
        }

        if (placeOrder(user.id)) {
            alert('주문이 완료되었습니다! (테스트 결제)');
            navigate('/orders');
        } else {
            alert('주문 처리 중 오류가 발생했습니다.');
        }
    };

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <h2 className="text-2xl font-bold text-gray-900">장바구니가 비어있습니다.</h2>
                <button
                    onClick={() => navigate('/')}
                    className="mt-6 px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition"
                >
                    쇼핑 계속하기
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">장바구니 ({cart.length})</h2>
                <div className="space-y-6">
                    {cart.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50 flex-col sm:flex-row">
                            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg bg-white" />
                            <div className="flex-1 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 text-lg">{item.name}</h3>
                                        <p className="text-indigo-600 font-bold mt-1">{item.price.toLocaleString()}원</p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>

                                <div className="flex items-center gap-4 mt-4">
                                    <div className="flex items-center bg-white border border-gray-200 rounded-lg">
                                        <button
                                            onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                                            className="p-2 hover:bg-gray-50 rounded-l-lg"
                                        >
                                            <Minus size={16} className="text-gray-600" />
                                        </button>
                                        <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                            className="p-2 hover:bg-gray-50 rounded-r-lg"
                                        >
                                            <Plus size={16} className="text-gray-600" />
                                        </button>
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        합계: <strong className="text-gray-700">{(item.price * item.quantity).toLocaleString()}원</strong>
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full lg:w-[380px] space-y-4">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                    <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4 mb-4">결제 정보</h3>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">총 상품 금액</span>
                        <span className="font-semibold">{total.toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-gray-600">배송비 (테스트)</span>
                        <span className="font-semibold">0원</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100 mb-8">
                        <span className="text-lg font-bold text-gray-900">총 결제 금액</span>
                        <span className="text-2xl font-bold text-indigo-600">{total.toLocaleString()}원</span>
                    </div>

                    <button
                        onClick={handleOrder}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-xl text-lg font-bold hover:bg-indigo-700 hover:shadow-lg transition-all"
                    >
                        <CreditCard size={20} />
                        {total.toLocaleString()}원 결제하기
                    </button>
                    <p className="mt-4 text-xs text-center text-gray-400">이 사이트는 테스트용이며, 실제 결제가 이루어지지 않습니다.</p>
                </div>
            </div>
        </div>
    );
};

export default Cart;
