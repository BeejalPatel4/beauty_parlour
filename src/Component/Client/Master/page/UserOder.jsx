

import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../include/header";
import Footer from "../../include/footer";
import { useNavigate } from "react-router-dom";
const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
 const navigate =useNavigate();
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      // user form local storage
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        console.log("User not logged in");
        return;
      }

      const userId = user.id; //user id fach the globl

      const res = await axios.get(
        `http://localhost:5000/appointment/all/${userId}`,
        {
          withCredentials :true
        }
      );

      console.log("FULL RESPONSE:", res.data);//response done with all booking

      if (res.data.success) {
        setAppointments(res.data.data);
      }

    } catch (error) {
      console.log("ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h3>Loading...</h3>;

  const handleBilling = (item) => {
  navigate(`/billing/${item.AppointmentId}`);
};
  return (
    <>
    <Header></Header>
    <div style={{ padding: "20px"}} className="text-center">
      <h2>My Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments found</p>
      ) : (
        <table border="1"  cellPadding="10" style={{ width: "100%" }}>
          <thead>
            <tr className="bg-primary">
             <th>ID</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Note</th>
              <th>Category</th>
              <th>Price</th>
              <th>Bill</th>
             
            </tr>
          </thead>

          <tbody>
            {appointments.map((item) => (
              <tr key={item.AppointmentId}>
                <td>{item.AppointmentId}</td>

                <td>
                  {new Date(item.AppointmentDate).toLocaleDateString()}
                </td>

                <td>{item.AppointmentTime}</td>

                <td
                  style={{
                    color:
                      item.Status === "Accepted"
                        ? "green"
                        : item.Status === "Rejected"
                        ? "red"
                        : "orange"
                  }}
                >
                  {item.Status}
                </td>

                <td>{item.note}</td>
                <td>{item.CategoryName}</td>
                <td>{item.Price}</td>
                  <td>
        {item.Status === "Accepted" && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => handleBilling(item)}
          >
            Billing
          </button>
        )}
      </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    
    </div>
    
    <Footer></Footer>
    </>
  );
};

export default MyAppointments;