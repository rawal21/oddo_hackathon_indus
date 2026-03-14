import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Package, Tag, DollarSign, AlertCircle, Hash } from 'lucide-react';
import { useCreateProductMutation } from './productsApi';
import { useGetCategoriesQuery } from '../categories/categoriesApi';
import { toast } from 'react-hot-toast';
import Button from '../../components/common/Button';
import { createProductSchema, type CreateProductInput } from './product.validation';

interface CreateProductModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CreateProductModal = ({ isOpen, onClose }: CreateProductModalProps) => {
    const [createProduct, { isLoading }] = useCreateProductMutation();
    const { data: categories } = useGetCategoriesQuery(undefined);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateProductInput>({
        resolver: zodResolver(createProductSchema) as any,
        defaultValues: {
            unitOfMeasure: 'pcs',
            reorderLevel: 10,
            price: 0,
        }
    });

    const onSubmit: SubmitHandler<CreateProductInput> = async (data) => {
        try {
            await createProduct(data).unwrap();
            toast.success('Product created successfully');
            reset();
            onClose();
        } catch (err: any) {
            // Error handled by global interceptor
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border border-slate-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 border border-indigo-100">
                            <Package size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Add New Product</h2>
                            <p className="text-xs text-slate-500 mt-0.5">Register a new item in your catalog</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                <Package size={12} /> Product Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                {...register('name')}
                                placeholder="e.g. Ergonomic Office Chair"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm"
                            />
                            {errors.name && <p className="text-red-500 text-[10px] font-medium ml-1">{errors.name.message}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <Hash size={12} /> SKU <span className="text-red-500">*</span>
                                </label>
                                <input
                                    {...register('sku')}
                                    placeholder="CHAIR-001"
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm uppercase font-mono"
                                />
                                {errors.sku && <p className="text-red-500 text-[10px] font-medium ml-1">{errors.sku.message}</p>}
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <Tag size={12} /> Category
                                </label>
                                <select
                                    {...register('categoryId')}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm bg-white"
                                >
                                    <option value="">Select Category</option>
                                    {categories?.map((cat: any) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <DollarSign size={12} /> Price <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                                    <input
                                        type="number"
                                        step="0.01"
                                        {...register('price')}
                                        className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-semibold"
                                    />
                                </div>
                                {errors.price && <p className="text-red-500 text-[10px] font-medium ml-1">{errors.price.message}</p>}
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <AlertCircle size={12} /> Min Qty (Alert) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    {...register('reorderLevel')}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm"
                                />
                                {errors.reorderLevel && <p className="text-red-500 text-[10px] font-medium ml-1">{errors.reorderLevel.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Unit of Measure <span className="text-red-500">*</span></label>
                            <input
                                {...register('unitOfMeasure')}
                                placeholder="pcs, boxes, kg..."
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm"
                            />
                            {errors.unitOfMeasure && <p className="text-red-500 text-[10px] font-medium ml-1">{errors.unitOfMeasure.message}</p>}
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            isLoading={isLoading}
                            className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                        >
                            Create Product
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateProductModal;
