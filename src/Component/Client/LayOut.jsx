import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./include/header";
import Footer from "./include/footer";
// import Home from "./Master/page/Home";
// import Header from '../include/header'
// import Footer from '../include/footer'
// import hero1 from '../assets/img/hero-slider-1.jpg';
// import hero1 from "../assets/img/hero-slider-1.jpg";
// import hero2 from "../assets/img/hero-slider-2.jpg";
// import hero3 from "../assets/img/hero-slider-3.jpg";

// import "../assets/css/bootstrap.min.css";
// import "../assets/css/bootstrap.min.css";
import "../Client/assets/css/bootstrap.min.css"
import "../Client/assets/css/style.css";
// import '../Client/assets/img/'

// import "Client/assets/js/main.js";
// import "../Client/assets/js/main.js"


import "../Client/assets/lib/animate/animate.css"
// import './assets/lib/animate/animate.min.css.'

import "../Client/assets/lib/animate/animate.css";
import "../Client/assets/lib/animate/animate.min.css";

// import "../assets/lib/counterup/counterup.min.js";
// import "../assets/lib/easing/easing.js";
// import "../assets/lib/lightbox/css/lightbox.min.css";
// import "../assets/lib/lightbox/js/lightbox.min.js";
import "lightbox2/dist/css/lightbox.min.css";
import "lightbox2/dist/js/lightbox.min.js";
import { AboutSection, TeamSection } from "./Master/page/About";
// import hero2 from "../assets/img/hero-slider-2";
import Hero from "../Client/assets/img/hero-slider-2.jpg";
// import "../assets/lib/owlcarousel/owl.carousel.js";
// import './assets/lib/owlcarousel/owl.min.carousel.js'
// import "../assets/lib/owlcarousel/owl.carousel.min.js";

// import './assets/lib/waypoints/waypoints.js'
// import "../assets/lib/waypoints/waypoints.min.js";

// import "../assets/lib/wow/wow.js";
// import "../assets/lib/wow/wow.min.js";
// import Home from "./Master/Home";


function LayOut() {
  return (
    <>
      
     
      <div className="container-fluid p-0 hero-header bg-light mb-5">
        <div className="container p-0">
             <Header></Header>
              <div className="row g-0 align-items-center">
                     <div className="col-lg-6 hero-header-text py-5">
                       <div className="py-5 px-3 ps-lg-0">
                         <h1 className="font-dancing-script text-primary animated slideInLeft">
                           Welcome
                         </h1>
                         <h1 className="display-1 mb-4 animated slideInLeft">
                           Beauty Salon Fashion for Women
                         </h1>
                         <div className="row g-4 animated slideInLeft">
                           <div className="col-md-6">
                             <div className="d-flex align-items-center">
                               <div className="btn-square btn btn-primary flex-shrink-0">
                                 <i className="fa fa-phone text-dark"></i>
                               </div>
                               <div className="px-3">
                                 <h5 className="text-primary mb-0">Call Us</h5>
                                 <p className="fs-5 text-dark mb-0">+123456789</p>
                               </div>
                             </div>
                           </div>
                           <div className="col-md-6">
                             <div className="d-flex align-items-center">
                               <div className="btn-square btn btn-primary flex-shrink-0">
                                 <i className="fa fa-envelope text-dark"></i>
                               </div>
                               <div className="px-3">
                                 <h5 className="text-primary mb-0">Mail Us</h5>
                                 <p className="fs-5 text-dark mb-0">info@domain.com</p>
                               </div>
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>
                     <div className="col-lg-6">
                       <div className="owl-carousel header-carousel animated fadeIn">
                       
                         <img className="img-fluid" src={Hero} alt="Hero 1" />
             
                       </div>
                     </div>
                   </div>
                   
             <AboutSection></AboutSection>
             <TeamSection></TeamSection>
           <Outlet>
            
           </Outlet>
             <Footer></Footer>
        </div>
      </div>
      
    </>
  );
}

export default LayOut;
