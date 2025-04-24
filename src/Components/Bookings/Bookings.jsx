import React, { useEffect, useState } from "react";
import { getBooks, removeBook } from "../../utils";
import { ToastContainer, toast } from 'react-toastify';


const Bookings = () => {
  const [myBooking, setMyBooking] = useState([]);

  useEffect(() => {
    const bookings = getBooks();
    setMyBooking(bookings);
  }, []);
 
function handleClick(params) {
    removeBook(params)
    toast("Appointment Deleted")
    const bookings = getBooks();
    setMyBooking(bookings);
}
  return (
    <div>
      <div className=" py-16 max-w-6xl mx-auto rounded-3xl my-8">
        <p className="text-3xl font-extrabold text-center">
          My Today Appointments
        </p>
        <p className="font-medium text-[16px] text-center mt-4">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>
      </div>
      {myBooking.map((booking) => (
        <div>
          <div className="bg-white p-8 max-w-6xl mx-auto  rounded-3xl my-8">
            <div className="flex items-center justify-between mt-8">
              <div>
                <h1 className="font-bold text-[18px]">{booking.name}</h1>
                <p className="text-[#0F0F0F99]">{booking.education}</p>
              </div>
              <p className="text-[#0F0F0F99] ">
                Appointment Fee : {booking.fee} Taka + Vat
              </p>
            </div>
            <button onClick={() => handleClick(booking.registration_number)} className="btn btn-block btn-outline border-[#FF0000] text-[#FF0000] rounded-full mt-6">
              Cancel Appointment
            </button>
          </div>
        </div>
      ))}
      <ToastContainer />
    </div>
  );
};

export default Bookings;
