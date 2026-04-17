


import React from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";

function Header() {
  const user = JSON.parse(localStorage.getItem("user"));
const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/auth/logout",
        {},
        { withCredentials: true }
      );

      localStorage.removeItem("user");
      navigate("/login");

    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <div className="container-fluid bg-light sticky-top p-0">
        <nav className="navbar navbar-expand-lg navbar-light p-0">
          <Link to="/" className="navbar-brand bg-primary py-4 px-5 me-0">
            <h1 className="mb-0">
              <i className="bi bi-scissors"></i>Salone
            </h1>
          </Link>

          <button
            type="button"
            className="navbar-toggler me-4"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse p-3" id="navbarCollapse">
            <div className="navbar-nav mx-auto">
              <Link to="/Home" className="nav-item nav-link active">Home</Link>
              <Link to="/about" className="nav-item nav-link">About</Link>
              <Link to="/service" className="nav-item nav-link">Service</Link>

              <Link to="/order" className="nav-item nav-link">Order</Link>


              <div className="nav-item dropdown">
                <Link
                  to="#"
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  Pages
                </Link>
                <div className="dropdown-menu bg-light mt-2">
                  <Link to="/team" className="dropdown-item">Our Team</Link>
                  <Link to="/testimonial" className="dropdown-item">Testimonial</Link>
                  <Link to="/404" className="dropdown-item">404 Page</Link>
                </div>
              </div>

              <Link to="/contact" className="nav-item nav-link">Contact</Link>
             {/* if NOT logged in */}
            {!user && (
              <>
                <Link to="/login" className="nav-item nav-link">Login</Link>
                
              </>
            )}

            {/*If logged in */}
            {user && (
              <button
                onClick={handleLogout}
                className="btn btn-link nav-item nav-link"
                style={{ textDecoration: "none" }}
              >
                Logout
              </button>
            )}
              <Link to="/signup" className="nav-item nav-link">Signup</Link>
            </div>

            <a
              className="btn btn-sm btn-primary"
              href="https://htmlcodex.com/downloading/?item=3597"
            >
              Buy Pro Version
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Header;
