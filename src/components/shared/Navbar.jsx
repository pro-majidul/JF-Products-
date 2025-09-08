import Image from "next/image";
import React from "react";
import { CiSearch } from "react-icons/ci";
import { LuUserRound } from "react-icons/lu";

const Navbar = () => {
  return (
    <header className="bg-white text-black w-full py-3">
      <nav className="flex w-full max-w-7xl mx-auto items-center justify-between">
        <ul className="flex items-center justify-between space-x-10 text-[rgba(26, 26, 26, 1)] text-lg font-medium">
          <li className="hover:text-[#b0dd1d] cursor-pointer">Home </li>
          <li className="hover:text-[#b0dd1d] cursor-pointer">Shop </li>
          <li className="hover:text-[#b0dd1d] cursor-pointer">Blogs </li>
          <li className="hover:text-[#b0dd1d] cursor-pointer">Contact </li>
        </ul>
        <div className="flex items-center justify-between space-x-10 text-[rgba(26, 26, 26, 1)]  text-lg font-medium">
          <p className="flex items-center gap-2 hover:text-[#b0dd1d]">
            <span>Login</span>
            <LuUserRound size={24} />
          </p>
          <p className="hover:text-[#b0dd1d]">
            <CiSearch size={24} />
          </p>
          <p>
            <Image src="./navbar/cart.svg" height={30} width={30}></Image>
          </p>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
