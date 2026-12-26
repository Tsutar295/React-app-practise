import { useReducer } from "react";

const initialState = { cart: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const product = action.payload;
      const existing = state.cart.find((item) => item.id === product.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...product, quantity: 1 }],
      };
    }
    case "remove":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case "updateQuantity":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };
    case "clear":
      return initialState;
    default:
      return state;
  }
}

export function useCartReducer() {
  return useReducer(cartReducer, initialState);
}
