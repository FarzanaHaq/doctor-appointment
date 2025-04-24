import React from "react";
import { Link } from "react-router";
import { TbRegistered } from "react-icons/tb";

const DoctorCard = ({ data }) => {
  return (
    <div>
      <div className="card bg-base-100  shadow-sm">
        <figure className="px-5 pt-5">
          <img
            src={data.image}
            alt="Shoes"
            className="rounded-xl "
          />
        </figure>
        <div className="card-body items-start text-center">
          <div className="flex gap-4 items-center">
            <h1 className="text-[14px] font-medium text-[#09982F] bg-blue-100 rounded-full px-3 py-1.5">Available</h1>
            <p className="text-[14px] font-medium text-[#176AE5] bg-blue-100 rounded-full px-3 py-1.5">{data.experience} experience</p>
          </div>
          <h2 className="card-title text-2xl font-extrabold">{data.name}</h2>
          <p className="text-[18px] font-medium text-[#0F0F0F99]" >{data.education}</p>
        </div>
        <div className="card-body pt-0 mt-0">
        <div className="flex items-center gap-2">
            <TbRegistered />
            <p className="text-[#0F0F0FB3] text-[18px] font-medium">Reg No: {data.registration_number}</p>
          </div>
            <Link to={`details/${data.registration_number}`}>
              <button className="btn btn-outline btn-block text-[#176AE5] border-[#176AE5] text-[20px] font-bold">View Details</button>
            </Link>
          </div>
      </div>
    </div>
  );
};

export default DoctorCard;
