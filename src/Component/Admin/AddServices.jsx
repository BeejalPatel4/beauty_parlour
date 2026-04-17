import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
// import { toast } from "react-toastify";
import axios from "axios";

function AddServices() {
  const [formData, setFormData] = useState({
    CategoryName: "",
    Description: "",
    Price: "",
    image: null,
  });

  const navigation = useNavigate();
  const location = useLocation();
  const editData = location.state?.service;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("CategoryName", formData.CategoryName);
    data.append("Description", formData.Description);
    data.append("Price", formData.Price);
    if (formData.image) {
      data.append("image", formData.image);
    }
    if (editData) {
      data.append("oldImage", editData.image); //keeping old image
    }
    try {
      if (editData) {
        // UPDATE
        await axios.put(
          `http://localhost:5000/api/Category/${editData.Categoryid}`,
          data
        );

        alert("Service Updated Successfully");
        navigation("/admin/PackageManage");
      } else {
        // CREATE
        await axios.post("http://localhost:5000/api/Category", data);

        alert("Service Added Successfully");
        navigation("/admin/PackageManage");
      }
    } catch (err) {
      console.error(err);
      alert("Operation Failed");
    }
  };
  useEffect(() => {
    if (editData) {
      setFormData({
        CategoryName: editData.CategoryName,
        Description: editData.Description,
        Price: editData.Price,
        image: editData.image,
      });
    }
  }, [editData]);
  return (
    <div style={containerStyle}>
      {/* Form Section */}
      <div style={formWrapperStyle}>
        <form
          onSubmit={handleSubmit}
          style={{ width: "80%", maxWidth: "500px" }}
        >
          <h2 style={headingStyle}>Add New Service </h2>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Service Name</label>
            <input
              type="text"
              name="CategoryName"
              value={formData.CategoryName}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Enter service name"
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Description</label>
            <textarea
              name="Description"
              onChange={handleChange}
              value={formData.Description}
              style={inputStyle}
              placeholder="Enter service description"
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Price</label>
            <input
              type="text"
              name="Price"
              onChange={handleChange}
              value={formData.Price}
              style={inputStyle}
              placeholder="Enter service price"
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Service Image</label>
            <input type="file" name="image" onChange={handleFileChange} />
          </div>

          {/* <button type="submit" style={buttonStyle}>
            Add Service
          </button> */}

          <button type="submit" style={buttonStyle}>
            {editData ? "Update Service" : "Add Service"}
          </button>
        </form>
      </div>

      {/* Preview Section */}
      <div style={previewWrapperStyle}>
        <h3 style={{ marginBottom: "20px" }}> Image Preview</h3>

        {/* {formData.image ? (
          <img
            src={URL.createObjectURL(formData.image)}
            alt="preview"
            style={imageStyle}
          />
        ) : (
          <p style={{ color: "#aaa" }}>No Image Selected</p>
        )} */}
        {formData.image ? (
          <img
            src={
              typeof formData.image === "string"
                ? `http://localhost:5000/uploads/${formData.image}`
                : URL.createObjectURL(formData.image)
            }
            alt="preview"
            style={imageStyle}
          />
        ) : (
          <p style={{ color: "#aaa" }}>No Image Selected</p>
        )}
      </div>
    </div>
  );
}

const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "90vh",
  backgroundColor: "#e9f9ff",
  gap: "30px",
  padding: "30px",
};

const formWrapperStyle = {
  flex: 1,
  backgroundColor: "#fff",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  display: "flex",
  justifyContent: "center",
};

const headingStyle = {
  textAlign: "center",
  marginBottom: "30px",
  color: "#24a0ed",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontWeight: "bold",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "1rem",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#24a0ed",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
};

const previewWrapperStyle = {
  flex: 1,
  backgroundColor: "#fff",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const imageStyle = {
  maxWidth: "100%",
  maxHeight: "300px",
  borderRadius: "10px",
  objectFit: "cover",
};
export default AddServices;
