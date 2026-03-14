import { apiSlice } from '../../store/apiSlice';
import type { Product } from '../products/productsApi';

export const alertsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAlerts: builder.query<Product[], void>({
      query: () => '/alerts',
      providesTags: ['Product'],
      transformResponse: (response: { data: Product[] }) => response.data,
    }),
  }),
});

export const { useGetAlertsQuery } = alertsApi;
