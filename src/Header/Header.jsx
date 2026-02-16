import React from 'react'
import { Navbar, Container, Nav, Button } from 'react-bootstrap'
import App from '../App'

const Header = () => {
  return (
    <>
      <div id="about" className="container">
        <div className="row align-items-center pb-4 sticky-top" style={{ backgroundColor: "rgb(229, 242, 242)" }}>

          {/* Name */}
          <div className="col-12 col-md-4 text-center text-md-start">
            <div className="px-3 px-lg-4 pt-3">
              <h2 className="fw-bold text-black">Mansi</h2>
            </div>
          </div>

          {/* Menu */}
          <div className="col-12 col-md-6">
            <div className="px-3 px-lg-5 pt-3">
              <Navbar expand="md">
                <Navbar.Toggle
                  aria-controls="main-nav"
                  className="d-md-none mx-auto"
                />

                <Navbar.Collapse id="main-nav">
                  <Nav className="me-md-auto fw-semibold gap-md-4 text-center">
                    <Nav.Link href="#about" className="text-dark">About</Nav.Link>
                    <Nav.Link href="#education" className="text-dark">Education</Nav.Link>
                    <Nav.Link href="#work" className="text-dark">Work</Nav.Link>
                    <Nav.Link href="#contact" className="text-dark">Contact</Nav.Link>
                  </Nav>
                </Navbar.Collapse>
              </Navbar>
            </div>
          </div>

          {/*  Button  */}
          <div className="col-12 col-md-2 ps-md-4 text-center text-md-end text-nowrap pt-4">
            <a href="#contact"> <Button variant="outline-dark" className="rounded-4 px-4 pt-2 pb-2 w-md-auto" > Hire Me </Button> </a>
          </div>

        </div>

        <div className="row align-items-start gx-4">

          {/* LEFT CARD */}
          <div className="col-lg-4 col-sm-12">
            <div className="card rounded-5 w-100" style={{ height: "630px" }}>

              <div className="d-flex justify-content-center pt-5 pb-3 px-0 py-0">
                <img
                  src="mansi3.png"
                  className="rounded-circle"
                  alt="profile"
                  style={{
                    width: "300px",
                    height: "300px",
                    objectFit: "cover",
                    border: "3px dashed green",
                    padding: "10px"
                  }}
                />
              </div>

              <div className="card-body text-center">
                <h1 className="card-title">Patadiya Mansi</h1>
                <p className="card-text pb-4">I am a Front-End developer</p>

                <a href="https://www.linkedin.com/in/mansi-patadiya-19491b363" target="_blank" className="text-dark me-2">
                  <i className="fa-brands fa-linkedin fs-1"></i>
                </a>
                <a
                  href="https://www.instagram.com/Mansi-patadiya"
                  target="_blank"
                  className="text-dark me-2"
                >
                  <a
                    href="https://www.instagram.com/mansisoni1822"
                    target="_blank"
                    className="text-dark me-2"
                  >
                    <i className="fa-brands fa-square-instagram fs-1"></i>
                  </a>
                </a>
                {/* <i className="fa-brands fa-square-twitter fs-1 me-2"></i> */}
                <a
                  href="https://facebook.com/share/p/17vpRd6tpb/"
                  target="_blank"
                  className="text-dark"
                >
                  <i className="fa-brands fa-square-facebook fs-1"></i>
                </a>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-8 col-sm-12 d-flex flex-column gap-3">

            <div className="card border-0 rounded-5 p-5 shadow-sm">
              <p className="text-muted mb-2">Hello There!</p>

              <h1 className="hero-title">
                I’M <span className="outline-text">MANSI Patadiya</span>, A
                Front End Developer
                who creates responsive and interactive websites <span className="outline-text">
                  with strong focus.</span>

              </h1>

              <p className="text-muted mt-3 pb-4">Available for freelancing</p>

              <div className="col-12 col-md-2 text-center text-md-end text-nowrap">
                <Button
                  variant="outline-dark"
                  className="rounded-4 px-4 pt-2 pb-2 w-md-auto bg-success text-white border-0"

                >
                  <a href="../public/Mansi-2.pdf" download className='text-white text-decoration-none' target='_blank'>Dowenload CV</a>
                </Button>
              </div>
            </div>

            <div className="card border-0 rounded-4 shadow-sm align-items-center justify-content-center" style={{ height: "150px", width: "100%" }}>
              <marquee behavior="scroll" direction="left">
                <h3 className="mb-0">
                  My name is Mansi patadiya.I am a Front-End Developer.I am Developed and maintained responsive user interfaces.
                </h3>
              </marquee>
            </div>



          </div>
        </div>
        {/* education and experience */}
        <div id="education" className="row">
          <div className="col-md-6 mt-5">
            <div className="bg-white rounded-5 p-5 h-100">
              <h4 className="mb-4">Experience</h4>

              <div className="d-flex d-sm-flex flex-column flex-lg-row mb-4 pb-4 border p-4">
                <div className="me-4">
                  
                    <i class="fa-solid fa-briefcase fs-1"></i>
                  
                </div>

                <div>
                  <p className="text-muted mb-3">July,2025-till present</p>
                  <h5 className="mb-3">Front-End developer</h5>
                  <p className="text-muted mb-0">Amar Infotech,Ahmedabad</p>
                </div>

              </div>
            </div>
          </div>

          <div className="col-md-6 mt-5">
            <div className="bg-white rounded-5 p-5 h-100">
              <h4 className="mb-4">Education</h4>

              <div className="d-flex d-sm-flex-column mb-4 pb-4 border-bottom p-4">
                <div className="me-4">
                 <i class="fa-solid fa-building-columns fs-1"></i>
                </div>

                <div>
                  <p className="text-muted mb-3">2022 – 2025</p>
                  <h5 className="mb-3">Bachelor of Computer Applications.</h5>
                  <p className="text-muted mb-0">Adarsh College</p>
                </div>
              </div>

              <div className="d-flex d-sm-flex-column mb-4 pb-4 border-bottom p-4">
                <div className="me-4">
                  <i class="fa-solid fa-school fs-1"></i>
                </div>

                <div>
                  <p className="text-muted mb-3">2021 – 2022</p>
                  <h5 className="mb-3">H.S.C</h5>
                  <p className="text-muted mb-0">Adarsh High secondary school</p>
                </div>
              </div>

              {/* <div className="d-flex d-sm-flex-column border-bottom p-4">
                <div className="me-4">
                  <div
                    className="border border-dark rounded-2"
                    style={{ width: "24px", height: "24px" }}
                  ></div>
                </div>

                <div>
                  <p className="text-muted mb-3">2020 – 2021</p>
                  <h5 className="mb-3">S.S.C</h5>
                  <p className="text-muted mb-0">
                    Adarsh school
                  </p>
                </div>
              </div> */}
            </div>
          </div>

        </div>

        {/* Skill */}

        <div className="text-center mb-5 mt-5 ">
          <p className="text-muted mb-2 mt-4">Pro Skills</p>
          <h1 className="fw-bold display-5">Let’s Explore My Skills</h1>
        </div>

        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="Figma-logo.svg" alt="" width="40" />
              </div>

              <h5 className="mb-4">Figma</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  77%
                </div>
              </div>

            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="tailwild2.png" alt="" width="100" />
              </div>

              <h5 className="mb-4">Tailwand</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  93%
                </div>
              </div>

            </div>
          </div>
          {/* Card 3 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="photoshop.jpeg" alt="" width="65" />
              </div>

              <h5 className="mb-4">Photoshop</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  70%
                </div>
              </div>

            </div>
          </div>

          {/* Card 4 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="html.png" alt="" width="65" />
              </div>

              <h5 className="mb-4">HTML</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  98%
                </div>
              </div>

            </div>
          </div>

          {/* Card 5 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="css.png" alt="" width="45" />
              </div>

              <h5 className="mb-4">CSS</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  95%
                </div>
              </div>

            </div>
          </div>

          {/* Card 6 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="boostrap.png" alt="" width="65" />
              </div>

              <h5 className="mb-4">Boostrap</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  66%
                </div>
              </div>

            </div>
          </div>

          {/* Card 7 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="java.png" alt="" width="55" />
              </div>

              <h5 className="mb-4">Javascript</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  82%
                </div>
              </div>

            </div>
          </div>
          {/* Card 8 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card skill-card border-1 bg-transparent rounded-4 text-center p-4 h-100 shadow-sm">

              <div className="mb-3">
                <img src="react.png" alt="" width="65" />
              </div>

              <h5 className="mb-4">React</h5>

              <div
                className="progress rounded-pill"
                style={{ height: "40px", background: "#dce9e4" }}
              >
                <div
                  className="progress-bar skill-progress rounded-pill fw-semibold fs-5"
                  style={{ width: "99%", background: "#3f7f66" }}
                >
                  74%
                </div>
              </div>

            </div>
          </div>


        </div>


        {/* Work and project */}
        <div id="work" className="row mt-5 bg-white p-3 pt-5">
          <div className="text-center mb-2">
            <h1 className="fw-bold display-5">Works & Projects</h1>
            <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
              Check out some of my design projects, meticulously crafted with love and dedication.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {/* internet research */}

            <div className="col-12 col-sm-6 col-lg-4 d-flex">
              <a
                href="https://website-kohl-beta-67.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none w-100"
              >
                <div className="card border-0 rounded-4 shadow-sm w-100 project-card">

                  <div className="project-img">
                    <img src="mobile2.jpeg" alt="" width={'100%'} />
                    <div className="project-overlay">
                      <div className="play-btn">
                        <i className="fa-solid fa-mobile-screen-button"></i>
                      </div>
                    </div>
                  </div>

                  <div className="card-body">
                    <p className="text-muted mb-1">Research Business</p>
                    <h5 className="fw-semibold">Internet research</h5>
                    <p className='text-muted mb-1'>This website helps you research information from the internet.
                      The interface is simple and easy to use.Suitable for beginners and regular users.
                    </p>
                  </div>
                </div>
              </a>

            </div>
            {/* juice website coffee demo-2 */}
            <div className="col-12 col-sm-6 col-lg-4 d-flex">
              <a
                href="https://juice-phi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none w-100"
              >
              <div className="card border-0 rounded-4 shadow-sm w-100 project-card">

                <div className="project-img">
                  <img src="juice.jpg" alt="" width={'100%'} />
                  <div className="project-overlay">
                    <div className="play-btn">
                      <i className="fa-solid fa-mobile-screen-button"></i>
                    </div>
                  </div>
                </div>

                <div className="card-body">
                  <p className="text-muted mb-1">Design</p>
                  <h5 className="fw-semibold">Juice Shop UI Design</h5>
                  <p className="text-muted mb-1">The juice shop UI design focuses on a clean and fresh look. It uses bright colors
                     like orange, green, and yellow to create a natural and energetic feel.</p>
                </div>

              </div>
              </a>
            </div>

            {/* service  */}
            <div className="col-12 col-sm-6 col-lg-4 d-flex">
              
              <a
                href="https://services-nu-ruddy.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none w-100"
              >
              <div className="card border-0 rounded-4 shadow-sm w-100 project-card">

                <div className="project-img">
                  <img src="growbusi.jpeg" alt="" />
                  <div className="project-overlay">
                    <div className="play-btn">
                      <i className="fa-solid fa-mobile-screen-button"></i>
                    </div>
                  </div>
                </div>

                <div className="card-body">
                  <p className="text-muted mb-1">Services</p>
                  <h5 className="fw-semibold">Grow your online business</h5>
                  <p className="text-muted mb-1">Grow your online business with a clean and user friendly platform.Improve trust with 
                    a professional design and clear content.</p>
                </div>

              </div>
              </a>
            </div>

            {/* cake */}
            <div className="col-12 col-sm-6 col-lg-4 d-flex">
               <a
                href="https://cake-liard.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none w-100"
              >
              <div className="card border-0 rounded-4 shadow-sm w-100 project-card">

                <div className="project-img">
                  <img src="cake.webp" alt="" />
                  <div className="project-overlay">
                    <div className="play-btn">
                      <i className="fa-solid fa-mobile-screen-button"></i>
                    </div>
                  </div>
                </div>

                <div className="card-body">
                  <p className="text-muted mb-1">Cake UI</p>
                  <h5 className="fw-semibold">Best selling</h5>
                  <p className="text-muted mb-1">Customers choose these cakes for birthdays, 
                    celebrations, and special moments. The designs look attractive and the quality stays consistent.</p>
                </div>

              </div>
              </a>
            </div>
            {/* Fruite shope */}
            <div className="col-12 col-sm-6 col-lg-4 d-flex">
               <a
                href="https://photoshop-lemon.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none w-100"
              >
              <div className="card border-0 rounded-4 shadow-sm w-100 project-card">

                <div className="project-img">
                  <img src="fruite.webp" alt="" />
                  <div className="project-overlay">
                    <div className="play-btn">
                      <i className="fa-solid fa-mobile-screen-button"></i>
                    </div>
                  </div>
                </div>

                <div className="card-body">
                  <p className="text-muted mb-1">Fruite UI</p>
                  <h5 className="fw-semibold">Fruite Shope</h5>
                  <p className="text-muted mb-1">A fruit shop offers fresh and high quality fruits for
                     daily needs.The shop supports a healthy lifestyle through fresh daily produce.</p>
                  
                </div>

              </div>
              </a>
            </div>
          </div>
        </div>

        {/* contact */}
        <div id="contact" className="bg-light py-5 mt-5">

          <div className="container">

            <div className="text-center mb-5">
              <p className="text-muted mb-2 text-uppercase">Contact</p>
              <h1 className="fw-semibold display-5">Get in Touch with Me!</h1>
            </div>

            <div className="row g-4">

              {/* Left Side */}
              <div className="col-lg-4">
                <div className="bg-white border rounded-4 p-4 h-100">

                  <div className="mb-4 pb-3 border-bottom">
                    <h6 className="fw-semibold">Address</h6>
                    <p className="text-muted mb-0">
                      Ahemedabad
                    </p>
                  </div>

                  <div className="mb-4 pb-3 border-bottom">
                    <h6 className="fw-semibold">Contact Number</h6>
                    <p className="text-muted mb-0">
                      7984296573
                    </p>
                  </div>

                  <div>
                    <h6 className="fw-semibold">Email Us</h6>
                    <p className="text-muted mb-0">
                      mansisoni1822@gmail.com
                    </p>
                  </div>

                </div>
              </div>

              {/* Right Side */}
              <div className="col-lg-8">
                <div className="bg-white border rounded-4 p-4">

                  <div className="row g-3">

                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control bg-light border py-3 rounded-3"
                        placeholder="Steve Milner"
                      />
                    </div>

                    <div className="col-md-6">
                      <input
                        type="email"
                        className="form-control bg-light border py-3 rounded-3"
                        placeholder="hello@websitename.com"
                      />
                    </div>

                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control bg-light border py-3 rounded-3"
                        placeholder="Your Subject"
                      />
                    </div>

                    <div className="col-12">
                      <textarea
                        rows="5"
                        className="form-control bg-light border py-3 rounded-3"
                        placeholder="Write Your message"
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button className="btn btn-success px-4 py-2 rounded-pill">
                        Send Me Message
                      </button>
                    </div>

                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Footer */}
        <h5 className="text-center mt-5 mb-5 fw-normal">
          Copyright @2026,{" "}
          <span className="text-success fw-semibold">Mansi</span>{" "}
          All Rights Reserved
        </h5>
      </div >

    </>
  )
}

export default Header
