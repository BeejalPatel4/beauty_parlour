import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminMaster from "../Admin/Master/AdminMaster";
import Dashboard from "../Admin/Dashboard";
// import Home from "../Client/Master/Home";
import PackageManage from "../Admin/PackageManage";
import AddServices from "../Admin/AddServices";
import LayOut from "../Client/LayOut";
import Login from "../Client/Master/Login";
import SingUp from "../Client/Master/SginUp";
import Home from "../Client/Master/Home";
import About from "../Client/Master/page/About";
import Contact from "../Client/Master/page/Contact";
import Services from "../Client/Master/page/Services";
import Booking from "../Client/Master/page/Booking";
import Billing from "../Client/Master/page/Billing";
import MangUser from "../Admin/MangUser";
import BookingMang from "../Admin/BookingMang";
import AdminBookingDetails from "../Admin/AdminBookingDetails";
import AdminBookings from "../Admin/BookingMang";
import UserOrders from "../Client/Master/page/UserOder";
import BookingView from "../Client/Master/page/BookingView";

const Routing = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Client  */}
          {/* <Route path="" element={<Home></Home>}></Route> */}
          <Route path="/" element={<LayOut> </LayOut>}></Route>
          <Route path="/Home" element={<Home></Home>}></Route>
          <Route path="/login" element={<Login></Login>}></Route>
          <Route path="/signup" element={<SingUp></SingUp>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="/contact" element={<Contact></Contact>}></Route>
          <Route path="/service" element={<Services></Services>}></Route>
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/bookingview" element={<BookingView />} />
          <Route path="/order" element={<UserOrders></UserOrders>} />
          <Route path="/billing/:id" element={<Billing />} />
          {/* Admin is the path that call like page name */}
          <Route path="Admin" element={<AdminMaster></AdminMaster>}>
            <Route path=" " element={<Dashboard></Dashboard>}></Route>
            <Route
              path="PackageManage"
              element={<PackageManage></PackageManage>}
            ></Route>
            <Route
              path="AddServices"
              element={<AddServices></AddServices>}
            ></Route>
            <Route path="User" element={<MangUser></MangUser>}></Route>
            <Route
              path="Appointment"
              element={<BookingMang></BookingMang>}
            ></Route>
            <Route
              path="BookingMang"
              element={<AdminBookings></AdminBookings>}
            ></Route>
            {/* <Route path="Booking/:id" element={<AdminBookingDetails />} /> */}
            {/* <Route path="/admin/booking/:id" element={<AdminBookingDetails />} /> */}
            <Route path="Appointment/:id" element={<AdminBookingDetails />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};
export default Routing;
