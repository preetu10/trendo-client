/* eslint-disable react-hooks/set-state-in-effect */
import React, { useContext } from "react";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";

export default function Cart() {
  // const [cart, setCart] = useState([]);
   const {items,setItems}=useContext(CartContext);
    console.log(items,setItems);

  // useEffect(() => {
  //   const stored = JSON.parse(localStorage.getItem("cart")) || [];
  //   setCart(stored);
  // }, []);
//   const updateCart = (updatedCart) => {
   // setCart(updatedCart);
    // localStorage.setItem("cart", JSON.stringify(updatedCart));}

  const updateCart = (updatedCart) => {
    setItems(updatedCart);
  };

  const increaseQuantity = (id) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updated);
  };
  const decreaseQuantity = (id) => {
    const updated = items
      .map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(updated);
  };

  const deleteItem = (id) => {
    const updated = items.filter((item) => item.id !== id);
    updateCart(updated);
  };

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto py-6 px-4">
      <h1 className="text-3xl font-bold text-blue-900 mb-6 text-center">Your Cart</h1>
     <div className="overflow-x-auto w-full">
         <table className="w-full table-auto border-collapse border rounded-md px-2">
        <thead>
          <tr className="bg-neutral-100 text-center font-semibold border px-2">
            <th className="px-2 py-2">Product ID</th>
            <th className="py-2 px-2">Image</th>
            <th className="py-2 px-2">Name</th>
            <th className="py-2 px-2">Price</th>
            <th className="py-2 px-2">Quantity</th>
            <th className="py-2 px-2">Total</th>
            <th className="py-2 px-2">Delete</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item) => (
              <tr key={item.id} className="text-center border">
                <td className="py-2">{item.id}</td>
                <td className="py-2 flex justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />
                </td>
                <td className="py-2 px-2">{item.title}</td>
                <td className="py-2 font-medium">${item.price}</td>
                <td className="py-2">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      className="bg-neutral-200 px-2 py-1 rounded hover:bg-neutral-300"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      <FaMinus />
                    </button>
                    <span className="px-2 font-semibold">{item.quantity}</span>
                    <button
                      className="bg-neutral-200 px-2 py-1 rounded hover:bg-neutral-300"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      <FaPlus />
                    </button>
                  </div>
                </td>

                <td className="py-2 font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>

                <td className="py-2">
                  <button
                    className="text-red-500 hover:bg-neutral-300 hover:text-red-600"
                    onClick={() => deleteItem(item.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="py-6 text-center text-neutral-500">
                Cart is empty 
              </td>
            </tr>
          )}
        </tbody>
        {items.length > 0 && (
          <tfoot>
            <tr className="bg-amber-100 font-bold text-center">
              <td colSpan="5" className="py-3 text-lg">
                Total Amount
              </td>
              <td colSpan="2" className="py-3 text-lg">
                ${totalAmount.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
     </div>
      {items.length > 0 && (
        <div className="flex justify-end mt-6">
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-md font-semibold shadow-md transition">
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
}
