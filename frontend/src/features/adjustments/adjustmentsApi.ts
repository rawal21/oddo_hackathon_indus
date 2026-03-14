import { apiSlice } from '../../store/apiSlice';

export interface AdjustmentLine {
  id: string;
  productId: string;
  product: {
    name: string;
    sku: string;
  };
  quantity: number; // can be + or -
}

export interface Adjustment {
  id: string;
  reference: string;
  warehouseId: string;
  warehouse: {
    name: string;
  };
  locationId: string;
  location: {
    name: string;
  };
  reason: string;
  status: 'DRAFT' | 'DONE' | 'CANCELED';
  items: AdjustmentLine[];
  createdAt: string;
}

export const adjustmentsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAdjustments: builder.query<any, any>({
      query: (params) => ({
        url: '/adjustments',
        params,
      }),
      transformResponse: (response: { data: any }) => response.data,
      providesTags: ['Adjustment'],
    }),
    getAdjustmentById: builder.query<Adjustment, string>({
      query: (id) => `/adjustments/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Adjustment', id }],
    }),
    createAdjustment: builder.mutation<Adjustment, any>({
      query: (body) => ({
        url: '/adjustments',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Adjustment', 'Product'],
    }),
    validateAdjustment: builder.mutation<Adjustment, string>({
      query: (id) => ({
        url: `/adjustments/${id}/validate`,
        method: 'PUT',
      }),
      invalidatesTags: (_result, _error, id) => ['Adjustment', { type: 'Adjustment', id }, 'Product'],
    }),
  }),
});

export const {
  useGetAdjustmentsQuery,
  useGetAdjustmentByIdQuery,
  useCreateAdjustmentMutation,
  useValidateAdjustmentMutation,
} = adjustmentsApi;
