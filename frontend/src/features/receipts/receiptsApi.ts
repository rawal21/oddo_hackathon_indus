import { apiSlice } from '../../store/apiSlice';

export interface ReceiptLine {
  id: string;
  productId: string;
  product: {
    name: string;
    sku: string;
  };
  quantity: number;
}

export interface Receipt {
  id: string;
  reference: string;
  supplierId: string;
  supplier: {
    name: string;
  };
  warehouseId: string;
  warehouse: {
    name: string;
  };
  targetLocationId: string;
  targetLocation: {
    name: string;
  };
  status: 'DRAFT' | 'READY' | 'DONE' | 'CANCELED';
  receivedAt?: string;
  items: ReceiptLine[];
  createdAt: string;
}

export const receiptsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReceipts: builder.query<any, any>({
      query: (params) => ({
        url: '/receipts',
        params,
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['Receipt'],
    }),
    getReceiptById: builder.query<any, string>({
      query: (id) => `/receipts/${id}`,
      transformResponse: (response: any) => response.data,
      providesTags: (_result, _error, id) => [{ type: 'Receipt', id }],
    }),
    createReceipt: builder.mutation<Receipt, any>({
      query: (body) => ({
        url: '/receipts',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Receipt', 'Product'],
    }),
    validateReceipt: builder.mutation<Receipt, string>({
      query: (id) => ({
        url: `/receipts/${id}/validate`,
        method: 'PUT',
      }),
      invalidatesTags: (_result, _error, id) => ['Receipt', { type: 'Receipt', id }, 'Product'],
    }),
  }),
});

export const {
  useGetReceiptsQuery,
  useGetReceiptByIdQuery,
  useCreateReceiptMutation,
  useValidateReceiptMutation,
} = receiptsApi;
