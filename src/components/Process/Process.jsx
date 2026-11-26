import React from "react";
import Heading from "../Heading/Heading";
import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
  TbCircleNumber4Filled,
} from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const Process = () => {
  const rendersteps = steps.map(item => {
    return (
      <div className={`flex-1 basis-[300px] ${item.id % 2 === 0 ? "md:-mt-100" : ''}`}>
        <span className="flex w-18 h-18 text-white text-8xl bg-zinc-800 rounded-full items-center justify-center mx-auto outline-[3px] outline-offset-7 outline-dashed outline-zinc-800">{item.number}</span>
        <div className="flex items-center mt-10  gap-x-5">
          <span className="flex text-white text-3xl items-center justify-center rounded-full w-15 h-15 bg-gradient-to-b from-orange-400 to-orange-500">{item.icon}</span>

          <div className="flex-1">
            <h4 className="text-2xl text-zinc-800 font-bold">{item.title}</h4>
            <p className="text-zinc-800 mt-2">{item.para}</p>
          </div>
        </div>
      </div>
    )
  })
  return (
    <div className="max-w-[1400px] mx-auto px-10 py-20">
      <div className="w-fit mr-auto">
        <Heading highlight="Our" heading="Process" />
      </div>
      <div className="flex flex-wrap gap-y-17 md:mt-20 mt-10 items-center justify-center md:pt-50">
       {rendersteps}
      </div>
    </div>
  );
};

export default Process;

const steps = [
  {
    id : 1,
    number: <TbCircleNumber1Filled />,
    title: "Sourcing",
    para: "It is a long established fact that a reader",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled />,
    title: "Manufacturing",
    para: "It is a long established fact that a reader",
    icon: <PiFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled />,
    title: "Quality Control",
    para: "It is a long established fact that a reader",
    icon: <SlBadge />,
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled />,
    title: "Logistics",
    para: "It is a long established fact that a reader",
    icon: <BsTruck />,
  },
];