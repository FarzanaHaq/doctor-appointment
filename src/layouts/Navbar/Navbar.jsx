import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar bg-gray-300 p-0 max-w-5xl mx-auto pb-3">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink>Home</NavLink>{" "}
            </li>
            <li>
              <NavLink>My Bookings</NavLink>
            </li>
            <li>
              <NavLink>Blogs</NavLink>
            </li>

            <li>
              <NavLink>Contact Us</NavLink>
            </li>
          </ul>
        </div>
        <div className="flex items-center pl-0 gap-3 text-3xl font-bold">
          <img className="w-11 h-11" src="src/assets/logo.png" />
          <p>PHUDU</p>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex ">
        <ul className="menu menu-horizontal px-4 rounded-none">
          <li className="text-[#0F0F0FB3] text-[18px] font-medium rounded-none">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                isActive ? "border-b-2 rounded-none " : ""
              }
            >
              Home
            </NavLink>{" "}
          </li>
          <li className="text-[#0F0F0FB3] text-[18px] font-medium">
            <NavLink
              to={"/bookings"}
              className={({ isActive }) =>
                isActive ? "border-b-2 rounded-none" : ""
              }
            >
              My Bookings
            </NavLink>
          </li>
          <li className="text-[#0F0F0FB3] text-[18px] font-medium">
            <NavLink
              to={"/blogs"}
              className={({ isActive }) =>
                isActive ? "border-b-2 rounded-none" : ""
              }
            >
              Blogs
            </NavLink>
          </li>

          <li className="text-[#0F0F0FB3] text-[18px] font-medium">
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                isActive ? "border-b-2 rounded-none" : ""
              }
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <button className="btn rounded-full text-white bg-[#176AE5] text-xl font-medium py-4">Emergency</button>
      </div>
    </div>
  );
};

export default Navbar;
