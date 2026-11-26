import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section>
      <div className="min-h-screen flex max-w-[1400px] mx-auto px-10 items-center md:pt-25 pt-35 md:flex-row flex-col">
        {/* Hero content */}
        <div className="flex-1">
          <span className="bg-orange-100 text-orange-500 px-5 py-2 rounded-full text-lg">
            Export Best Quality...
          </span>
          <h1 className="md:text-7xl/20 text-5xl/14 font-bold mt-4">
            Tasty Organic <span className="text-orange-500">Fruits</span> &{" "}
            <span className="text-orange-500">Veggies</span><br/> In Your City
          </h1>
          <p className="md:text-lg text-md text-zinc-600 mt-5 mb-10 max-w-[530px]">
            Bred for a high content of beneficial substances. Our products are all fresh and healthy.
          </p>
          <Button content="Shop Now" />
        </div>
        {/* Hero image */}
        <div className='flex-1'>
          <img src={Grocery} alt="grocery" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
