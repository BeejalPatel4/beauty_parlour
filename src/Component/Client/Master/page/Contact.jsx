import React from "react";
import Header from "../../include/header";
import Footer from "../../include/footer";
export default function Contact() {
  return (
    <>
    <Header/>
      {/* <!-- Hero Start --> */}
      <div className="container-fluid bg-light page-header py-5 mb-5">
        <div className="container text-center py-5">
          <h1 className="display-1 animated slideInLeft">Contact</h1>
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
              <li className="breadcrumb-item active" aria-current="page">
                Contact
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* <!-- Hero End --> */}

      {/* <!-- Contact Start --> */}
      <div className="container-fluid py-5">
        <div className="container">
          <div className="text-center wow fadeIn" data-wow-delay="0.1s">
            <h1 className="font-dancing-script text-primary">Contact</h1>
            <h1 className="mb-5">Have Any Query? Contact Us</h1>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <h4 className="text-center lh-base mb-4">
                Receive messages instantly with our PHP and Ajax contact form -
                available in the{" "}
                <a href="https://htmlcodex.com/downloading/?item=3597">
                  Pro Version
                </a>{" "}
                only.
              </h4>
              <div className="wow fadeIn" data-wow-delay="0.3s">
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          placeholder="Your Name"
                        ></input>
                        <label for="name">Your Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="Your Email"
                        ></input>
                        <label for="email">Your Email</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="subject"
                          placeholder="Subject"
                        ></input>
                        <label for="subject">Subject</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          style={{ width: "100%" }}
                         
                        ></textarea>
                        <label for="message">Message</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <button
                        className="btn btn-primary w-100 py-3 ms-0"
                        type="submit"
                      >
                        SEND MESSAGE
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
      {/* <!-- Contact End --> */}
    </>
  );
}
