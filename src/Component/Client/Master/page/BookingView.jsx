

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../../include/header";
import Footer from "../../include/footer";
export default function BookingView() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { bookingId, user, service, form } = state || {};
  const [booking, setBooking] = useState({});

  useEffect(() => {
    if (bookingId) {
      axios
      // this the get the booking id that caret all booking page  but this get from the db
        .get(`http://localhost:5000/auth/book/${bookingId}`)

        .then((res) => setBooking(res.data))
        .catch((err) => console.log(err));
    }
  }, [bookingId]);

  // its status value of tha db and connect to show ui with deffrent colore bettershow
  const getStatusClass = (status) => {
    if (status === "Accepted") return "bg-success";
    if (status === "Rejected") return "bg-danger";
    return "bg-warning text-dark";
  };

  return (
   <>
   <Header></Header>
    <div className="container mt-5 d-flex justify-content-center">
      
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "650px", width: "100%", borderRadius: "15px" }}
      >
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="text-primary m-0">Booking View</h4>

         
        </div>

        <hr />

        {/* USER INFO */}
        <div className="mb-3">
          <h5 className="text-secondary">👤 User Info</h5>
          <p className="mb-1"><b>Name:</b> {user?.Name}</p>
          <p className="mb-1"><b>Email:</b> {user?.Email}</p>
          <p className="mb-0"><b>Phone:</b> {user?.Phone}</p>
        </div>

        <hr />

        {/* SERVICE INFO */}
        <div className="mb-3">
          <h5 className="text-secondary">🛠 Service</h5>
          <p className="mb-1"><b>Service:</b> {service?.CategoryName}</p>
          <p className="mb-0">
            <b>Price:</b>{" "}
            <span className="text-success fw-bold">₹{service?.Price}</span>
          </p>
        </div>

        <hr />

        {/* APPOINTMENT */}
        <div className="mb-3">
          <h5 className="text-secondary">📅 Appointment</h5>
          <p className="mb-1"><b>Date:</b> {form?.date}</p>
          <p className="mb-1"><b>Time:</b> {form?.time}</p>
          <p className="mb-0">
            <b>Note:</b>{" "}
            <span className="text-muted">{form?.note || "No note"}</span>
          </p>
        </div>

        <hr />

        {/* TOTAL */}
        <div className="d-flex justify-content-between align-items-center">
          <h5>Total Amount</h5>
          <h4 className="text-primary fw-bold">₹{service?.Price}</h4>
           {/* STATUS BADGE */}
          <span className={`badge px-3 py-2 ${getStatusClass(booking?.Status)}`}>
            {booking?.Status || "Pending"}
          </span>
        </div>

        {/* BUTTON */}
        <div className="text-center mt-4">
          <button
            className="btn btn-success px-4 py-2"
            onClick={() => navigate("/order")}
          >
            Back to
          </button>
        </div>
      </div>
    </div>
    <Footer></Footer>
    </>
  );
}