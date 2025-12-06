import React from 'react';
import { Link } from 'react-router-dom';
import './Contact.css'; // This line imports the styles you just created

function Contact() {
  return (
    <div>
      {/* Header */}
      <header>
        <div className="header-area header_area">
          <div className="main-header">
            <div className="header-bottom header-sticky">
              <div className="logo">
                <Link to="/"><img src="assets/assets/img/logo/wio logo.png" alt="" width="180" /></Link>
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
      </header>

      <main>
        {/* Hero Section */}
        <div className="slider-area position-relative">
          <div className="slider-active">
            <div className="single-slider position-relative hero-overly slider-height2 d-flex align-items-center" style={{ backgroundImage: "url('assets/assets/img/hero/h1_hero.png')" }}>
              <div className="container">
                <div className="row">
                  <div className="col-xl-6 col-lg-6">
                    <div className="hero-caption hero-caption2">
                      <img src="assets/assets/img/hero/hero-icon.png" alt="" />
                      <h2>Contact</h2>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-img hero-img2">
                <img src="assets/assets/img/hero/h2_hero2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Form Section */}
        <section className="contact-section">
          <div className="container">
            <div className="d-none d-sm-block mb-5 pb-4">
             <div>
              <img src="assets/assets/img/gallery/map.png" alt="Location Map" style={{ width: '80%', height: 'Justify' }}  /> {/* <div style={{ height: '480px', backgroundColor: '#e5e3df', display: 'flex', alignItems: 'center', justifyContent: 'center' }}> */}
                <p>Interactive Map Goes Here</p>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <h2 className="contact-title">Get in Touch</h2>
              </div>
              <div className="col-lg-8">
                <form className="form-contact contact_form" action="#" method="post" id="contactForm">
                  <div className="row">
                    <div className="col-12"><div className="form-group"><textarea className="form-control w-100" name="message" id="message" cols="30" rows="9" placeholder=" Enter Message"></textarea></div></div>
                    <div className="col-sm-6"><div className="form-group"><input className="form-control valid" name="name" id="name" type="text" placeholder="Enter your name" /></div></div>
                    <div className="col-sm-6"><div className="form-group"><input className="form-control valid" name="email" id="email" type="email" placeholder="Email" /></div></div>
                    <div className="col-12"><div className="form-group"><input className="form-control" name="subject" id="subject" type="text" placeholder="Enter Subject" /></div></div>
                  </div>
                  <div className="form-group mt-3"><button type="submit" className="button button-contactForm boxed-btn">Send</button></div>
                </form>
              </div>
              <div className="col-lg-3 offset-lg-1">
                <div className="media contact-info"><span className="contact-info__icon"><i className="ti-home"></i></span><div className="media-body"><h3>Buttonwood, California.</h3><p>Rosemead, CA 91770</p></div></div>
                <div className="media contact-info"><span className="contact-info__icon"><i className="ti-tablet"></i></span><div className="media-body"><h3>+91 253 565 2365</h3><p>Mon to Fri 9am to 6pm</p></div></div>
                <div className="media contact-info"><span className="contact-info__icon"><i className="ti-email"></i></span><div className="media-body"><h3>support@WearItOut.com</h3><p>Send us your query anytime!</p></div></div>
              </div>
            </div>
          </div>
        </section>

        {/* --- START: WHATSAPP SECTION --- */}
        <section className="whatsapp-section">
            <div className="container">
                <h2 className="whatsapp-title">Or Reach Us Directly</h2>
                <p className="whatsapp-phone">Phone : +91 9746012407</p>
                
                {/* Replace the phone number below with your actual business number */}
                <a 
                    href="https://wa.me/919746012407" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="whatsapp-button"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="whatsapp-icon"
                    >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 4.315 1.919 6.066l-1.295 4.721 4.833-1.274z" />
                    </svg>
                    Chat with Us on WhatsApp
                </a>
            </div>
        </section>
        {/* --- END: WHATSAPP SECTION --- */}
      </main>

      {/* Footer */}
      <footer>
        <div className="footer-wrapper section-bg2 pl-100" style={{ backgroundImage: "url('assets/assets/img/gallery/footer-bg.png')" }}>
            <div className="footer-area footer-padding">
                <div className="container">
                    <div className="row justify-content-end">
                        <div className="col-xl-3 col-lg-4 col-md-4 col-sm-6">
                            <div className="single-footer-caption mb-50">
                                <div className="single-footer-caption mb-30">
                                    <div className="footer-logo mb-35">
                                        <Link to="/"><img src="assets/assets/img/logo/logo2_footer.png" alt="" /></Link>
                                    </div>
                                    <div className="footer-tittle">
                                        <div className="footer-pera">
                                            <p>Get In Touch We’d Love to Hear From You.</p>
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
            <div className="map-area">
              <img src="assets/assets/img/gallery/map.png" alt="Location Map" style={{ width: '80%', height: 'justify' }}  />
            </div>
        </div>
      </footer>
      <div id="back-top" >
        <a title="Go to Top" href="#"> <i className="fas fa-level-up-alt"></i></a>
      </div>
    </div>
  );
}

export default Contact;