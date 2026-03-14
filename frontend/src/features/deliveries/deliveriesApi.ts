import { apiSlice } from '../../store/apiSlice';

export interface DeliveryLine {
  id: string;
  productId: string;
  product: {
    name: string;
    sku: string;
  };
  quantity: number;
}

export interface Delivery {
  id: string;
  customerName?: string;
  customerReference?: string;
  warehouseId: string;
  warehouse?: {
    name: string;
  };
  sourceLocationId: string;
  sourceLocation?: {
    name: string;
  };
  status: 'DRAFT' | 'WAITING' | 'READY' | 'DONE' | 'CANCELED';
  items: DeliveryLine[];
  createdAt: string;
}

export const deliveriesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDeliveries: builder.query<any, any>({
      query: (params) => ({
        url: '/deliveries',
        params,
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['Delivery'],
    }),
    getDeliveryById: builder.query<any, string>({
      query: (id) => `/deliveries/${id}`,
      transformResponse: (response: any) => response.data,
      providesTags: (_result, _error, id) => [{ type: 'Delivery', id }],
    }),
    createDelivery: builder.mutation<Delivery, any>({
      query: (body) => ({
        url: '/deliveries',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Delivery', 'Product'],
    }),
    validateDelivery: builder.mutation<Delivery, string>({
      query: (id) => ({
        url: `/deliveries/${id}/validate`,
        method: 'PUT',
      }),
      invalidatesTags: (_result, _error, id) => ['Delivery', { type: 'Delivery', id }, 'Product'],
    }),
  }),
});

export const {
  useGetDeliveriesQuery,
  useGetDeliveryByIdQuery,
  useCreateDeliveryMutation,
  useValidateDeliveryMutation,
} = deliveriesApi;
