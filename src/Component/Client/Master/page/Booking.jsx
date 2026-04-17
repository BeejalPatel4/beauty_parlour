


import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../include/header";
import Footer from "../../include/footer";
export default function Booking() {
  const [service, setService] = useState({});
  const [form, setForm] = useState({
    date: "",
    time: "",
    note: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  // GET SERVICE DATA
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/api/Category/${id}`)
        .then((res) => {
          setService(res.data);
        })
        .catch((err) => console.log(err));
    }
  }, [id]);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT BOOKING
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!id) {
      alert("Category not selected");
      return;
    }
// GET ALL RESPONCES
    axios
      .post("http://localhost:5000/appointment/book", {
        UserId: user?.id,
        CategoryId: id,
        AppointmentDate: form.date,
        AppointmentTime: form.time,
        Price: service?.Price || 0,
        note: form.note,
        Status: "Pending",
      })
      .then((res) => {
        console.log("Booking Created:", res.data);

        alert("Appointment Booked ");

      //  NAVIGATE THE BILLING PAGE WITH BOOKING ID AND I ADD SOME VALUE 
        navigate("/bookingview", {
          state: {
            bookingId: res.data._id,
            user,
            service,
            form,
          },
        });
      })
      .catch((err) => {
        console.log(err);
        alert("Error booking appointment");
      });
  };

  return (
    <>
    <Header></Header>
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Book Appointment</h2>

      <form onSubmit={handleSubmit} className="row g-3">

        {/* USER INFO */}
        <div className="col-md-6">
          <input className="form-control" value={user?.Name || ""} readOnly />
        </div>

        <div className="col-md-6">
          <input className="form-control" value={user?.Email || ""} readOnly />
        </div>

        <div className="col-md-6">
          <input className="form-control" value={user?.Phone || ""} readOnly />
        </div>

        {/* DATE */}
        <div className="col-md-6">
          <input
            type="date"
            name="date"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        {/* TIME */}
        <div className="col-md-6">
          <input
            type="time"
            name="time"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        {/* NOTE */}
        <div className="col-12">
          <textarea
            name="note"
            className="form-control"
            placeholder="Note"
            onChange={handleChange}
          ></textarea>
        </div>

        {/* SERVICE INFO */}
        <div className="col-12 text-center mt-3">
          <h5>Service: {service?.CategoryName}</h5>
          <h6 className="text-primary">Price: ₹{service?.Price}</h6>
        </div>

        {/* SUBMIT */}
        <div className="col-12">
          <button className="btn btn-primary w-100">
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
    <Footer></Footer>
    </>
  );
}