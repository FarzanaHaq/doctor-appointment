import React, { useState } from "react";
import DoctorCard from "../DoctorCard/DoctorCard";

const DoctorDisplay = ({ data }) => {
  const [view, setView] = useState(false);

  function handleClick() {
    setView(!view);
  }
  return (
    <div>
      <div>
        <h1 className="text-center text-4xl font-extrabold mt-20">
          Our Best Doctors
        </h1>
        <p className="text-center text-[16px] font-normal mt-4 text-[#0F0F0F] mb-8">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a <br />{" "}
          routine checkup or urgent consultation, book appointments in minutes
          and receive quality care you can trust.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-6">
        {view
          ? data.map((data, index) => (
              <DoctorCard key={index} data={data}></DoctorCard>
            ))
          : data
              .slice(0, 6)
              .map((data, index) => (
                <DoctorCard key={index} data={data}></DoctorCard>
              ))}
      </div>
      <div className="flex justify-center mt-12">
      <button className="btn rounded-full text-white bg-[#176AE5] text-[18px] font-medium p-6" onClick={() => handleClick()}>View All Doctors</button>
      </div>
    </div>
  );
};

export default DoctorDisplay;
