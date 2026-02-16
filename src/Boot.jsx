import React from 'react'

const Boot = () => {
  return (
    <>
    <div className="row">
        <div className="col-lg-6 col-sm-12">
                <div className="card rounded-5" style={{ width: "450px", height: "auto" }}>

                  <div className="d-flex justify-content-center pt-5 pb-3" >
                    <img
                      src="Mansi2.jpg"
                      className="rounded-circle"
                      alt="profile"
                      style={{ width: "300px", height: "300px", objectFit: "cover" }}
                    />
                  </div>
                  <div className="card-body text-center">
                    <h1 className="card-title text-nowrap align-items-center">Patadiya Mansi</h1>
                    <p className="card-text pb-4">I am a Front-End developer</p>
                    {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
                    <i className="fa-brands fa-linkedin fs-1 text-dark pb-3"></i>
                    <i class="fa-brands fa-square-instagram fs-1 text-dark"></i>
                    <i class="fa-brands fa-square-twitter fs-1 text-dark"></i>
                    <i class="fa-brands fa-square-facebook fs-1 text-dark"></i>
                  </div>


                </div>
              </div>
        <div className="col-lg-6 col-sm-12">
                <div className="card rounded-5" style={{ width: "450px", height: "auto" }}>

                  <div className="d-flex justify-content-center pt-5 pb-3" >
                    <img
                      src="Mansi2.jpg"
                      className="rounded-circle"
                      alt="profile"
                      style={{ width: "300px", height: "300px", objectFit: "cover" }}
                    />
                  </div>
                  <div className="card-body text-center">
                    <h1 className="card-title text-nowrap align-items-center">Patadiya Mansi</h1>
                    <p className="card-text pb-4">I am a Front-End developer</p>
                    {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
                    <i className="fa-brands fa-linkedin fs-1 text-dark pb-3"></i>
                    <i class="fa-brands fa-square-instagram fs-1 text-dark"></i>
                    <i class="fa-brands fa-square-twitter fs-1 text-dark"></i>
                    <i class="fa-brands fa-square-facebook fs-1 text-dark"></i>
                  </div>


                </div>
              </div>
    </div>

    <div id="service" className="row py-5 bg-light rounded-5 mt-5">
          <div className="col-12 px-4 px-lg-5">

            {/* Heading */}
            <div className="text-center mb-5">
              <p className="text-muted mb-">Services</p>
              <h2 className=" fw-semibold fs-1 ">Quality Services</h2>
            </div>

            {/* Cards */}
            <div className="row g-4">

              <div className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100 border rounded-4 p-5 shadow-sm">
                  <div className="border border-dark mb-5" style={{ width: "34px", height: "42px" }}></div>
                  <h5 className="fw-semibold fs-4 mb-4">Brand Identity Design</h5>
                  <p className="text-muted">
                    Dorbesh gives you the blocks & kits you need to create a true website within minutes.
                  </p>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100 border rounded-4 p-5 shadow-sm">
                  <div className="border border-dark mb-5" style={{ width: "34px", height: "42px" }}></div>
                  <h5 className="fw-semibold fs-4 pb-3">Website Design</h5>
                  <p className="text-muted">
                    Dorbesh gives you the blocks & kits you need to create a true website within minutes.
                  </p>
                </div>
              </div>

              <div className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100 border rounded-4 p-4 shadow-sm">
                  <div className="border border-dark mb-5" style={{ width: "34px", height: "42px" }}></div>
                  <h5 className="fw-semibold fs-4 pb-3">Application Design</h5>
                  <p className="text-muted">
                    Dorbesh gives you the blocks & kits you need to create a true website within minutes.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        
    </>
  )
}

export default Boot 