import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

const AHeader = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
     if (!user || user.role !== 1) {
    navigate("/login");
    return null;
  }
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/auth/logout",
        {},
        { withCredentials: true }
      );

      localStorage.removeItem("user");

      navigate("/admin"); 
    } catch (err) {
      console.log(err);
      alert("Logout failed");
    }
  };
  return (
    <>
      <header className="head">
        <div className="logo-name">
          <h2>beauty management system</h2>
        </div>
        <div className="logo">
          <span>
            <i className="fa fa-user"></i>
          </span>
          <span className="l-name">
            <h3>Welcome</h3>
            {/* <h5>Administrator</h5> */}
             <h5>
            {user?.role === 1 ? "Administrator" : "user"}
          </h5>
          </span>
          <span>
            <i className="fa fa-angle-down"></i>
          </span>
          <ul className="menu">
            <li>
              <a href="profile.html">
                profile<i className="fa fa-user"></i>
              </a>
            </li>
            {/* <li><a href="logout.html">logout <i className="fa fa-sign-out"></i></a></li> */}

            <li>
              <button
                onClick={handleLogout}
                style={{
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                }}
              >
                logout <i className="fa fa-sign-out"></i>
              </button>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
};
export default AHeader;
