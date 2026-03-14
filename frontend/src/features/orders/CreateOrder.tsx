import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { selectCartItems, selectCartTotal, removeFromCart, updateCartQuantity, clearCart } from './cartSlice';
import { useCreateOrderMutation } from './ordersApi';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';
import { Trash2 } from 'lucide-react';

const CreateOrder = () => {
    const cartItems = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [createOrder, { isLoading }] = useCreateOrderMutation();

    const handleCreateOrder = async () => {
        if (cartItems.length === 0) return;

        const orderData = {
            items: cartItems.map((item) => ({
                product: item.product._id,
                quantity: item.quantity,
            })),
        };

        try {
            await createOrder(orderData).unwrap();
            dispatch(clearCart());
            toast.success('Order placed successfully!');
            navigate('/dashboard/orders');
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to place order');
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                <p className="text-gray-600 mb-8">Add some products to your cart to get started.</p>
                <Link to="/dashboard/products">
                    <Button className="w-auto inline-flex">Browse Products</Button>
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Shopping Cart</h1>
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <ul className="divide-y divide-gray-200">
                    {cartItems.map((item) => (
                        <li key={item.product._id} className="p-4 flex items-center justify-between sm:px-6">
                            <div className="flex-1 flex flex-col">
                                <span className="font-medium text-gray-900">{item.product.name}</span>
                                <span className="text-sm text-gray-500">${item.product.price} each</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="w-20">
                                    <input
                                        type="number"
                                        min="1"
                                        max={item.product.quantity}
                                        value={item.quantity}
                                        onChange={(e) => {
                                            const qty = parseInt(e.target.value);
                                            if (qty > 0 && qty <= item.product.quantity) {
                                                dispatch(updateCartQuantity({ productId: item.product._id, quantity: qty }));
                                            }
                                        }}
                                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                    />
                                </div>
                                <span className="font-medium text-gray-900 w-24 text-right">
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => dispatch(removeFromCart(item.product._id))}
                                    className="text-red-600 hover:text-red-900"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="bg-gray-50 px-4 py-4 sm:px-6 flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Total: ${total.toFixed(2)}</span>
                    <div className="w-40">
                        <Button onClick={handleCreateOrder} isLoading={isLoading}>
                            Checkout
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateOrder;
