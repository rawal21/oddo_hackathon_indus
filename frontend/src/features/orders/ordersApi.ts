import { apiSlice } from '../../store/apiSlice';

export interface OrderItem {
    product: {
        _id: string;
        name: string;
        price: number;
    };
    quantity: number;
    price: number;
    _id: string;
}

export interface Order {
    _id: string;
    items: OrderItem[];
    totalAmount: number;
    status: 'pending' | 'completed' | 'cancelled';
    createdAt: string;
}

export const ordersApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createOrder: builder.mutation<Order, { items: { product: string; quantity: number }[] }>({
            query: (body) => ({
                url: '/orders',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Order', 'Product'],
            transformResponse: (response: { data: Order }) => response.data,
        }),
        getMyOrders: builder.query<Order[], void>({
            query: () => '/orders/my-orders',
            providesTags: ['Order'],
            transformResponse: (response: { data: Order[] }) => response.data,
        }),
        getOrderById: builder.query<Order, string>({
            query: (id) => `/orders/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'Order', id }],
            transformResponse: (response: { data: Order }) => response.data,
        }),
        cancelOrder: builder.mutation<Order, string>({
            query: (id) => ({
                url: `/orders/${id}/cancel`,
                method: 'PATCH',
            }),
            invalidatesTags: (_result, _error, id) => [{ type: 'Order', id }, 'Order'],
        }),
        completeOrder: builder.mutation<Order, string>({
            query: (id) => ({
                url: `/orders/${id}/complete`,
                method: 'PATCH',
            }),
            invalidatesTags: (_result, _error, id) => [{ type: 'Order', id }, 'Order'],
            transformResponse: (response: { data: Order }) => response.data,
        }),
    }),
});

export const { useCreateOrderMutation, useGetMyOrdersQuery, useGetOrderByIdQuery, useCancelOrderMutation, useCompleteOrderMutation } = ordersApi;
