import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShopStore } from '../store/useShopStore';
import { ShoppingCart, Package } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { products, addToCart } = useShopStore();
    const [added, setAdded] = useState(false);

    const product = products.find((p) => p.id === id);

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <h2 className="text-2xl font-bold text-gray-900">상품을 찾을 수 없습니다.</h2>
                <button
                    onClick={() => navigate('/')}
                    className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                    돌아가기
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="max-w-5xl mx-auto bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/2 aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-100 p-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain rounded-lg"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x600?text=No+Image';
                    }}
                />
            </div>

            <div className="flex-1 flex flex-col">
                <div className="mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                        <Package size={14} /> Shop Test
                    </span>
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                    {product.name}
                </h1>

                <div className="mt-8 pb-8 border-b border-gray-100">
                    <p className="text-3xl font-bold text-gray-900">
                        {product.price.toLocaleString()}<span className="text-xl font-medium text-gray-500 ml-1">원</span>
                    </p>
                </div>

                <div className="mt-8 flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 tracking-wider uppercase">상품 설명</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        {product.description}
                    </p>
                </div>

                <div className="mt-8 space-y-4">
                    {product.stock <= 0 ? (
                        <div className="w-full py-4 bg-red-50 text-red-600 font-bold text-center rounded-xl border border-red-200">
                            현재 품절된 상품입니다.
                        </div>
                    ) : (
                        <button
                            onClick={handleAddToCart}
                            className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl text-lg font-bold transition-all duration-300 shadow-sm ${added
                                    ? 'bg-green-500 text-white shadow-green-200'
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-0.5'
                                }`}
                        >
                            <ShoppingCart size={22} className={added ? '' : 'animate-bounce-slow'} />
                            {added ? '장바구니에 담겼습니다!' : '장바구니 담기'}
                        </button>
                    )}
                    <p className="text-center text-sm text-gray-500">
                        남은 재고: <span className="font-semibold text-gray-700">{product.stock}개</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
