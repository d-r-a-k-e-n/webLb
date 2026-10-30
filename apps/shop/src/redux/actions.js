export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';
export const OPEN_CART = 'OPEN_CART';
export const CLOSE_CART = 'CLOSE_CART';

export const addToCart = (product) => ({
  type: ADD_TO_CART,
  payload: product,
});

export const removeFromCart = (cartId) => ({
  type: REMOVE_FROM_CART,
  payload: cartId,
});

export const updateQuantity = (cartId, quantity) => ({
  type: UPDATE_QUANTITY,
  payload: { cartId, quantity },
});

export const clearCart = () => ({
  type: CLEAR_CART,
});

export const openCart = () => ({
  type: OPEN_CART,
});

export const closeCart = () => ({
  type: CLOSE_CART,
});
