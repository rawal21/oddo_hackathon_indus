import { apiSlice } from '../../store/apiSlice';

export interface Warehouse {
  id: string;
  name: string;
  code: string;
}

export interface Location {
  id: string;
  name: string;
  warehouseId: string;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export const settingsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getWarehouses: builder.query<Warehouse[], void>({
      query: () => '/settings/warehouses',
      providesTags: ['Warehouse'],
      transformResponse: (response: { data: Warehouse[] }) => response.data,
    }),
    getLocations: builder.query<Location[], void>({
      query: () => '/settings/locations',
      providesTags: ['Location'],
      transformResponse: (response: { data: Location[] }) => response.data,
    }),
    getLocationsByWarehouse: builder.query<Location[], string>({
      query: (warehouseId) => `/settings/warehouses/${warehouseId}/locations`,
      providesTags: ['Location'],
      transformResponse: (response: { data: Location[] }) => response.data,
    }),
    getSuppliers: builder.query<Supplier[], void>({
      query: () => '/settings/suppliers',
      providesTags: ['Supplier'],
      transformResponse: (response: { data: Supplier[] }) => response.data,
    }),
  }),
});

export const {
  useGetWarehousesQuery,
  useGetLocationsQuery,
  useGetSuppliersQuery,
} = settingsApi;
