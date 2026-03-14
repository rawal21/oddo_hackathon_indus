import { useState } from 'react';
import { useGetProductsQuery } from './productsApi';
import type { Product } from './productsApi';
import CreateProductModal from './CreateProductModal';
import {
    Search,
    Plus,
    Filter,
    MoreVertical,
    AlertTriangle,
    Package,
    Layers
} from 'lucide-react';
import { clsx } from 'clsx';
import Skeleton from '../../components/common/Skeleton';

const ProductList = () => {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const { data, isLoading } = useGetProductsQuery({ search, page });
    const products = data?.data || [];

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'NORMAL': return 'bg-green-100 text-green-700 border-green-200';
            case 'LOW': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'OUT': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <Skeleton className="h-10 w-full" />
                    </div>
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="p-4 border-b border-slate-100 flex gap-4">
                            <Skeleton className="h-12 w-12 rounded-lg" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-3 w-1/6" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Products</h1>
                    <p className="text-sm text-slate-500">Manage your inventory catalog and master data</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2 transition-all shadow-sm"
                >
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            <CreateProductModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50/50">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by SKU, Name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all bg-white">
                            <Filter size={16} />
                            Filters
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product Info</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Onhand</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-20  text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                                                <Package size={32} />
                                            </div>
                                            <h3 className="text-lg font-semibold text-slate-900">No products found</h3>
                                            <p className="text-sm text-slate-500 max-w-xs mx-auto">
                                                We couldn't find any products matching your search criteria. Try adjusting your filters.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : products.map((product: Product) => (
                                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 group-hover:bg-white group-hover:border-indigo-100 group-hover:text-indigo-500 transition-all">
                                                <Package size={20} />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 text-sm">{product.name}</div>
                                                <div className="text-xs font-mono text-slate-500 mt-0.5">{product.sku}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5 text-slate-600 text-sm">
                                            <Layers size={14} className="text-slate-400" />
                                            {product.category?.name || 'Uncategorized'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={clsx(
                                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border",
                                            getStatusStyles(product.stockStatus)
                                        )}>
                                            {product.stockStatus === 'LOW' && <AlertTriangle size={12} />}
                                            {product.stockStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-semibold text-slate-900">
                                            {product.quantity} <span className="text-xs text-slate-400 font-normal uppercase"> {product.unitOfMeasure}</span>
                                        </div>
                                        <div className="text-[10px] text-slate-400 mt-0.5">Min: {product.reorderLevel}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-bold text-slate-700">${(product.price || 0).toFixed(2)}</div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-indigo-600 p-1 hover:bg-slate-100 rounded transition-all">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {data?.pagination && (
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                            Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, data.pagination.total)} of {data.pagination.total} products
                        </span>
                        <div className="flex gap-2">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                                className="px-3 py-1 border border-slate-200 rounded text-xs font-medium hover:bg-white disabled:opacity-40 transition-all bg-slate-50"
                            >
                                Previous
                            </button>
                            <button
                                disabled={page >= data.pagination.totalPages}
                                onClick={() => setPage(page + 1)}
                                className="px-3 py-1 border border-slate-200 rounded text-xs font-medium hover:bg-white disabled:opacity-40 transition-all bg-slate-50"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
