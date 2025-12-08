import React, { useContext, useEffect, useState } from "react";
import SectionHeader from "../../layout/SectionHeader";
import axios from "axios";
import { FaDollarSign, FaShoppingCart, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { CartContext } from "../../context/CartContext";

export default function ProductsShowcase() {
    const cartItems=useContext(CartContext);
    console.log(cartItems);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        const sorted = res.data
          .sort((a, b) => b.rating.rate - a.rating.rate)
          .slice(0, 6);
        setProducts(sorted);
      })
      .catch((err) => console.error(err));
  }, []);

  // using localstorage
//   const addToCart = (product) => {
//   const stored = JSON.parse(localStorage.getItem("cart")) || [];
//   const exists = stored.find((item) => item.id === product.id);
//   if (exists) {
//     exists.quantity += 1;
//   } else {
//     stored.push({ ...product, quantity: 1 });
//   }
//   localStorage.setItem("cart", JSON.stringify(stored));
//   toast.success("Added to the cart successfully!")
// };

    // using context api
  const addToCart=(product)=>{
    const it=cartItems.items.find(p=>p.title===product.title);
    if(it){
      it.quantity +=1;
    }
    else{
       cartItems.setItems([...cartItems.items,{...product,quantity:1}]);
    }
    toast.success("Added to cart successfully!");
  }
if (!products) return <p className="text-center py-8">Loading products...</p>;

  return (
    <div className="py-6">
      <SectionHeader
        title={"Discover Our Collections"}
        subtitle={
          "Explore the latest trends and timeless pieces curated just for you"
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        {products.map((data) => (
          <div
            key={data.id}
            className="relative p-4 rounded-lg hover:border border-amber-200 hover:shadow-lg transition"
          >
            <button
              onClick={() => addToCart(data)}
              className="absolute top-3 right-3 text-white bg-amber-500 hover:bg-amber-600 p-2 rounded-full shadow-md"
            >
              <FaShoppingCart size={16} />
            </button>

            <div className="flex items-center justify-center">
              <img
                src={data.image}
                alt={data.title}
                className="w-[220px] h-[220px] object-contain"
              />
            </div>

            <h1 className="text-center text-lg font-semibold py-2 text-blue-950 line-clamp-2">
              {data.title}
            </h1>

            <div className="flex items-center justify-between pt-5">
              <div className="flex items-center gap-1 text-blue-950">
                <FaDollarSign />
                <span className="font-medium">Price: {data.price}</span>
              </div>
              <div className="flex items-center gap-1 text-amber-500">
                <FaStar />
                <span className="font-medium">{data.rating.rate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <button
          onClick={() => navigate("/all-products")}
          className="px-6 py-3 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition font-semibold"
        >
          Show All
        </button>
      </div>
    </div>
  );
}
