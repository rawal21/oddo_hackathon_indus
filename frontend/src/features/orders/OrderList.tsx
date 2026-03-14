import { useGetMyOrdersQuery } from './ordersApi';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import type { Order } from './ordersApi';
import { ChevronRight } from 'lucide-react';

const OrderList = () => {
    const { data , isLoading, isError } = useGetMyOrdersQuery();
    const orders = data

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (isError) {
        return <div className="text-red-600">Failed to load orders.</div>;
    }

    if (!orders?.length) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">No orders found</h2>
                <Link to="/dashboard/products" className="text-indigo-600 hover:text-indigo-500">
                    Start shopping
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">My Orders</h1>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {orders.map((order: Order) => (
                        <li key={order._id}>
                            <Link to={`/dashboard/orders/${order._id}`} className="block hover:bg-gray-50">
                                <div className="px-4 py-4 sm:px-6">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-indigo-600 truncate">
                                            Order #{order._id.slice(-6).toUpperCase()}
                                        </p>
                                        <div className="ml-2 flex-shrink-0 flex">
                                            <span className={clsx(
                                                "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                                                order.status === 'completed' ? "bg-green-100 text-green-800" :
                                                    order.status === 'cancelled' ? "bg-red-100 text-red-800" :
                                                        "bg-yellow-100 text-yellow-800"
                                            )}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="mt-2 sm:flex sm:justify-between">
                                        <div className="sm:flex">
                                            <p className="flex items-center text-sm text-gray-500">
                                                Total: ${order.totalAmount}
                                            </p>
                                        </div>
                                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                            <p>
                                                Placed on {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                            <ChevronRight className="ml-2 flex-shrink-0 h-5 w-5 text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default OrderList;
