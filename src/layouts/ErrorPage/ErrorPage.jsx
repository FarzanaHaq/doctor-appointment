import React from "react";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="bg-gray-300 h-screen">
      <Navbar></Navbar>

      <div>
        <h1 className="text-center mt-28">Page Not Available</h1>
        <div className="flex justify-center mt-5">
        <Link to={"/"}>
          <button className="btn btn-outline">Home</button>
        </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
