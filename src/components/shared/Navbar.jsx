import React from "react";

const Navbar = () => {
  return (
    <header className="bg-white text-black w-full">
      <nav className="flex w-full max-w-7xl mx-auto items-center justify-between">
        <ul className="flex items-center justify-between space-x-4 text-[rgba(26, 26, 26, 1)] text-lg font-medium">
          <li>Home </li>
          <li>Shop </li>
          <li>Blogs </li>
          <li>Contact </li>
        </ul>
        <div className="flex items-center justify-between space-x-4 text-[rgba(26, 26, 26, 1)] text-lg font-medium">
          <p>Login</p>
          <p>Search</p>
          <p>Cart</p>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
