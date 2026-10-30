import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  UPDATE_QUANTITY,
  CLEAR_CART,
  OPEN_CART,
  CLOSE_CART,
} from './actions';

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

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload;
      const giftBox = Boolean(product.giftBox);
      const cartId = `${product.id}:${giftBox ? 'gift' : 'standard'}`;
      const existing = state.items.find((item) => item.cartId === cartId);

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.cartId === cartId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { ...product, giftBox, cartId, quantity: 1 },
        ],
      };
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.cartId !== action.payload),
      };

    case UPDATE_QUANTITY: {
      const { cartId, quantity } = action.payload;

      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.cartId !== cartId),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.cartId === cartId ? { ...item, quantity } : item,
        ),
      };
    }

    case CLEAR_CART:
      return {
        ...state,
        items: [],
      };

    case OPEN_CART:
      return {
        ...state,
        isCartOpen: true,
      };

    case CLOSE_CART:
      return {
        ...state,
        isCartOpen: false,
      };

    default:
      return state;
  }
}

export const selectCartItems = (state) => state.items;
export const selectIsCartOpen = (state) => state.isCartOpen;
export const selectTotalPrice = (state) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectTotalQuantity = (state) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);
