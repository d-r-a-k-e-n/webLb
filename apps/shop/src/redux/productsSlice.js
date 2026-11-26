import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { productService } from '../services/product.service';

function normalizeProduct(product) {
  return {
    id: product.id,
    name: product.name ?? '',
    description: product.description ?? '',
    type: product.description ?? '',
    image: product.images?.[0] ?? '',
    price: product.default_price?.unit_amount ?? 0,
    priceId: product.default_price?.id ?? '',
  };
}

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async () => {
    const response = await productService.getAll();
    const list = Array.isArray(response)
      ? response
      : Array.isArray(response?.data)
        ? response.data
        : [];
    return list.map(normalizeProduct);
  },
);

const initialState = {
  items: [],
  isLoading: true,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        console.error('Error: ', action.error);
        state.error = action.error;
        state.isLoading = false;
      });
  },
});

export const selectProducts = (state) => state.products.items;
export const selectProductsLoading = (state) => state.products.isLoading;
export const selectProductsError = (state) => state.products.error;
export const selectProductTypes = (state) =>
  [
    ...new Set(state.products.items.map((product) => product.type).filter(Boolean)),
  ].sort();
export const selectProductById = (id) => (state) =>
  state.products.items.find((product) => product.id === id) ?? null;

export default productsSlice.reducer;
