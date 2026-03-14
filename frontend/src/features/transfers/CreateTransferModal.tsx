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
import { useCreateTransferMutation } from './transfersApi';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';

const schema = yup.object({
    sourceWarehouseId: yup.string().required('Source warehouse is required'),
    sourceLocationId: yup.string().required('Source location is required'),
    destinationWarehouseId: yup.string().required('Destination warehouse is required'),
    destinationLocationId: yup.string().required('Destination location is required'),
    lines: yup.array().of(
        yup.object({
            productId: yup.string().required('Product is required'),
            quantity: yup.number().min(1, 'Quantity must be at least 1').required('Req'),
        })
    ).min(1, 'At least one product is required'),
}).required();

interface CreateTransferModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CreateTransferModal = ({ isOpen, onClose }: CreateTransferModalProps) => {
    const { data: warehouses } = useGetWarehousesQuery();
    const { data: locations } = useGetLocationsQuery();
    const { data: productsData } = useGetProductsQuery({});
    const [createTransfer, { isLoading }] = useCreateTransferMutation();

    const products = productsData?.data || [];

    const { register, control, handleSubmit, watch, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            lines: [{ productId: '', quantity: 1 }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'lines'
    });

    const sourceWarehouseId = watch('sourceWarehouseId');
    const destWarehouseId = watch('destinationWarehouseId');

    const sourceLocations = locations?.filter((loc: Location) => loc.warehouseId === sourceWarehouseId) || [];
    const destLocations = locations?.filter((loc: Location) => loc.warehouseId === destWarehouseId) || [];

    const onSubmit = async (data: any) => {
        try {
            await createTransfer(data).unwrap();
            toast.success('Transfer recorded');
            onClose();
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to record transfer');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">New Internal Transfer</h2>
                        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Stock movement between locations</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto flex-1 p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4 bg-indigo-50/30 p-4 rounded-xl border border-indigo-100/50">
                            <h4 className="text-[10px] font-bold text-indigo-500 uppercase flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> Source (From)
                            </h4>
                            <div className="space-y-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Warehouse</label>
                                    <select
                                        {...register('sourceWarehouseId')}
                                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                                    >
                                        <option value="">Select</option>
                                        {warehouses?.map((w: Warehouse) => <option key={w.id} value={w.id}>{w.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Location</label>
                                    <select
                                        {...register('sourceLocationId')}
                                        disabled={!sourceWarehouseId}
                                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm bg-white disabled:bg-slate-50"
                                    >
                                        <option value="">Select</option>
                                        {sourceLocations.map((l: Location) => <option key={l.id} value={l.id}>{l.name}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 bg-emerald-50/30 p-4 rounded-xl border border-emerald-100/50">
                            <h4 className="text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Destination (To)
                            </h4>
                            <div className="space-y-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Warehouse</label>
                                    <select
                                        {...register('destinationWarehouseId')}
                                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm bg-white"
                                    >
                                        <option value="">Select</option>
                                        {warehouses?.map((w: Warehouse) => <option key={w.id} value={w.id}>{w.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Location</label>
                                    <select
                                        {...register('destinationLocationId')}
                                        disabled={!destWarehouseId}
                                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm bg-white disabled:bg-slate-50"
                                    >
                                        <option value="">Select</option>
                                        {destLocations.map((l: Location) => <option key={l.id} value={l.id}>{l.name}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                <Package size={16} className="text-indigo-500" />
                                Transfer Lines
                            </h3>
                            <button
                                type="button"
                                onClick={() => append({ productId: '', quantity: 1 })}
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
                                            {...register(`lines.${index}.productId` as const)}
                                            className="w-full px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                                        >
                                            <option value="">Select Product</option>
                                            {products.map((p: Product) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                                        </select>
                                    </div>
                                    <div className="w-24 space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Qty</label>
                                        <input
                                            type="number"
                                            {...register(`lines.${index}.quantity` as const)}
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
                            {errors.lines && <p className="text-red-500 text-[10px] font-medium">{errors.lines.message}</p>}
                        </div>
                    </div>
                </form>

                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3 justify-end shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
                    <Button onClick={handleSubmit(onSubmit)} isLoading={isLoading}>Start Transfer</Button>
                </div>
            </div>
        </div>
    );
};

export default CreateTransferModal;
