import { createSlice } from '@reduxjs/toolkit';

export const CART_STORAGE_KEY = 'cart';

function normalizeCartItem(item) {
  const giftBox = Boolean(item.giftBox);
  return {
    ...item,
    giftBox,
    cartId: item.cartId ?? `${item.id}:${giftBox ? 'gift' : 'standard'}`,
  };
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.map(normalizeCartItem) : [];
  } catch {
    return [];
  }
}

const initialState = {
  items: loadCartFromStorage(),
  isCartOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const giftBox = Boolean(product.giftBox);
      const cartId = `${product.id}:${giftBox ? 'gift' : 'standard'}`;
      const existing = state.items.find((item) => item.cartId === cartId);

      if (existing) {
        existing.quantity += 1;
        return;
      }

      state.items.push({ ...product, giftBox, cartId, quantity: 1 });
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => item.cartId !== action.payload,
      );
    },
    updateQuantity: {
      reducer(state, action) {
        const { cartId, quantity } = action.payload;

        if (quantity <= 0) {
          state.items = state.items.filter((item) => item.cartId !== cartId);
          return;
        }

        const item = state.items.find((item) => item.cartId === cartId);
        if (item) item.quantity = quantity;
      },
      prepare(cartId, quantity) {
        return { payload: { cartId, quantity } };
      },
    },
    clearCart(state) {
      state.items = [];
    },
    openCart(state) {
      state.isCartOpen = true;
    },
    closeCart(state) {
      state.isCartOpen = false;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectIsCartOpen = (state) => state.cart.isCartOpen;
export const selectTotalPrice = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export default cartSlice.reducer;
