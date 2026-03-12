import React from 'react';
import { Navigate } from 'react-router-dom';
import { useShopStore } from '../store/useShopStore';
import { useAuthStore } from '../store/useAuthStore';
import { Package, CheckCircle, Clock, XCircle } from 'lucide-react';

const Orders = () => {
    const { user } = useAuthStore();
    const { orders } = useShopStore();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const userOrders = orders.filter((o) => o.userId === user.id);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed': return <CheckCircle className="text-green-500" size={20} />;
            case 'pending': return <Clock className="text-yellow-500" size={20} />;
            case 'cancelled': return <XCircle className="text-red-500" size={20} />;
            default: return null;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'completed': return '주문 완료';
            case 'pending': return '배송 준비중';
            case 'cancelled': return '주문 취소';
            default: return status;
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">내 주문 내역</h2>

            {userOrders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
                    <Package size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-lg text-gray-500">주문 내역이 없습니다.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {userOrders.map((order) => (
                        <div key={order.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">
                                        주문일자: {new Date(order.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                    <p className="font-semibold text-gray-900 tracking-tight">주문번호: {order.id}</p>
                                </div>
                                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                                    {getStatusIcon(order.status)}
                                    <span className="font-bold text-gray-700">{getStatusText(order.status)}</span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="space-y-4">
                                    {order.items.map((item, index) => (
                                        <div key={`${order.id}-${item.id}-${index}`} className="flex items-center gap-4">
                                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-gray-100 bg-gray-50" />
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                                <p className="text-sm text-gray-500">
                                                    {item.price.toLocaleString()}원 <span className="mx-2">|</span> 수량: {item.quantity}개
                                                </p>
                                            </div>
                                            <div className="font-semibold text-gray-900">
                                                {(item.price * item.quantity).toLocaleString()}원
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                                    <div className="text-right bg-indigo-50 px-6 py-4 rounded-xl inline-block border border-indigo-100">
                                        <span className="text-gray-600 mr-4">총 결제 금액</span>
                                        <span className="text-2xl font-bold text-indigo-700">{order.total.toLocaleString()}원</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
