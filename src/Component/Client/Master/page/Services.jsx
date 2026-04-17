
import React, { useEffect, useState } from "react";
import Header from "../../include/header";
import Footer from "../../include/footer";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/Category")
      .then((res) => {
        console.log("API DATA:", res.data);
        setServices(res.data);
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  }, []);

  return (
    <>
      <Header />

      {/* Hero Start */}
      <div className="container-fluid bg-light page-header py-5 mb-5">
        <div className="container text-center py-5">
          <h1 className="display-1 animated slideInLeft">Service</h1>

          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center animated slideInLeft mb-0">
              <li className="breadcrumb-item">
                <a className="text-primary" href="#">
                  Home
                </a>
              </li>
              <li className="breadcrumb-item">
                <a className="text-primary" href="#">
                  Pages
                </a>
              </li>
              <li className="breadcrumb-item active">Service</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Hero End */}

      {/* Service Start */}
      <div className="container-fluid service py-5">
        <div className="container">
          <div className="text-center wow fadeIn">
            <h1 className="font-dancing-script text-primary">Our Services</h1>
            <h1 className="mb-5">Explore Our Services</h1>
          </div>

          <div className="row g-4 text-center">
            {services.length > 0 ? (
              services.map((item) => (
                <div
                  className="col-md-6 col-lg-4"
                  key={item.Categoryid || item.id}
                >
                  <div className="service-item h-100 d-flex flex-column p-3 border rounded">
                    {/* Image */}
                    <div
                      style={{
                        height: "200px",
                        overflow: "hidden",
                        borderRadius: "10px",
                      }}
                    >
                      <img
                        src={`http://localhost:5000/uploads/${item.image}`}
                        alt={item.CategoryName}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="mt-3 d-flex flex-column flex-grow-1">
                      <h3 className="mb-2">{item.CategoryName}</h3>
                      <p className="mb-2">{item.Description}</p>
                      <p className="text-primary fw-bold">₹{item.Price}</p>

                      {/* Button at bottom */}
                      <div className="mt-auto">
                        {/* <a
                          className="btn btn-sm btn-primary text-uppercase w-100"
                          href="#"
                        >
                          BOOK NOW
                        </a> */}
                        <Link
                          to={`/booking/${item.Categoryid}`}
                          className="btn btn-sm btn-primary text-uppercase w-100"
                        >
                          BOOK NOW
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <h4>No services found</h4>
            )}
          </div>
        </div>
      </div>
      {/* Service End */}

      <Footer />
    </>
  );
}
