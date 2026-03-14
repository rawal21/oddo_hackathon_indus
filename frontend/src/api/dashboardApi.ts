import { apiSlice } from '../store/apiSlice';

export interface DashboardStats {
  totalProducts: number;
  lowStockItems: number;
  outOfStockItems: number;
  pendingReceipts: number;
  recentMovements: { name: string; value: number }[];
}

export const dashboardApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query<DashboardStats, void>({
      query: () => '/dashboard/stats',
      transformResponse: (response: { data: DashboardStats }) => response.data,
      providesTags: ['Product', 'Receipt', 'Delivery', 'Transfer', 'Adjustment'],
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;
