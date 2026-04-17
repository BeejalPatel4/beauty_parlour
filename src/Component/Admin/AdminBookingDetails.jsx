

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function AdminBookingDetails() {
  const { id } = useParams();
  const [booking, setBooking] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/appointment/book/${id}`)
        .then((res) => {
          setBooking(res.data);
        })
        .catch((err) => console.log(err));
    }
  }, [id]);

  const updateStatus = (status) => {
    axios
      .put(`http://localhost:5000/appointment/book/${id}`, {
        Status: status,
      })
      .then(() => {
        alert("Status Updated ");
        navigate("/Admin/appointment");
      })
      .catch((err) => console.log(err));
  };

  const getStatusClass = () => {
    if (booking?.Status === "Accepted") return "bg-success";
    if (booking?.Status === "Rejected") return "bg-danger";
    return "bg-warning text-dark";
  };
const updatePayment = (status) => {
  axios
    .put(`http://localhost:5000/appointment/payment/${id}`, {
      PaymentStatus: status,
    })
    .then(() => {
      alert("Payment status updated");

      setBooking({
        ...booking,
        PaymentStatus: status,
      });
    })
    .catch((err) => console.log(err));
};
  return (
    <div className="container mt-2 d-flex justify-content-center">
      <div className="card shadow-lg p-4" style={{ maxWidth: "600px", width: "100%", borderRadius: "15px" }}>
        
        <h3 className="text-center mb-4 text-primary">
          📋 Booking Details
        </h3>

        <div className="mb-3">
          <p><b>User ID:</b> {booking?.UserId}</p>
          <p><b>Service ID:</b> {booking?.CategoryId}</p>
          <p><b>Date:</b> {booking?.AppointmentDate}</p>
          <p><b>Time:</b> {booking?.AppointmentTime}</p>
          <p><b>Price:</b> <span className="text-success fw-bold">₹{booking?.Price}</span></p>

          <p>
            <b>Status:</b>{" "}
            <span className={`badge px-3 py-2 ${getStatusClass()}`}>
              {booking?.Status || "Pending"}
            </span>
          </p>

          <p>
            <b>Note:</b>{" "}
            <span className="text-muted">
              {booking?.note || "No note provided"}
            </span>
          </p>
        </div>
        <p>
  <b>Payment Status:</b>{" "}
  <span className={booking.PaymentStatus === "Paid" ? "text-success" : "text-danger"}>
    {booking.PaymentStatus}
  </span>
</p>

<button
  className="btn btn-success me-2"
  onClick={() => updatePayment("Paid")}
>
  Mark Paid
</button>

<button
  className="btn btn-warning"
  onClick={() => updatePayment("Unpaid")}
>
  Mark Unpaid
</button>

        <div className="d-flex justify-content-between mt-4">
          <button
            className="btn btn-success w-50 me-2"
            onClick={() => updateStatus("Accepted")}
          >
             Accept
          </button>

          <button
            className="btn btn-danger w-50 ms-2"
            onClick={() => updateStatus("Rejected")}
          >
             Reject
          </button>
        </div>

      </div>
    </div>
  );
}