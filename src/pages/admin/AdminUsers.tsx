import React from 'react';
import { useAuthStore, User } from '../../store/useAuthStore';
import { ShieldCheck, User as UserIcon } from 'lucide-react';

const AdminUsers = () => {
    const { users, updateUserRole } = useAuthStore();

    const handleRoleChange = (userId: string, newRole: User['role']) => {
        if (window.confirm(`선택한 사용자의 권한을 ${newRole === 'admin' ? '관리자' : '일반 사용자'}로 변경하시겠습니까?`)) {
            updateUserRole(userId, newRole);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">전체 회원 관리</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                            <th className="py-3 px-4 font-medium">가입일시 (ID)</th>
                            <th className="py-3 px-4 font-medium">이름</th>
                            <th className="py-3 px-4 font-medium">이메일</th>
                            <th className="py-3 px-4 font-medium">현재 권한</th>
                            <th className="py-3 px-4 font-medium text-right">권한 변경</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 px-4 text-sm text-gray-500">
                                    {/* ID is timestamp in our mock */}
                                    {user.id.length > 5 ? new Date(parseInt(user.id)).toLocaleString() : `초기 데이터 (${user.id})`}
                                </td>
                                <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                                <td className="py-3 px-4 text-gray-600">{user.email}</td>
                                <td className="py-3 px-4">
                                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${user.role === 'admin' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-gray-100 text-gray-600 border border-gray-200'}`}>
                                        {user.role === 'admin' ? <ShieldCheck size={14} /> : <UserIcon size={14} />}
                                        {user.role.toUpperCase()}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-right">
                                    <select
                                        value={user.role}
                                        onChange={(e) => handleRoleChange(user.id, e.target.value as User['role'])}
                                        className="text-sm rounded-lg px-3 py-1.5 border border-gray-300 font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUsers;
