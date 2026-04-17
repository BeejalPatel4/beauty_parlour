import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Header from "../../include/header";
import Footer from "../../include/footer";
const Billing = () => {
  const { id } = useParams();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/appointment/billing/${id}`)
      .then((res) => {
        setBill(res.data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!bill) return <h3>Loading...</h3>;

  return (
    <>
    <Header></Header>
    <div className="container mt-5">

      <h2 className="text-center">Invoice</h2>

      <div className="card p-4 shadow">

        <h4>User: {bill.UserName}</h4>
        <p>Email: {bill.email}</p>

        <hr />

        <h5>Service: {bill.CategoryName}</h5>
        <h5>Price: ₹{bill.Price}</h5>

        <hr />

        <p>Date: {bill.AppointmentDate}</p>
        <p>Time: {bill.AppointmentTime}</p>
        <p>Note: {bill.note}</p>

        <h3 className="text-success">
          TOTAL: ₹{bill.Price}
        </h3>
      <p>
  <b>Payment Status:</b>{" "}
  <span
    className={`badge ${
      bill.PaymentStatus === "Paid"
        ? "bg-success"
        : "bg-danger"
    }`}
  >
    {bill.PaymentStatus || "Unpaid"}
  </span>
</p>
        <button
          className="btn btn-primary mt-3"
          onClick={() => window.print()}
        >
          Print Invoice
        </button>

      </div>
    </div>
    <Footer></Footer>
    </>
  );
};

export default Billing;