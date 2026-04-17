
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const PackageManage = () => {
  const [services, setServices] = useState([]);

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/Category");
      if (res && res.data) {
        setServices(res.data);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load services");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this package?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/Category/${id}`);
      fetchServices();
      toast.success("Deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="container mt-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold"> Manage Packages</h3>

        <Link
          to="/admin/AddServices"
          className="btn btn-success btn-sm"
        >
          <i className="fa fa-plus"></i> Add
        </Link>
      </div>

      {/* Card */}
      <div className="card shadow-sm">
        <div className="card-body p-0">

          <table className="table table-hover text-center mb-0">

            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Service</th>
                <th>Description</th>
                <th>Price</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {services.length > 0 ? (
                services.map((item, index) => (
                  <tr key={item.CategoryId || index}>

                    <td><b>{index + 1}</b></td>

                    <td>{item.CategoryName}</td>

                    <td>
                      <span style={{ fontSize: "13px" }}>
                        {item.Description}
                      </span>
                    </td>

                    <td>
                      <span className="badge bg-success">
                        ₹ {item.Price}
                      </span>
                    </td>

                    <td>
                      <img
                        src={`http://localhost:5000/uploads/${item.image}`}
                        alt=""
                        style={{
                          width: "55px",
                          height: "55px",
                          borderRadius: "6px",
                          objectFit: "cover",
                        }}
                      />
                    </td>

                    <td>
                      <div className="d-flex justify-content-center gap-2">

                        {/* Update */}
                        <Link
                          to="/admin/AddServices"
                          state={{ service: item }}
                          className="btn btn-outline-primary btn-sm"
                        >
                          <i className="fa fa-edit"></i>
                        </Link>

                        {/* Delete */}
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(item.CategoryId)}
                        >
                          <i className="fa fa-trash"></i>
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No services found</td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
};

export default PackageManage;
