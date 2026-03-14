import { useState } from 'react';
import { useGetReceiptsQuery } from '../features/receipts/receiptsApi';
import CreateReceiptModal from '../features/receipts/CreateReceiptModal';
import ReceiptDetailsModal from '../features/receipts/ReceiptDetailsModal';
import {
    Plus,
    Search,
    ChevronRight,
    Truck,
    Calendar,
    MapPin,
    CheckCircle2,
    Clock,
    XCircle,
    FileText
} from 'lucide-react';
import { clsx } from 'clsx';
import Skeleton from '../components/common/Skeleton';

const ReceiptsPage = () => {
    const [page, setPage] = useState(1);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedReceiptId, setSelectedReceiptId] = useState<string | null>(null);
    const { data, isLoading } = useGetReceiptsQuery({ page });

    const receipts = data || [];

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'DONE': return 'bg-green-100 text-green-700 border-green-200';
            case 'READY': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'DRAFT': return 'bg-slate-100 text-slate-700 border-slate-200';
            case 'CANCELED': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-50 text-slate-500 border-slate-100';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'DONE': return <CheckCircle2 size={12} />;
            case 'READY': return <Clock size={12} />;
            case 'CANCELED': return <XCircle size={12} />;
            default: return <Clock size={12} />;
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden p-6 space-y-6">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <Skeleton className="h-12 w-12 rounded-xl" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-3 w-1/2" />
                            </div>
                            <Skeleton className="h-10 w-10 rounded-lg" />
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
                    <h1 className="text-2xl font-bold text-slate-900">Receipts</h1>
                    <p className="text-sm text-slate-500">Track and manage incoming stock from suppliers</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2 transition-all shadow-sm"
                >
                    <Plus size={18} />
                    New Receipt
                </button>
            </div>

            <CreateReceiptModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />

            <ReceiptDetailsModal
                receiptId={selectedReceiptId}
                onClose={() => setSelectedReceiptId(null)}
            />

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by reference or supplier..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-100">
                    {receipts.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                                <FileText size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900">No receipts yet</h3>
                            <p className="text-slate-500 text-sm mt-1">Start by creating your first stock receipt from a supplier.</p>
                        </div>
                    ) : receipts.map((receipt: any) => (
                        <div
                            key={receipt.id}
                            onClick={() => setSelectedReceiptId(receipt.id)}
                            className="p-6 hover:bg-slate-50 transition-all group flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer"
                        >
                            <div className="flex items-start gap-4">
                                <div className={clsx(
                                    "w-12 h-12 rounded-xl flex items-center justify-center border transition-all shadow-sm",
                                    receipt.status === 'DONE' ? "bg-green-50 border-green-100 text-green-600" : "bg-blue-50 border-blue-100 text-blue-600"
                                )}>
                                    <Truck size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-slate-900">{receipt.reference}</span>
                                        <span className={clsx(
                                            "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider",
                                            getStatusStyles(receipt.status)
                                        )}>
                                            {getStatusIcon(receipt.status)}
                                            {receipt.status}
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-medium italic text-slate-500">
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <Truck size={14} className="text-slate-400" />
                                            {receipt.supplier?.name}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <Calendar size={14} className="text-slate-400" />
                                            {new Date(receipt.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <MapPin size={14} className="text-slate-400" />
                                            {receipt.targetLocation?.name} ({receipt.warehouse?.name})
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 pt-4 lg:pt-0">
                                <div className="text-right">
                                    <div className="text-xs text-slate-400 uppercase font-semibold">Total Items</div>
                                    <div className="text-lg font-bold text-slate-900">{receipt.items?.length || 0}</div>
                                </div>
                                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50 transition-all">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {data?.pagination && data.pagination.totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-2">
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
                )}
            </div>
        </div>
    );
};

export default ReceiptsPage;
