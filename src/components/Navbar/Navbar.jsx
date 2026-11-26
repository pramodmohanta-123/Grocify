import React, { useEffect } from "react";
import { HiShoppingBag } from "react-icons/hi2";
import { GoHeartFill } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
       setIsScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll",handleScroll);
    return () => window.removeEventListener("scroll",handleScroll);
  },[]);
  return (
    <header className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.1)]' : ''}`}>
      <nav className="flex max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] items-center justify-between">
        {/* logo */}
        <Link to="/" className="font-bold text-3xl">
          Gr<span className="text-orange-500 uppercase">o</span>cify
        </Link>
        {/* Desktop Menu */}
        <ul className="md:flex items-center gap-x-15 hidden">
          <li>
            <a
              href="#"
              className="font-semibold text-orange-500 tracking-wider"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
            >
              Process
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold text-zinc-800 tracking-wider hover:text-orange-500"
            >
              Contact Us
            </a>
          </li>
        </ul>
        {/* Nav Action */}
        <div className="flex gap-x-5 items-center">
          {/* Input Field */}
          <div className="md:flex p-1 border-2 border-orange-500 rounded-full hidden">
            <input
              type="text"
              name="text"
              id="search-text"
              placeholder="Search..."
              autoComplete="off"
              className="flex-1 h-[5vh] px-3 focus:outline-none "
            />
            <button
              className="flex w-10 h-10 bg-gradient-to-b from-orange-400 to-orange-500 items-center justify-center
            text-white rounded-full text-xl"
            >
              <IoSearch />
            </button>
          </div>
          <a href="#">
            <GoHeartFill className="text-2xl text-zinc-800" />
          </a>
          <a href="#">
            <HiShoppingBag className="text-2xl text-zinc-800" />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
