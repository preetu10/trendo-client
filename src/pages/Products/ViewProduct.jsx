import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaDollarSign, FaStar, FaShoppingCart } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function ViewProduct() {
  const cartItems=useContext(CartContext);
  console.log(cartItems);

  const { id } = useParams();
  const [product, setProduct] = useState(null);

  // using localstorage
  // const addToCart = (product) => {
  //   const stored = JSON.parse(localStorage.getItem("cart")) || [];
  //   const exists = stored.find((item) => item.id === product.id);
  //   if (exists) {
  //     exists.quantity += 1;
  //   } else {
  //     stored.push({ ...product, quantity: 1 });
  //   }
  //   localStorage.setItem("cart", JSON.stringify(stored));
  //   toast.success("Added to cart successfully!");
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

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <p className="text-center py-8">Loading product...</p>;

  return (
    <div className="mt-6 px-4">
      <div className="flex flex-col md:flex-row gap-10 my-10">
        <div className="flex-1 flex justify-center">
          <img
            src={product?.image}
            alt={product?.title}
            className="w-full max-w-[420px] h-[420px] object-contain"
          />
        </div>
        <div className="flex-1 flex flex-col gap-4 md:mt-12">
          <h1 className="text-blue-950 font-bold text-2xl">
            {product?.title}
          </h1>
          <p className="text-neutral-700 leading-relaxed">
            {product?.description}
          </p>
          <div className="flex items-center justify-between pt-6">
            <div className="flex items-center gap-2 text-blue-950">
              <FaDollarSign />
              <span className="font-semibold text-lg">Price: {product?.price}</span>
            </div>
            <div className="flex items-center gap-2 text-amber-500">
              <FaStar />
              <span className="font-semibold text-lg">
                Rating: {product?.rating?.rate}
              </span>
            </div>
          </div>
         <div className="flex items-center ">
           <button
        onClick={() => addToCart(product)}
        className=" flex flex-row items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md shadow-md transition"
      >
        <FaShoppingCart /> Add to Cart
      </button>
         </div>
        </div>
        
      </div>
 
    </div>
  );
}
