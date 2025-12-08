/* eslint-disable react-hooks/set-state-in-effect */
import React, { useContext, useEffect, useState } from "react";
import SectionHeader from "../../layout/SectionHeader";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaDollarSign, FaShoppingCart, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";
import { CartContext } from "../../context/CartContext";

export default function AllProducts() {
    const cartItems=useContext(CartContext);
    console.log(cartItems);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
        const cats = res.data.reduce(
          (acc, item) => {
            if (!acc.includes(item.category)) {
              acc.push(item.category);
            }
            return acc;
          },
          ["all"]
        );
        setCategories(cats);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    let updated = [...products];
    if (selectedCategory !== "all") {
      updated = updated.filter((item) => item.category === selectedCategory);
    }
    if (searchTerm) {
      updated = updated.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (sortOption === "price-asc") {
      updated.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      updated.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating-asc") {
      updated.sort((a, b) => a.rating.rate - b.rating.rate);
    } else if (sortOption === "rating-desc") {
      updated.sort((a, b) => b.rating.rate - a.rating.rate);
    }
    setFilteredProducts(updated);
  }, [selectedCategory, sortOption, searchTerm, products]);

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
  //   toast.success("Added to the cart successfully!");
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
  return (
    <div className="py-6">
      <div className="bg-linear-to-r from-amber-700 to-amber-500 rounded-2xl shadow-xl px-8 py-20 mb-8 text-white">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          Explore Our Collection
        </h1>
        <p className="text-white text-lg">
          From daily essentials to luxury pieces — everything curated in one
          place.
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4">
        <select
          className="border px-3 py-2 rounded-md"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="border px-3 py-2 rounded-md"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-asc">Rating: Low to High</option>
          <option value="rating-desc">Rating: High to Low</option>
        </select>
        <input
          type="text"
          placeholder="Search products"
          className="border px-3 py-2 rounded-md w-full md:w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        {filteredProducts.map((data) => (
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

            <p className="text-neutral-700 line-clamp-2 px-1">
              {data.description.slice(0, 50)}...
            </p>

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

            <div className="flex items-center justify-center py-3">
              <button
                onClick={() => navigate(`/view-product/${data.id}`)}
                className="px-3 py-1 text-center bg-amber-500 text-white rounded-md hover:bg-amber-600 transition font-semibold"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
