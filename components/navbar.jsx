import React from "react";

const navbar = () => {
  return (
    <nav className="justify-end h-20 bg-[#2E3047] flex items-center">
      <input type="text" placeholder="Search..." id="search" className="px-5 py-1 bg-gray-300 rounded-md"/>
      <button className="px-5 py-1 bg-amber-200 m-2 rounded-md">Submit</button>
    </nav>
  );
};

export default navbar;
