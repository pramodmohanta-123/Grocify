import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png";

const Values = () => {
  const leftValues = values.slice(0, 2).map((item) => {
    return (
      <div key={item.id} className="flex md:flex-row-reverse items-center gap-7">
        <div>
          <span className="flex bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full items-center justify-center text-3xl text-white">{item.icon}</span>
        </div>
        <div className="md:text-right">
          <h3 className="text-zinc-800 font-bold text-3xl">{item.title}</h3>
          <p className="text-zinc-600 mt-2"> {item.para}</p>
        </div>
      </div>
    );
  });
   const rightValues = values.slice(2).map((item) => {
    return (
      <div key={item.id} className="flex items-center gap-7">
        <div>
          <span className="flex bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full items-center justify-center text-3xl text-white">{item.icon}</span>
        </div>
        <div className="">
          <h3 className="text-zinc-800 font-bold text-3xl">{item.title}</h3>
          <p className="text-zinc-600 mt-2"> {item.para}</p>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Value" />

        <div className="flex md:gap-5 gap-15 mt-15 md:flex-row flex-col">
          <div className="md:min-h-100 gap-15 justify-between flex flex-col ">{leftValues}</div>
          <div className="md:flex w-1/2 hidden">
            <img src={Basket} alt="Basket of fresh vegetables" />
          </div>
          <div className="md:min-h-100 gap-15 flex flex-col justify-between">{rightValues}</div>
        </div>
      </div>
    </section>
  );
};

export default Values;

const values = [
  {
    id: 1,
    title: "Trust",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaShieldAlt />,
  },
  {
    id: 4,
    title: "100% Organic",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaSeedling />,
  },
];
