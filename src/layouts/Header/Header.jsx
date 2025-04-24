import React from "react";

const Header = () => {
  return (
    <div className="bg-gradient-to-b from-gray-300 to-white max-w-6xl mx-auto py-16 rounded-3xl border-[3px] border-white ">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-center text-5xl font-extrabold">
          Dependable Care, Backed by Trusted Professionals.
        </h1>
        <p className="text-center font-medium text-[16px] mt-4">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
      <div className="flex justify-center mt-6 gap-4">
      <input type="text" placeholder="Search any doctor..." className="input" />
      <button className="btn rounded-full text-white bg-[#176AE5] text-[15px] font-medium pb-3 pt-3">Search Now</button>
      </div>
      <div className=" flex justify-center gap-6 mt-6 ">
        <img className="w-[400px]" src="https://i.ibb.co.com/CKrB6KCj/banner-img-1.png" alt="" />
        <img className="w-[400px]" src="https://i.ibb.co.com/CKrB6KCj/banner-img-1.png" alt="" />
      </div>
    </div>
  );
};

export default Header;
