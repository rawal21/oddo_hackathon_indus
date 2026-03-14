import {
    X,
    Truck,
    MapPin,
    Calendar,
    Package,
    AlertCircle
} from 'lucide-react';
import { useGetDeliveryByIdQuery, useValidateDeliveryMutation } from './deliveriesApi';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';
import { clsx } from 'clsx';

interface DeliveryDetailsModalProps {
    deliveryId: string | null;
    onClose: () => void;
}

const DeliveryDetailsModal = ({ deliveryId, onClose }: DeliveryDetailsModalProps) => {
    const { data: delivery, isLoading } = useGetDeliveryByIdQuery(deliveryId || '', { skip: !deliveryId });
    const [validateDelivery, { isLoading: isValidating }] = useValidateDeliveryMutation();

    const handleValidate = async () => {
        if (!deliveryId) return;
        try {
            await validateDelivery(deliveryId).unwrap();
            toast.success('Inventory updated & shipping validated');
            onClose();
        } catch (err: any) {
            toast.error(err?.data?.message || 'Picking validation failed');
        }
    };

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'DONE': return 'bg-green-100 text-green-700 border-green-200';
            case 'READY': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'WAITING': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'DRAFT': return 'bg-slate-100 text-slate-700 border-slate-200';
            case 'CANCELED': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-50 text-slate-500 border-slate-100';
        }
    };

    if (!deliveryId) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 border border-indigo-100">
                            <Truck size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">{isLoading ? 'Loading...' : (delivery?.customerReference || `DEL-${delivery?.id.slice(0, 8)}`)}</h2>
                            <div className="flex items-center gap-2 mt-0.5">
                                {delivery && (
                                    <span className={clsx(
                                        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider",
                                        getStatusStyles(delivery.status)
                                    )}>
                                        {delivery.status}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                {isLoading ? (
                    <div className="p-12 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>
                ) : delivery ? (
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Package size={18} className="text-slate-400" />
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase">Customer</label>
                                        <p className="text-sm font-semibold text-slate-700">{delivery.customerName || 'No Customer Assigned'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Calendar size={18} className="text-slate-400" />
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase">Order Date</label>
                                        <p className="text-sm font-semibold text-slate-700">{new Date(delivery.createdAt).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <MapPin size={18} className="text-slate-400" />
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase">Source Location</label>
                                        <p className="text-sm font-semibold text-slate-700">{delivery.sourceLocation?.name}</p>
                                        <p className="text-[10px] text-slate-400">{delivery.warehouse?.name}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
                                <Package size={16} className="text-indigo-500" />
                                Items to Pick
                            </h3>
                            <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-100 text-slate-500 uppercase text-[10px] font-bold">
                                        <tr>
                                            <th className="px-4 py-2">Product</th>
                                            <th className="px-4 py-2 text-right">Qty</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200">
                                        {delivery.items?.map((line: any) => (
                                            <tr key={line.id}>
                                                <td className="px-4 py-3 font-medium text-slate-700">
                                                    {line.product?.name}
                                                    <div className="text-[10px] text-slate-400 font-mono">{line.product?.sku}</div>
                                                </td>
                                                <td className="px-4 py-3 text-right font-bold text-slate-900">{line.quantity}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {(delivery.status === 'READY') && (
                            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-3">
                                <AlertCircle className="text-indigo-500 shrink-0" size={20} />
                                <p className="text-xs text-indigo-700 leading-relaxed font-medium">
                                    This delivery is <strong>READY</strong> for shipping. Validating it will deduct the items from your inventory and marks it as <strong>DONE</strong>.
                                </p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="p-12 text-center text-slate-400 italic">No delivery found.</div>
                )}

                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3 justify-end shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <Button variant="secondary" onClick={onClose}>Close</Button>
                    {(delivery?.status === 'READY' || delivery?.status === 'DRAFT') && (
                        <Button onClick={handleValidate} isLoading={isValidating}>
                            Validate & Ship
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DeliveryDetailsModal;
