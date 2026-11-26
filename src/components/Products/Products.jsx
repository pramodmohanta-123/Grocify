import React, { useState } from "react";
import Heading from "../Heading/Heading";
import ProductList from "../ProductList/ProductList";
import Cards from "../Cards/Cards";
import { Link } from "react-router-dom";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActiveTab] = useState("All");

  let filtereditems = activeTab === "All" ? ProductList : ProductList.filter((item) => item.category === activeTab);

  const renderCards = filtereditems.slice(0,8).map((Product) => {
    return <Cards image={Product.image} name={Product.name} price={Product.price}/>
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Products" />
        {/* Tabs */}
        <div className="flex flex-wrap justify-center mt-10 gap-3">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab === category ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white" : "bg-zinc-100"}`}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {/* Cards rendering */}
        <div className="grid grid-cols-1 md:grid-cols-4 mt-20 gap-9">
          {renderCards}
        </div>

        <div className="mt-15 mx-auto w-fit">
           <Link
            to="/allProducts"
            className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
