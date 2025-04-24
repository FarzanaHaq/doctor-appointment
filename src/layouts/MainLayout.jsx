import React from "react";
import Footer from "./Footer/Footer";
import { Outlet } from "react-router";
import Navbar from "./Navbar/Navbar";

const MainLayout = () => {
  return (
    <div className="plus-jakarta-sans bg-gray-300 pt-5">
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
