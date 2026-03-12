import React, { useState } from 'react';
import { useShopStore, Product } from '../../store/useShopStore';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const AdminProducts = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useShopStore();
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [formData, setFormData] = useState<Omit<Product, 'id'>>({
        name: '', price: 0, description: '', image: '', stock: 0
    });

    const handleEdit = (product: Product) => {
        setIsEditing(product.id);
        setFormData({
            name: product.name,
            price: product.price,
            description: product.description,
            image: product.image,
            stock: product.stock,
        });
    };

    const handleSave = () => {
        if (isEditing) {
            if (isEditing === 'new') {
                addProduct(formData);
            } else {
                updateProduct(isEditing, formData);
            }
            setIsEditing(null);
        }
    };

    const handleDelete = (id: string) => {
        if (window.confirm('정말 삭제하시겠습니까?')) {
            deleteProduct(id);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">상품 관리</h2>
                <button
                    onClick={() => {
                        setIsEditing('new');
                        setFormData({ name: '', price: 0, description: '', image: '', stock: 0 });
                    }}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors"
                >
                    <Plus size={16} /> 새 상품 등록
                </button>
            </div>

            {isEditing && (
                <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                    <h3 className="font-semibold mb-4 text-gray-900">{isEditing === 'new' ? '신규 상품 등록' : '상품 수정'}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">상품명</label>
                            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 border rounded-lg shadow-sm" />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">가격</label>
                            <input type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} className="w-full px-3 py-2 border rounded-lg shadow-sm" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm text-gray-600 mb-1">이미지 URL</label>
                            <input type="text" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="w-full px-3 py-2 border rounded-lg shadow-sm" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm text-gray-600 mb-1">설명</label>
                            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full px-3 py-2 border rounded-lg shadow-sm h-24" />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">재고</label>
                            <input type="number" value={formData.stock} onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })} className="w-full px-3 py-2 border rounded-lg shadow-sm" />
                        </div>
                    </div>
                    <div className="flex gap-2 justify-end mt-4">
                        <button onClick={() => setIsEditing(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg text-sm font-medium">취소</button>
                        <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">저장</button>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-200 text-sm text-gray-500">
                            <th className="py-3 px-4 font-medium min-w-[300px]">상품</th>
                            <th className="py-3 px-4 font-medium">가격</th>
                            <th className="py-3 px-4 font-medium">재고</th>
                            <th className="py-3 px-4 font-medium text-right">관리</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map(p => (
                            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 px-4">
                                    <div className="flex items-center gap-3">
                                        <img src={p.image} className="w-12 h-12 object-cover rounded-lg border bg-white" alt="product" />
                                        <div>
                                            <p className="font-medium text-gray-900">{p.name}</p>
                                            <p className="text-xs text-gray-500 truncate max-w-[200px]">{p.description}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-3 px-4 font-medium">{p.price.toLocaleString()}원</td>
                                <td className="py-3 px-4 text-sm">{p.stock}개</td>
                                <td className="py-3 px-4 text-right">
                                    <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-indigo-600 transition"><Edit2 size={18} /></button>
                                    <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-600 transition ml-1"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
