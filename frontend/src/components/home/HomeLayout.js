import React from 'react';
import { Link } from 'react-router-dom'; 

function HomeLayout() {
  return (
    <div>
      {/* IMPORTANT: For the design to work, you must:
        1. Copy your template's 'assets' folder into your React project's 'public' folder.
        2. Link all the CSS files from the original HTML into your `public/index.html` file.
        
        Example for `public/index.html`:
        <head>
          ...
          <link rel="stylesheet" href="%PUBLIC_URL%/assets/css/bootstrap.min.css" />
          <link rel="stylesheet" href="%PUBLIC_URL%/assets/css/style.css" />
          ... and so on for all other CSS files.
        </head>
      */}

      <header>
        {/* <!-- Header Start --> */}
        <div className="header-area header_area">
          <div className="main-header">
            <div className="header-bottom header-sticky">
              <div className="logo">
               <Link to="/"><img src="assets/assets/img/logo/wio logo.png" alt="WIO Logo" width="180" /></Link>
              </div>
              <div className="header-left d-flex f-right align-items-center">
                <div className="main-menu f-right d-none d-lg-block">
                  <nav>
                    <ul id="navigation">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/collections">Collections</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>

                    </ul>
                  </nav>
                </div>
                <div className="header-right-btn f-right d-none d-lg-block ml-30">
                <Link to="/login" className="header-btn">Login</Link>
                </div>
              </div>
              <div className="col-12">
                <div className="mobile_menu d-block d-lg-none"></div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- Header End --> */}
      </header>
      <main>
        {/* <!--? slider Area Start--> */}
        <div className="slider-area position-relative">
          <div className="slider-active">
            <div className="single-slider position-relative hero-overly slider-height d-flex align-items-center" style={{ backgroundImage: "url('assets/img/hero/h1_hero.png')" }}>
              <div className="container">
                <div className="row">
                  <div className="col-xl-6 col-lg-6">
                    <div className="hero-caption">
                      <img className="rotateme" src="assets/assets/img/hero/hero-icon.png" alt="" />
                      <h1>Perfect Suit for the Perfect Day</h1>
                      <p>Designed to make you look your best on the most important day of your life – experience bespoke tailoring that fits your style and celebrates your love.</p>
                <Link to="/collections" className="btn">Our Collections</Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-img">
                <img src="assets/assets/img/gallery/wedding.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        {/* <!-- slider Area End--> */}
        {/* <!--? Clients Offers Start --> */}
        <div className="clients-area section-padding40">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="single-offers mb-50">
                  <div className="offers-img">
                    <img src="assets/assets/img/gallery/offers1.png" alt="" />
                  </div>
                  <div className="offers-cap">
                    <span>1</span>
                    <h3><Link to="/services">Elegance in Every Stitch</Link></h3>
                    <p>At Wear It Out, we offer premium wedding suits for grooms to rent. Our expert tailors ensure a perfect fit using the finest fabrics and timeless designs, so you look and feel your best on your special day.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="single-offers mb-50">
                  <div className="offers-img">
                    <img src="assets/assets/img/gallery/offers2.png" alt="" />
                  </div>
                  <div className="offers-cap">
                    <span>2</span>
                    <h3><Link to="/services">Mesurement</Link></h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="single-offers mb-50">
                  <div className="offers-img">
                    <img src="assets/assets/img/gallery/offers3.png" alt="" />
                  </div>
                  <div className="offers-cap">
                    <span>3</span>
                    <h3><Link to="/services">Why Rent?</Link></h3>
                    <p>Get the suit you’ve always dreamed of for your wedding day -premium
options available for rent. Experience the same quality and fit without
the commitment.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- Clients Offers End --> */}
        {/* <!--? Visit Our Tailor Start --> */}
        <section className="visit-tailor-area fix">
          <div className="tailor-offers"></div>
          <div className="tailor-details">
            <h2>About our<br />Wear It Once</h2>
            <p className="pera-top">Get In Touch We’d Love to Hear From You. Suspendisse varius enim in eros.</p>
            <p className="pera-bottom">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.</p>
            <Link to="/about" className="btn">More About Us</Link>
          </div>
        </section>
        {/* <!-- Visit Our Tailor End --> */}
      </main>
      <footer>
        <div className="footer-wrapper section-bg2 pl-100" style={{ backgroundImage: "url('assets/assets/img/gallery/footer-bg.png')" }}>
          {/* <!-- Footer Start--> */}
          <div className="footer-area footer-padding">
            <div className="container">
              <div className="row justify-content-end">
                <div className="col-xl-3 col-lg-4 col-md-4 col-sm-6">
                  <div className="single-footer-caption mb-50">
                    <div className="single-footer-caption mb-30">
                      <div className="footer-logo mb-35">
                         <Link to="/"><img src="assets/assets/img/logo/logo2_footer.png" alt="Footer Logo" /> </Link>
                      </div>
                      <div className="footer-tittle">
                        <div className="footer-pera">
                          <p>Get In Touch
We’d Love to
Hear From You</p>
                        </div>
                        <ul className="mb-40">
                          <li className="number"><a href="#">(80) 783 367-3904</a></li>
                          <li className="number2"><a href="#">(80) 783 367-3904</a></li>
                        </ul>
                      </div>
                      <div className="footer-social">
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="https://bit.ly/sai4ull"><i className="fab fa-facebook-f"></i></a>
                        <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6">
                  <div className="single-footer-caption mb-50">
                    <div className="footer-tittle">
                      <h4>Our solutions</h4>
                      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About</Link></li>
         <li><Link to="/collections">Collections</Link></li>
        <li><Link to="/Services">Services</Link></li>
        <li><Link to="/Contact">Contact</Link></li>

                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- footer-bottom area --> */}
          <div className="footer-bottom-area">
            <div className="container">
              <div className="footer-border">
                <div className="row align-items-center">
                  <div className="col-xl-12 ">
                    <div className="footer-copy-right text-right">
                        <p>
                            Copyright &copy;{new Date().getFullYear()} Terms & Condition | Privacy & Policy

©2024 WIO. All rights reserved <i className="fa fa-heart" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer">Colorlib</a>
                        </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- Footer End--> */}
          <div className="map-area">
            <img src="assets/assets/img/gallery/map.png" alt="Location Map" style={{ width: '80%', height: 'justify' }}  />
          </div>
        </div>
      </footer>
      {/* <!-- Scroll Up --> */}
      <div id="back-top" >
        <a title="Go to Top" href="#"> <i className="fas fa-level-up-alt"></i></a>
      </div>
    </div>
  );
}

export default HomeLayout;