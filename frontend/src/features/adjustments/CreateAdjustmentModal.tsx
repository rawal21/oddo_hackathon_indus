import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
    X,
    Trash2,
    Plus,
    Package
} from 'lucide-react';
import { useGetWarehousesQuery, useGetLocationsQuery } from '../settings/settingsApi';
import type { Warehouse, Location } from '../settings/settingsApi';
import { useGetProductsQuery } from '../products/productsApi';
import type { Product } from '../products/productsApi';
import { useCreateAdjustmentMutation } from './adjustmentsApi';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';

const schema = yup.object({
    reason: yup.string().required('Reason is required'),
    warehouseId: yup.string().required('Warehouse is required'),
    locationId: yup.string().required('Location is required'),
    items: yup.array().of(
        yup.object({
            productId: yup.string().required('Product is required'),
            quantity: yup.number().required('Req'),
        })
    ).min(1, 'At least one product is required'),
}).required();

interface CreateAdjustmentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CreateAdjustmentModal = ({ isOpen, onClose }: CreateAdjustmentModalProps) => {
    const { data: warehouses } = useGetWarehousesQuery();
    const { data: locations } = useGetLocationsQuery();
    const { data: productsData } = useGetProductsQuery({});
    const [createAdjustment, { isLoading }] = useCreateAdjustmentMutation();

    const products = productsData?.data || [];

    const { register, control, handleSubmit, watch, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            reason: '',
            items: [{ productId: '', quantity: 0 }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items'
    });

    const selectedWarehouseId = watch('warehouseId');
    const filteredLocations = locations?.filter((loc: Location) => loc.warehouseId === selectedWarehouseId) || [];

    const onSubmit = async (data: any) => {
        try {
            await createAdjustment(data).unwrap();
            toast.success('Adjustment saved');
            onClose();
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to save adjustment');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Inventory Adjustment</h2>
                        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Correct stock discrepancies</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto flex-1 p-6 space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Reason for Adjustment</label>
                            <textarea
                                {...register('reason')}
                                rows={2}
                                placeholder="e.g. Damage during handling, manual count mismatch..."
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm resize-none"
                            />
                            {errors.reason && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.reason.message}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Warehouse</label>
                                <select
                                    {...register('warehouseId')}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
                                >
                                    <option value="">Select Warehouse</option>
                                    {warehouses?.map((w: Warehouse) => <option key={w.id} value={w.id}>{w.name}</option>)}
                                </select>
                                {errors.warehouseId && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.warehouseId.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Location</label>
                                <select
                                    {...register('locationId')}
                                    disabled={!selectedWarehouseId}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm disabled:bg-slate-50"
                                >
                                    <option value="">Select Location</option>
                                    {filteredLocations.map((l: Location) => <option key={l.id} value={l.id}>{l.name}</option>)}
                                </select>
                                {errors.locationId && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.locationId.message}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                <Package size={16} className="text-indigo-500" />
                                Adjustment Lines
                            </h3>
                            <button
                                type="button"
                                onClick={() => append({ productId: '', quantity: 0 })}
                                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded"
                            >
                                <Plus size={14} /> Add Line
                            </button>
                        </div>

                        <div className="space-y-3">
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex gap-3 items-end bg-slate-50 p-3 rounded-xl border border-slate-100 group">
                                    <div className="flex-1 space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Product</label>
                                        <select
                                            {...register(`items.${index}.productId` as const)}
                                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                                        >
                                            <option value="">Select Product</option>
                                            {products.map((p: Product) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                                        </select>
                                    </div>
                                    <div className="w-24 space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Adjustment Qty</label>
                                        <input
                                            type="number"
                                            step="any"
                                            placeholder="+/-"
                                            {...register(`items.${index}.quantity` as const)}
                                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => remove(index)}
                                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg mb-0.5 transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                            {errors.items && <p className="text-red-500 text-[10px] font-medium">{errors.items.message}</p>}
                        </div>
                        <p className="text-[10px] text-slate-400 italic">Use positive numbers (+5) to add stock, and negative numbers (-2) to remove stock.</p>
                    </div>
                </form>

                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3 justify-end shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
                    <Button onClick={handleSubmit(onSubmit)} isLoading={isLoading}>Save Adjustment</Button>
                </div>
            </div>
        </div>
    );
};

export default CreateAdjustmentModal;
