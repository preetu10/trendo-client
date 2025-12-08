/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useRef } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = (props) => {
  const [items, setItems] = useState([]);
  const isInitialMount = useRef(true);
  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setItems(stored);
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  return (
    <CartContext.Provider value={{ items, setItems }}>
      {props.children}
    </CartContext.Provider>
  );
};