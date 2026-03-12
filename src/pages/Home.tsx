import React from 'react';
import { Link } from 'react-router-dom';
import { useShopStore } from '../store/useShopStore';

const Home = () => {
    const { products } = useShopStore();

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Today's Deals</h1>
                    <p className="mt-2 text-gray-500">Discover our test products</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/500x400?text=No+Image';
                                }}
                            />
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                                <span className="text-xl font-bold text-indigo-600">
                                    {product.price.toLocaleString()}원
                                </span>
                                {product.stock <= 0 ? (
                                    <span className="text-xs font-medium text-red-500 bg-red-50 px-2 py-1 rounded-full">품절</span>
                                ) : (
                                    <span className="text-xs font-medium text-gray-400">재고: {product.stock}개</span>
                                )}
                            </div>
                        </div>
                    </Link>
                ))}
                {products.length === 0 && (
                    <div className="col-span-full py-20 text-center flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-gray-300">
                        <p className="text-gray-500">등록된 상품이 없습니다.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
