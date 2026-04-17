import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

const ASidebar = () => {
  return (
    <>
      <section className="side-bar">
        <div className="admin-icon">
          <a href="logout.html">
            <i className="fa fa-user"></i>
            <b>Admin</b>
          </a>
        </div>

        <ul className="navbar">
          <li>
            <Link to={""}>
              <i className="fa fa-gauge-high"></i>Dashboard
            </Link>
          </li>

          <li>
            <a href="#">
              <i className="fa fa-list"></i> Services
              <i className="fa fa-angle-down down"></i>
            </a>
            <ul className="subline">
              
              <li>
                <Link to={"AddServices"}>
                  <i className="fa-brands fa-servicestack"></i>Add Services
                </Link>
              </li>
              <li>
                <Link to={"PackageManage"}>
                  <i className="fa fa-gauge-high"></i>Manage
                </Link>
              </li>
            </ul>
          </li>



    
      <li>
            <a href="#">
              <i className="fa fa-list"></i> User Manage
              <i className="fa fa-angle-down down"></i>
            </a>
            <ul className="subline">
              
              <li>
                <Link to={"User"}>
                  <i className="fa-brands fa-servicestack"></i> ALL USER
                </Link>
              </li>
             
            </ul>
          </li>
  
    
      <li>
            <a href="#">
              <i className="fa fa-list"></i>  Manage Booking
              <i className="fa fa-angle-down down"></i>
            </a>
            <ul className="subline">
              
              <li>
                <Link to={"Appointment"}>
                  <i className="fa fa-rectangle-list"></i> All Booking
                </Link>
              </li>
             
            </ul>
          </li>


          <li>
            <a href="manageissues.html">
              <i className="fa fa-table-cells"></i> Manage Issues
            </a>
          </li>

          <li>
            <a href="manageenquiries.html">
              <i className="fa-solid fa-circle-question"></i> Manage Enquiries
            </a>
          </li>

          <li>
            <a href="managepage.html">
              <i className="fa fa-file"></i> Manage Pages
            </a>
          </li>

           <li>
            <a href="managepage.html">
           <i className="fa-solid fa-file-invoice"></i>   Invoices
            </a>
          </li>
        </ul>
      </section>
    </>
  );
};
export default ASidebar;
