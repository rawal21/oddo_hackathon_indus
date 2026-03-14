import { apiSlice } from '../../store/apiSlice';

export interface LedgerEntry {
  id: string;
  productId: string;
  product: {
    name: string;
    sku: string;
  };
  locationId: string;
  location: {
    name: string;
  };
  warehouse: {
    name: string;
  };
  type: 'IN' | 'OUT' | 'TRANSFER_IN' | 'TRANSFER_OUT' | 'ADJUSTMENT';
  reference: string;
  quantityChange: number;
  newBalance: number;
  createdAt: string;
}

export const ledgerApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLedger: builder.query<{ data: LedgerEntry[]; pagination: any }, any>({
      query: (params) => ({
        url: '/ledger',
        params,
      }),
      transformResponse: (response: { data: { data: LedgerEntry[]; pagination: any } }) => response.data,
      providesTags: ['Product'],
    }),
  }),
});

export const { useGetLedgerQuery } = ledgerApi;
