import { apiSlice } from '../../store/apiSlice';

export interface LocationStock {
  id: string;
  quantity: number;
  location: {
    id: string;
    name: string;
    warehouse: {
      id: string;
      name: string;
    }
  }
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  stockStatus: 'NORMAL' | 'LOW' | 'OUT';
  unitOfMeasure: string;
  reorderLevel: number;
  category?: {
    id: string;
    name: string;
  };
  stocks?: LocationStock[];
  createdAt: string;
}

export const productsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query<{ data: Product[], pagination: any }, { page?: number, limit?: number, search?: string }>({
            query: (params) => ({
              url: '/products',
              params
            }),
            providesTags: ['Product'],
        }),
        getProductById: builder.query<Product, string>({
            query: (id) => `/products/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'Product', id }],
        }),
        createProduct: builder.mutation<Product, Partial<Product>>({
            query: (body) => ({
                url: '/products',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Product'],
        }),
        updateProduct: builder.mutation<Product, { id: string; body: Partial<Product> }>({
            query: ({ id, body }) => ({
                url: `/products/${id}`,
                method: 'PUT',
                body,
            }),
            invalidatesTags: (_result, _error, { id }) => ['Product', { type: 'Product', id }],
        }),
        deleteProduct: builder.mutation<void, string>({
            query: (id) => ({
                url: `/products/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Product'],
        }),
    }),
});

export const { 
  useGetProductsQuery, 
  useGetProductByIdQuery, 
  useCreateProductMutation, 
  useUpdateProductMutation, 
  useDeleteProductMutation 
} = productsApi;
