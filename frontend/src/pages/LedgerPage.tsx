import { useState } from 'react';
import { useGetLedgerQuery } from '../features/ledger/ledgerApi';
import {
    History,
    Search,
    ArrowUpRight,
    ArrowDownLeft,
    ArrowRightLeft,
    Settings2,
    Filter,
    Package
} from 'lucide-react';
import { clsx } from 'clsx';

const LedgerPage = () => {
    const [page, setPage] = useState(1);
    const { data: response, isLoading } = useGetLedgerQuery({ page });
    const entries = response?.data || [];
    const pagination = response?.pagination;

    const getTypeStyles = (type: string) => {
        switch (type) {
            case 'IN': return 'bg-green-100 text-green-700 border-green-200';
            case 'OUT': return 'bg-red-100 text-red-700 border-red-200';
            case 'TRANSFER_IN':
            case 'TRANSFER_OUT': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'ADJUSTMENT': return 'bg-amber-100 text-amber-700 border-amber-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'IN': return <ArrowDownLeft size={14} />;
            case 'OUT': return <ArrowUpRight size={14} />;
            case 'TRANSFER_IN':
            case 'TRANSFER_OUT': return <ArrowRightLeft size={14} />;
            case 'ADJUSTMENT': return <Settings2 size={14} />;
            default: return <History size={14} />;
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Stock Ledger</h1>
                    <p className="text-sm text-slate-500">Comprehensive audit trail of all inventory movements</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm text-sm">
                        <Filter size={16} />
                        Filter
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by product, SKU or reference..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Date & Time</th>
                                <th className="px-6 py-4">Product</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">Operation Type</th>
                                <th className="px-6 py-4">Reference</th>
                                <th className="px-6 py-4 text-right">Change</th>
                                <th className="px-6 py-4 text-right">New Balance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {entries.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400 italic">
                                        No ledger entries found. Perform stock operations to see history.
                                    </td>
                                </tr>
                            ) : entries.map((entry: any) => (
                                <tr key={entry.id} className="hover:bg-slate-50/80 transition-all">
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-slate-900 font-medium">
                                            {entry.createdAt ? new Date(entry.createdAt).toLocaleDateString() : 'N/A'}
                                        </div>
                                        <div className="text-[10px] text-slate-400">
                                            {entry.createdAt ? new Date(entry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                                                <Package size={16} />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-900">{entry.productName}</div>
                                                <div className="text-[10px] text-slate-400 font-mono">{entry.sku}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-slate-700">{entry.locationName}</div>
                                        <div className="text-[10px] text-slate-400">{entry.warehouseName}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={clsx(
                                            "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider",
                                            getTypeStyles(entry.type)
                                        )}>
                                            {getTypeIcon(entry.type)}
                                            {entry.type?.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-mono text-slate-500">
                                        {entry.referenceId?.substring(0, 8)}...
                                    </td>
                                    <td className={clsx(
                                        "px-6 py-4 text-right font-bold text-sm",
                                        entry.quantity > 0 ? "text-green-600" : "text-red-600"
                                    )}>
                                        {entry.quantity > 0 ? `+${entry.quantity}` : entry.quantity}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="text-sm font-bold text-slate-900">N/A</div>
                                        <div className="text-[10px] text-slate-400 uppercase font-semibold tracking-tighter">Current</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {pagination && pagination.totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <div className="text-xs text-slate-500">
                            Showing page {page} of {pagination.totalPages}
                        </div>
                        <div className="flex gap-2">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                                className="px-3 py-1 border border-slate-200 rounded text-xs font-medium hover:bg-white disabled:opacity-40 transition-all bg-slate-50 shadow-sm"
                            >
                                Previous
                            </button>
                            <button
                                disabled={page >= pagination.totalPages}
                                onClick={() => setPage(page + 1)}
                                className="px-3 py-1 border border-slate-200 rounded text-xs font-medium hover:bg-white disabled:opacity-40 transition-all bg-slate-50 shadow-sm"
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

export default LedgerPage;
