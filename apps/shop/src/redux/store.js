import { createStore } from 'redux';
import { CART_STORAGE_KEY, cartReducer } from './reducers';

export const store = createStore(cartReducer);

store.subscribe(() => {
  const { items } = store.getState();
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
});
