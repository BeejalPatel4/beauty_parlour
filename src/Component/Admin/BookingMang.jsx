


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const location = useLocation();

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/appointment/all-details"
      );

      console.log("FRESH DATA:", res.data);
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    try {
      await axios.delete(`http://localhost:5000/appointment/book/${id}`);
      fetchData(); // refresh
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [location]); // auto refresh

  const filtered = bookings.filter((item) =>
    item.UserName?.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusClass = (status) => {
    if (status === "Accepted") return "bg-success";
    if (status === "Rejected") return "bg-danger";
    return "bg-warning text-dark";
  };

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-primary">📋 Manage Bookings</h3>

        <input
          type="text"
          placeholder="🔍 Search user..."
          className="form-control w-25"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="card shadow" style={{ maxHeight: "500px", overflowY: "auto" }}>
        <table className="table table-hover text-center mb-0">

          <thead className="table-dark" style={{ position: "sticky", top: 0 }}>
            <tr>
              <th>No</th>
              <th>User</th>
              <th>Email</th>
              <th>Service</th>
              <th>Price</th>
              <th>Date</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item, index) => (
              <tr key={item.AppointmentId}>
                
                <td>{index + 1}</td>

                <td>{item.UserName}</td>
                <td>{item.UserEmail}</td>

                <td>{item.CategoryName}</td>

                <td className="fw-bold text-success">
                  ₹ {item.Price}
                </td>

                <td>{item.AppointmentDate}</td>

                {/* STATUS */}
                <td>
                  <span className={`badge px-3 py-2 ${getStatusClass(item.Status)}`}>
                    {item.Status || "Pending"}
                  </span>
                </td>

                {/* PAYMENT (FIXED) */}
                <td>
                  <span
                    className={`badge ${
                      item.PaymentStatus === "Paid"
                        ? "bg-success"
                        : "bg-danger"
                    }`}
                  >
                    {item.PaymentStatus || "Unpaid"}
                  </span>
                </td>

                {/* ACTION */}
                <td>
                  <Link
                    to={`/Admin/appointment/${item.AppointmentId}`}
                    className="btn btn-primary btn-sm"
                  >
                    View
                  </Link>

                  <button
                    className="btn btn-danger btn-sm ms-2"
                    onClick={() => deleteBooking(item.AppointmentId)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="9" className="text-muted py-3">
                  No bookings found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default AdminBookings;