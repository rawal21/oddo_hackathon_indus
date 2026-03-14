import { useState } from 'react';
import { useGetAdjustmentsQuery } from '../features/adjustments/adjustmentsApi';
import CreateAdjustmentModal from '../features/adjustments/CreateAdjustmentModal';
import AdjustmentDetailsModal from '../features/adjustments/AdjustmentDetailsModal';
import {
    Plus,
    Search,
    ChevronRight,
    Settings2,
    Calendar,
    MapPin,
    AlertCircle
} from 'lucide-react';
import { clsx } from 'clsx';

const AdjustmentsPage = () => {
    const [page, setPage] = useState(1);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedAdjustmentId, setSelectedAdjustmentId] = useState<string | null>(null);
    const { data: adjustments, isLoading } = useGetAdjustmentsQuery({ page });

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'DONE': return 'bg-green-100 text-green-700 border-green-200';
            case 'DRAFT': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'CANCELED': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-50 text-slate-500 border-slate-100';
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
                    <h1 className="text-2xl font-bold text-slate-900">Inventory Adjustments</h1>
                    <p className="text-sm text-slate-500">Correct stock levels and record damages/losses</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2 transition-all shadow-sm"
                >
                    <Plus size={18} />
                    New Adjustment
                </button>
            </div>

            <CreateAdjustmentModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />

            <AdjustmentDetailsModal
                adjustmentId={selectedAdjustmentId}
                onClose={() => setSelectedAdjustmentId(null)}
            />

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by reference..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-100">
                    {adjustments.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                                <Settings2 size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900">No adjustments yet</h3>
                            <p className="text-slate-500 text-sm mt-1">Stock levels are perfect! Adjustments are used to fix discrepancies.</p>
                        </div>
                    ) : adjustments.map((adjustment: any) => (
                        <div
                            key={adjustment.id}
                            onClick={() => setSelectedAdjustmentId(adjustment.id)}
                            className="p-6 hover:bg-slate-50 transition-all group flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer"
                        >
                            <div className="flex items-start gap-4">
                                <div className={clsx(
                                    "w-12 h-12 rounded-xl flex items-center justify-center border transition-all shadow-sm",
                                    adjustment.status === 'DONE' ? "bg-green-50 border-green-100 text-green-600" : "bg-amber-50 border-amber-100 text-amber-600"
                                )}>
                                    <Settings2 size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-slate-900">{adjustment.reference}</span>
                                        <span className={clsx(
                                            "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider",
                                            getStatusStyles(adjustment.status)
                                        )}>
                                            {adjustment.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 italic truncate max-w-md">"{adjustment.reason}"</p>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 font-medium italic text-slate-500">
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <MapPin size={14} className="text-slate-400" />
                                            {adjustment.location?.name || 'N/A'} ({adjustment.warehouse?.name || 'N/A'})
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <Calendar size={14} className="text-slate-400" />
                                            {adjustment.createdAt ? new Date(adjustment.createdAt).toLocaleDateString() : 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 pt-4 lg:pt-0">
                                <div className="text-right">
                                    <div className="text-xs text-slate-400 uppercase font-semibold">Total Items</div>
                                    <div className="text-lg font-bold text-slate-900">{adjustment.items?.length || 0}</div>
                                </div>
                                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50 transition-all">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Adjustments currently don't return pagination in service */}
            </div>

            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-blue-500 shrink-0" size={20} />
                <p className="text-xs text-blue-700 leading-relaxed">
                    <strong>Note:</strong> Inventory adjustments are recorded as stock ledger entries. Positive quantities increase stock, negative quantities decrease stock. Use this for breakage, loss, or manual cycle counts.
                </p>
            </div>
        </div>
    );
};

export default AdjustmentsPage;
