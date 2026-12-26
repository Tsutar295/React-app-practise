import { useReducer } from "react";

const initialState = { count: 0, name: "" };

function counterReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "decrement":
      return { ...state, count: state.count - 1 };
    case "reset":
      return initialState;
    case "updateName":
      return { ...state, name: action.payload };
    default:
      return state;
  }
}

export function useCounterReducer() {
  return useReducer(counterReducer, initialState);
}
