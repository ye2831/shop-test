import React from 'react';
import { useShopStore, Order } from '../../store/useShopStore';
import { useAuthStore } from '../../store/useAuthStore';

const AdminOrders = () => {
    const { orders, updateOrderStatus } = useShopStore();
    const { users } = useAuthStore();

    const handleStatusChange = (orderId: string, status: Order['status']) => {
        updateOrderStatus(orderId, status);
    };

    const getUserName = (userId: string) => {
        const user = users.find(u => u.id === userId);
        return user ? user.name : '알 수 없는 사용자';
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">전체 주문 관리</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                            <th className="py-3 px-4 font-medium">주문일시</th>
                            <th className="py-3 px-4 font-medium">주문번호</th>
                            <th className="py-3 px-4 font-medium">주문자</th>
                            <th className="py-3 px-4 font-medium">총 금액</th>
                            <th className="py-3 px-4 font-medium text-right">상태 관리</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {orders.map(order => (
                            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 px-4 text-sm text-gray-500">
                                    {new Date(order.date).toLocaleString()}
                                </td>
                                <td className="py-3 px-4 font-medium text-gray-900">{order.id}</td>
                                <td className="py-3 px-4 font-medium text-gray-900">{getUserName(order.userId)}</td>
                                <td className="py-3 px-4 font-medium text-indigo-600">{order.total.toLocaleString()}원</td>
                                <td className="py-3 px-4 text-right">
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                                        className={`text-sm rounded-lg px-3 py-1.5 border font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${order.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                                                order.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                    'bg-red-50 text-red-700 border-red-200'
                                            }`}
                                    >
                                        <option value="pending">배송 준비중</option>
                                        <option value="completed">주문 완료</option>
                                        <option value="cancelled">주문 취소</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan={5} className="py-8 text-center text-gray-500">
                                    접수된 주문이 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;
