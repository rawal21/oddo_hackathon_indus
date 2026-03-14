import { apiSlice } from '../../store/apiSlice';

export interface TransferLine {
  id: string;
  productId: string;
  product: {
    name: string;
    sku: string;
  };
  quantity: number;
}

export interface Transfer {
  id: string;
  fromLocationId: string;
  toLocationId: string;
  status: 'DRAFT' | 'READY' | 'DONE' | 'CANCELED';
  items: any[];
  createdAt: string;
  updatedAt: string;
}

export const transfersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTransfers: builder.query<any, any>({
      query: (params) => ({
        url: '/transfers',
        params,
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['Transfer'],
    }),
    getTransferById: builder.query<any, string>({
      query: (id) => `/transfers/${id}`,
      transformResponse: (response: any) => response.data,
      providesTags: (_result, _error, id) => [{ type: 'Transfer', id }],
    }),
    createTransfer: builder.mutation<Transfer, any>({
      query: (body) => ({
        url: '/transfers',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Transfer', 'Product'],
    }),
    validateTransfer: builder.mutation<Transfer, string>({
      query: (id) => ({
        url: `/transfers/${id}/validate`,
        method: 'PUT',
      }),
      invalidatesTags: (_result, _error, id) => ['Transfer', { type: 'Transfer', id }, 'Product'],
    }),
  }),
});

export const {
  useGetTransfersQuery,
  useGetTransferByIdQuery,
  useCreateTransferMutation,
  useValidateTransferMutation,
} = transfersApi;
