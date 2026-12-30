import { useEffect, createContext, useReducer } from "react";

export const Cartcontext = createContext();

export const Context = (props) => {
  const reducer = (state, action) => {
    switch (action.type) {
      case "ADD": {
        const existing = state.find((item) => action.payload.id === item.id);
        if (existing) {
          return state.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          );
        }
        return [...state, { ...action.payload, quantity: action.payload.quantity || 1 }];
      }
      case "INCREASE":
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      case "DECREASE":
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      case "REMOVE":
        return state.filter((item) => item.id !== action.payload.id);
      case "CLEAR":
        return [];
      default:
        return state;
    }
  };

  const getCartLocalData = () => {
    try {
      const raw = localStorage.getItem("cartStorage");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const [state, dispatch] = useReducer(reducer, undefined, getCartLocalData);

  useEffect(() => {
    localStorage.setItem("cartStorage", JSON.stringify(state));
  }, [state]);

  return (
    <Cartcontext.Provider value={{ state, dispatch }}>
      {props.children}
    </Cartcontext.Provider>
  );
};
