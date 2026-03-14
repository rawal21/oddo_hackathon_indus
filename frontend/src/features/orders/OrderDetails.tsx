import { useParams, useNavigate } from 'react-router-dom';
import { useGetOrderByIdQuery, useCancelOrderMutation, useCompleteOrderMutation } from './ordersApi';
import Button from '../../components/common/Button';
import clsx from 'clsx';
import { ArrowLeft, XCircle, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const OrderDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { data , isLoading, isError } = useGetOrderByIdQuery(id as string);
    const order = data;

    const [cancelOrder, { isLoading: isCancelling }] = useCancelOrderMutation();
    const [completeOrder, { isLoading: isCompleting }] = useCompleteOrderMutation();

    const handleCancelOrder = async () => {
        if (!window.confirm('Are you sure you want to cancel this order?')) {
            return;
        }
        try {
            await cancelOrder(id as string).unwrap();
            toast.success('Order cancelled successfully');
        } catch (error) {
            toast.error('Failed to cancel order');
        }
    };

    const handleCompleteOrder = async () => {
        try {
            await completeOrder(id as string).unwrap();
            toast.success('Order completed successfully');
        } catch (error) {
            toast.error('Failed to complete order');
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (isError || !order) {
        return <div className="text-red-600">Order not found.</div>;
    }

    return (
        <div>
            <div className="mb-6 flex justify-between items-center flex-wrap gap-4">
                <Button variant="secondary" onClick={() => navigate('/dashboard/orders')} className="w-auto inline-flex items-center">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
                </Button>
                <div className="flex space-x-2">
                    {order.status === 'pending' && (
                        <>
                            <Button variant="danger" onClick={handleCancelOrder} isLoading={isCancelling} className="w-auto inline-flex items-center bg-red-600 hover:bg-red-700 text-white">
                                <XCircle className="h-4 w-4 mr-2" /> Cancel Order
                            </Button>
                            <Button variant="primary" onClick={handleCompleteOrder} isLoading={isCompleting} className="w-auto inline-flex items-center bg-green-600 hover:bg-green-700 text-white">
                                <CheckCircle className="h-4 w-4 mr-2" /> Complete Order
                            </Button>
                        </>
                    )}
                </div>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Order Details
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            #{order._id}
                        </p>
                    </div>
                    <span className={clsx(
                        "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                        order.status === 'completed' ? "bg-green-100 text-green-800" :
                            order.status === 'cancelled' ? "bg-red-100 text-red-800" :
                                "bg-yellow-100 text-yellow-800"
                    )}>
                        {order.status}
                    </span>
                </div>
                <div className="border-t border-gray-200">
                    <dl>
                        <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Placed On</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                {new Date(order.createdAt).toLocaleString()}
                            </dd>
                        </div>
                        <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Total Amount</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-bold">
                                ${order.totalAmount}
                            </dd>
                        </div>
                        <div className="bg-gray-50 px-4 py-5 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500 mb-4">Items</dt>
                            <ul className="divide-y divide-gray-200">
                                {order.items.map((item) => (
                                    <li key={item._id} className="py-2 flex justify-between">
                                        <div className="flex items-center">
                                            <span className="text-sm text-gray-900 font-medium">{item.product.name}</span>
                                            <span className="ml-2 text-sm text-gray-500">x {item.quantity}</span>
                                        </div>
                                        <span className="text-sm text-gray-900">${item.price * item.quantity}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
