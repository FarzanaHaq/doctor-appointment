import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { addBook, getBooks } from "../../utils";
import { ToastContainer, toast } from "react-toastify";

const Details = () => {
  const data = useLoaderData();
  const bookings = getBooks();
  const { id } = useParams();
  const navigate = useNavigate();

  const singleDoctors = data.find(
    (doctor) => doctor.registration_number === id
  );

  function handleBook(params) {
    const exists = bookings.find((doctor) => doctor.registration_number == id);
    if (exists) {
      toast("Appointment already exists");
      return
    }
    addBook(params);
    toast(`Appointment successful with ${singleDoctors.name}`);
    navigate('/')
  }

  return (
    <div>
      <div className="bg-white py-16 max-w-6xl mx-auto rounded-3xl my-8">
        <p className="text-3xl font-extrabold text-center">
          Doctor’s Profile Details
        </p>
        <p className="font-medium text-[16px] text-center mt-4">
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor
          amet ut. Suscipit sed est fermentum magna. Quis vitae tempus <br />{" "}
          facilisis turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>
      <div className="card lg:card-side bg-base-100 shadow-sm  max-w-6xl mx-auto rounded-3xl p-10">
        <figure>
          <img className="" src={singleDoctors.image} alt="Album" />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-3xl font-extrabold" >{singleDoctors.name}</h2>
          <p className="text-[#0F0F0F99] text-[18px] font-bold">{singleDoctors.education}</p>
          <p className="text-[20px] font-bold text-[#0F0F0F80]">Working at</p>
          <p className="text-[#0F0F0F] text-[20px] font-bold">{singleDoctors.Designation}</p>
          <p className="text-[#0F0F0FB3] text-[18px] font-medium">
            Reg No: {singleDoctors.registration_number}
          </p>
          <div className="flex w-[444px] text-[16px] font-medium">
            <p>Availability: </p>
            {singleDoctors.Availability.map((a) => (
              <p className="text-[#FFA000] bg-[#FFA00033] rounded-full text-center w-5 mr-10">{a}</p>
            ))}
          </div>
          <p className="text-[16px] font-medium">
            Consultation Fee:  
            <span className="text-[#176AE5] ml-2">
              Taka: {singleDoctors.fee} <span className="text-[#14141480]">(incl. Vat)</span> Per
              consultation
            </span>
          </p>
        </div>
      </div>
      <div className="bg-white p-8 max-w-6xl mx-auto  rounded-3xl mt-6 mb-20">
        <h1 className="text-center font-extrabold text-2xl">
          Book an Appointment
        </h1>
        <div className="flex items-center justify-between mt-8">
          <h1 className="font-bold text-[18px]">Availability</h1>
          <p className="text-[#09982F] bg-[#09982F1A] rounded-full py-2 px-4">
            Doctor Available Today
          </p>
        </div>
        <p className="py-9 text-[#FFA000]">
          Due to high patient volume, we are currently accepting appointments
          for today only. We appreciate your understanding and cooperation.
        </p>
        <button
          className="btn btn-block bg-[#176AE5] text-white rounded-full"
          onClick={() => handleBook(singleDoctors)}
        >
          Book an appointment
        </button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Details;
