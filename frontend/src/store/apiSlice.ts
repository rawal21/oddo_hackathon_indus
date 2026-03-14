import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { RootState } from './store.ts';
import { updateToken, logout } from '../features/auth/authSlice';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // try to get a new token
    const refreshResult = await baseQuery(
        {
             url: '/auth/refresh-token', 
             method: 'POST',
             body: { refreshToken: (api.getState() as RootState).auth.refreshToken } 
        },
        api,
        extraOptions
    );

    if (refreshResult.data) {
      // store the new token
      const response = refreshResult.data as { data: { accessToken: string; refreshToken: string } };
      api.dispatch(updateToken({ token: response.data.accessToken }));
      
      // retry the initial query
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
    }
  }
  return result;
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Product', 'Order', 'User', 'Receipt', 'Delivery', 'Transfer', 'Adjustment', 'Supplier', 'Location', 'Warehouse', 'Category'],
  endpoints: (_builder) => ({}),
});
