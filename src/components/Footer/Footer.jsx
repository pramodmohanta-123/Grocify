import React from "react";
import { IoIosArrowForward } from "react-icons/io";


const Footer = () => {
  return (
    <footer className="bg-zinc-100 py-20">
      <div className="flex max-w-[1400px] mx-auto px-10">
        <div className="flex-1 basis-[300px]">
          <a href="#" className="font-bold text-3xl">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </a>
          <p className="text-zinc-600 mt-6 max-w-[350px]">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <p className="text-zinc-800 mt-6 ">
            2025 © All Rights Reserved
          </p>
        </div>
        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Company</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-600 hover:text-orange-500">
              About
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-600 hover:text-orange-500">
              FAQ'S
            </a>
          </li>
        </ul>
        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-600 hover:text-orange-500">
              Support Center
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-600 hover:text-orange-500">
              Feedback
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-600 hover:text-orange-500">
              Contact Us
            </a>
          </li>
        </ul>
        <div className="flex-1">
          <h5 className="text-zinc-800 font-bold text-2xl">Stay Connected</h5>
          <p className="text-zinc-600 mt-6">
            Questions or Feedback? We'd love to hear from you.
          </p>
          <div className="flex bg-white rounded-lg p-1 mt-6">
            <input
              type="email"
              autoComplete="off"
              placeholder="Enter your email"
              className="focus:outline-none pl-4 flex-1 h-[5vh]"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-2xl text-white cursor-pointer hover:to-orange-600 ">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
