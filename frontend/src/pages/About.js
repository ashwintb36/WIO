import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div>
      {/* IMPORTANT: For the design to work, you must:
        1. Have your 'assets' folder in the 'public' directory.
        2. Link all the necessary CSS files from the original HTML template in your `public/index.html`.
      */}

      <header>
        {/* <!-- Header Start --> */}
        <div className="header-area header_area">
          <div className="main-header">
            <div className="header-bottom header-sticky">
              {/* <!-- Logo --> */}
              <div className="logo">
                <Link to="/"><img src="assets/assets/img/logo/wio logo.png" alt="WIO Logo" width="180" /></Link>
              </div>
              <div className="header-left d-flex f-right align-items-center">
                {/* <!-- Main-menu --> */}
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
                {/* <!-- left Btn --> */}
                <div className="header-right-btn f-right d-none d-lg-block ml-30">
                  <Link to="/login" className="header-btn">Login</Link>
                </div>
              </div>
              {/* <!-- Mobile Menu --> */}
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
            {/* <!-- Single Slider --> */}
            <div className="single-slider position-relative hero-overly slider-height2 d-flex align-items-center" style={{ backgroundImage: "url('/assets/img/hero/h1_hero.png')" }}>
              <div className="container">
                <div className="row">
                  <div className="col-xl-6 col-lg-6">
                    <div className="hero-caption hero-caption2">
                      <img src="assets/assets/img/hero/hero-icon.png" alt="Hero Icon" />
                      <h2>About us</h2>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Left img --> */}
              <div className="hero-img hero-img2">
                <img src="assets/assets/img/hero/h2_hero2.png" alt="Hero Model" />
              </div>
            </div>
          </div>
        </div>
        {/* <!-- slider Area End--> */}
        {/* <!--? Visit Our Tailor Start --> */}
        <section className="visit-tailor-area fix mt-margin">
          {/* <!--Right Contents --> */}
          <div className="tailor-offers"></div>
          {/* <!-- left Contents --> */}
          <div className="tailor-details">
            <h2>About our<br />tailor house</h2>
            <p className="pera-top">Get In Touch We’d Love to Hear From You. Suspendisse varius enim in eros.</p>
            <p className="pera-bottom">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique. Duis
              cursus, mi quis viverra ornare.</p>
            <Link to="/about" className="btn">More About Us</Link>
          </div>
        </section>
        {/* <!-- Visit Our Tailor End --> */}
        {/* <!--? Services Area Start --> */}
        <section className="categories-area section-padding40">
          <div className="container">
            {/* <!-- section Tittle --> */}
            <div className="row justify-content-center">
              <div className="col-xl-6 col-lg-6 col-md-7 col-sm-9">
                <div className="section-tittle text-center mb-60">
                  <h2>Why use our service?</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.</p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-50">
                  <div className="cat-icon">
                    <img src="assets/assets/img/icon/services1.svg" alt="Service Icon 1" />
                  </div>
                  <div className="cat-cap">
                    <h5>Tailor Sewing</h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-50">
                  <div className="cat-icon">
                    <img src="assets/assets/img/icon/services2.svg" alt="Service Icon 2" />
                  </div>
                  <div className="cat-cap">
                    <h5>Tailor Sewing</h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-50">
                  <div className="cat-icon">
                    <img src="assets/assets/img/icon/services3.svg" alt="Service Icon 3" />
                  </div>
                  <div className="cat-cap">
                    <h5>Tailor Sewing</h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-50">
                  <div className="cat-icon">
                    <img src="assets/assets/img/icon/services4.svg" alt="Service Icon 4" />
                  </div>
                  <div className="cat-cap">
                    <h5>Tailor Sewing</h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <!--? Services Area End --> */}
        {/* <!--? Testimonial Area Start --> */}
        <section className="testimonial-area testimonial-padding fix">
          <div className="container">
            <div className="row align-items-center justify-content-center">
              <div className=" col-lg-9">
                <div className="about-caption pb-bottom">
                  {/* <!-- Testimonial Start --> */}
                  <div className="h1-testimonial-active dot-style">
                    {/* <!-- Single Testimonial --> */}
                    <div className="single-testimonial position-relative">
                      <div className="testimonial-caption">
                        <img src="assets/assets/img/icon/quotes-sign.png" alt="Quote Sign" className="quotes-sign" />
                        <p>Brook presents your services with flexible, convenient and cdpose layouts. You can select your favorite layouts & elements for cular ts with unlimited ustomization possibilities. Pixel-perfect replica;ition of thei designers ijtls intended csents your se.</p>
                      </div>
                      {/* <!-- founder --> */}
                      <div className="testimonial-founder d-flex align-items-center">
                        <div className="founder-img">
                          <img src="assets/assets/img/icon/testimonial.png" alt="Testimonial Founder" />
                        </div>
                        <div className="founder-text">
                          <span>Robart Brown</span>
                          <p>Creative designer at Colorlib</p>
                        </div>
                      </div>
                    </div>
                    {/* <!-- Single Testimonial --> */}
                    <div className="single-testimonial position-relative">
                      <div className="testimonial-caption">
                        <img src="assets/assets/img/icon/quotes-sign.png" alt="Quote Sign" className="quotes-sign" />
                        <p>Brook presents your services with flexible, convenient and cdpose layouts. You can select your favorite layouts & elements for cular ts with unlimited ustomization possibilities. Pixel-perfect replica;ition of thei designers ijtls intended csents your se.</p>
                      </div>
                      {/* <!-- founder --> */}
                      <div className="testimonial-founder d-flex align-items-center">
                        <div className="founder-img">
                          <img src="assets/assets/img/icon/testimonial.png" alt="Testimonial Founder" />
                        </div>
                        <div className="founder-text">
                          <span>Robart Brown</span>
                          <p>Creative designer at Colorlib</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* <!-- Testimonial End --> */}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <!--? Testimonial Area End --> */}
        {/* <!--? instagram-social start --> */}
        <section className="instagram-area fix pb-bottom">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-6 col-lg-6 col-md-8 col-sm-10">
                <div className="section-tittle text-center mb-80">
                  <h2>Follow us on Instagram</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.</p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="single-instagram mb-30">
                  <img src="assets/assets/img/gallery/instra1.png" alt="Instagram Post 1" />
                  <a href="#"><i className="ti-instagram"></i></a>
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="single-instagram">
                  <img src="assets/assets/img/gallery/instra1.png" alt="Instagram Post 2" />
                  <a href="#"><i className="ti-instagram"></i></a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- instagram-social End --> */}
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
                      {/* <!-- logo --> */}
                      <div className="footer-logo mb-35">
                        <Link to="/"><img src="assets/assets/img/logo/logo2_footer.png" alt="Footer Logo" /></Link>
                      </div>
                      <div className="footer-tittle">
                        <div className="footer-pera">
                          <p>Get In Touch We’d Love to Hear From You.</p>
                        </div>
                        <ul className="mb-40">
                          <li className="number"><a href="tel:807833673904">(80) 783 367-3904</a></li>
                          <li className="number2"><a href="tel:807833673904">(80) 783 367-3904</a></li>
                        </ul>
                      </div>
                      {/* <!-- social --> */}
                      <div className="footer-social">
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="https://bit.ly/sai4ull" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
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
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/collections">Collections</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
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
                        Copyright &copy;{new Date().getFullYear()} All rights reserved | This template is made with <i className="fa fa-heart" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer">Colorlib</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- Footer End--> */}
          {/* <!-- Map --> */}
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

export default About;