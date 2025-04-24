import React from "react";
import CountUp from "react-countup";

const Service = () => {
  return (
    <div className="mb-16">
      <div>
        <h1 className="text-center text-4xl font-extrabold mt-20">
          We Provide Best Medical Services
        </h1>
        <p className="text-center text-[16px] font-normal mt-4 text-[#0F0F0F] mb-8">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>
      </div>
      <div className="flex justify-center mx-auto">
        <div className="flex gap-5 ">
          <div className="bg-white py-10 pl-10 p0 rounded-2xl w-[299px]">
            <img
              src="https://i.ibb.co.com/tMHkKNsb/success-doctor.png"
              alt=""
            />
           <div className="flex">
           <CountUp start={0} end={199} delay={2}   duration={3.75}>
              {({ countUpRef }) => (
                <div className="text-6xl font-extrabold mt-5">
                  <span ref={countUpRef} ></span>
                </div>
              )}
            </CountUp>
            <h1 className="text-6xl font-extrabold mt-5">+</h1>
           </div>
            <p className="text-2xl font-semibold text-[#0F0F0F99] mt-4">
              Total Doctors
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl w-[299px]">
            <img
              src="https://i.ibb.co.com/1f6DT7wK/success-review.png"
              alt=""
            />
              <div className="flex">
           <CountUp start={0} end={300} delay={2}   duration={3.75}>
              {({ countUpRef }) => (
                <div className="text-6xl font-extrabold mt-5">
                  <span ref={countUpRef} ></span>
                </div>
              )}
            </CountUp>
            <h1 className="text-6xl font-extrabold mt-5">+</h1>
           </div>
            <p className="text-2xl font-semibold text-[#0F0F0F99] mt-4">
              Total Reviews
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl w-[299px]">
            <img
              src="https://i.ibb.co.com/DPyq5Y0P/success-patients.png"
              alt=""
            />
              <div className="flex">
           <CountUp start={0} end={467} delay={2}   duration={3.75}>
              {({ countUpRef }) => (
                <div className="text-6xl font-extrabold mt-5">
                  <span ref={countUpRef} ></span>
                </div>
              )}
            </CountUp>
            <h1 className="text-6xl font-extrabold mt-5">+</h1>
           </div>
            <p className="text-2xl font-semibold text-[#0F0F0F99] mt-4">
              Patients
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl w-[299px]">
            <img
              src="https://i.ibb.co.com/BV70TrSQ/success-staffs.png"
              alt=""
            />
               <div className="flex">
           <CountUp start={0} end={1900} delay={2}   duration={3.75}>
              {({ countUpRef }) => (
                <div className="text-6xl font-extrabold mt-5">
                  <span ref={countUpRef} ></span>
                </div>
              )}
            </CountUp>
            <h1 className="text-6xl font-extrabold mt-5">+</h1>
           </div>
            <p className="text-2xl font-semibold text-[#0F0F0F99] mt-4">
              Total Stuffs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
