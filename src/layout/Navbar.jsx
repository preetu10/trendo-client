import React, { useContext, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigation = useNavigate();
  const cartItems=useContext(CartContext);
  console.log(cartItems.items.length)

  const navItems = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/all-products" },
  ];

  return (
    <>
      <div className="flex items-center justify-between px-6 py-5">
        <button
          className="md:hidden text-3xl cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <AiOutlineMenu />
        </button>
        <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A]">
          <a href="/">Trendo</a>
        </h1>
        <ul className="hidden md:flex gap-6 text-lg">
          {navItems.map((item, i) => (
            <li key={i}>
              <NavLink
                to={item.path}
                className="px-2"
                style={({ isActive }) => ({
                  fontWeight: isActive ? "600" : "",
                  color: isActive ? "#F59E0B" : "#1E293B",
                })}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="">
          <button
          onClick={() => navigation("/cart")}
          className="flex flex-row items-center justify-center text-amber-500 p-2 hover:text-white text-2xl hover:bg-amber-500 rounded-lg font-semibold"
        >
          <FaShoppingCart></FaShoppingCart><p className="text-amber-500">({cartItems.items.length})</p>
        </button>
        </div>
      </div>

      {open && (
        <ul className="md:hidden flex flex-col gap-3 px-6 pb-4">
          {navItems.map((item, i) => (
            <li key={i}>
              <NavLink
                to={item.path}
                onClick={() => setOpen(false)}
                style={({ isActive }) => ({
                  fontWeight: isActive ? "600" : "",
                  color: isActive ? "#F59E0B" : "#1E293B",
                })}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
