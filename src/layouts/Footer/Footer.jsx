import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { GrLinkedinOption } from "react-icons/gr";
import { IoLogoYoutube } from "react-icons/io5";
import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="flex-col mx-auto py-20 bg-white">
   <div className="flex items-center gap-3 justify-center">
    <img src="src/assets/logo.png" alt="" />
    <p>PHUDU</p>
   </div>
   <div className="flex items-center justify-center gap-4 mt-10">
    <Link>Home</Link>
    <Link>My Bookings</Link>
    <Link>Blogs</Link>
    <Link>Contact Us</Link>
   </div>
   <div className="flex items-center justify-center gap-5 mt-10">
   <FaFacebook className="text-blue-700" size={33} />
   <FaXTwitter  className="bg-black text-white rounded-full p-1" size={33}/>
   <GrLinkedinOption className="text-white bg-blue-500 rounded-full p-1" size={34} />
   <IoLogoYoutube className="text-red-600 rounded-full "  size={33} />
   </div>
    </div>
  );
};

export default Footer;
