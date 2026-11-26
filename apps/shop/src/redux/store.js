import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { CART_STORAGE_KEY } from './cartSlice';
import productsReducer, { fetchProducts } from './productsSlice';
import toastReducer from './toastSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    toast: toastReducer,
  },
});

store.subscribe(() => {
  const { items } = store.getState().cart;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
});

store.dispatch(fetchProducts());
