


import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/auth/all");
      if (res && res.data) {
        setUsers(res.data);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load users");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(`http://localhost:5000/auth/user/${id}`, {
        withCredentials: true,
      });

      fetchUsers();
      toast.success("User deleted");
    } catch (error) {
      console.error(error.response?.data);
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container mt-5">
      
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Users</h2>
      </div>

      {/* Card */}
      <div className="card shadow-lg border-0">
        <div className="card-body">

          <div className="table-responsive">
            <table className="table table-hover align-middle text-center">
              
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((user, index) => (
                    <tr key={user.id || index}>

                      <td className="fw-bold">{index + 1}</td>

                      <td>{user.name}</td>

                      <td>{user.email}</td>

                      <td>{user.phone}</td>

                      {/* Role Badge */}
                      <td>
                        <span
                          className={`badge ${
                            user.role === 1
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {user.role === 1 ? "Admin" : "User"}
                        </span>
                      </td>

                      {/* Action Buttons */}
                      <td>
                        <div className="d-flex justify-content-center gap-2">

                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(user.id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminUsers;