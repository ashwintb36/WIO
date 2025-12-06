import React from 'react';
import { Link } from 'react-router-dom';
import './Collections.css'; // 1. Import the new CSS file

// The data for your collection items
const featuredItems = [
    {
        name: 'Suites & Tuxedoes',
        rate: 3000,
        imageUrl: '/assets/assets/img/gallery/suits&tuxedoes 3000.jpg',
    },
    {
        name: 'Blazers',
        rate: 1800,
        imageUrl: '/assets/assets/img/gallery/blazers 1800.jpg',
    },
    {
        name: 'Indo Western',
        rate: 3000,
        imageUrl: '/assets/assets/img/gallery/indo western 3000.jpg',
    },
    {
        name: 'Western',
        rate: 2500,
        imageUrl: '/assets/assets/img/gallery/do western 2500_5000.jpg',
    },
    {
        name: 'Jodhpuri',
        rate: 1900,
        imageUrl: '/assets/assets/img/gallery/jodhpuri 1900.jpg',
    },
    {
        name: 'Kurtha Set',
        rate: 1800,
        imageUrl: '/assets/assets/img/gallery/kurtha set 1800.jpg',
    },
    {
        name: 'Kids Suite',
        rate: 1800,
        imageUrl: '/assets/assets/img/gallery/kids suite 900.jpg',
    },
    {
        name: 'Accesories',
        rate: 900,
        imageUrl: '/assets/assets/img/gallery/Accesories 900.jpg',
    }
];

function Collections() {
    return (
        <div className="bg-[#111111] text-white min-h-screen font-serif">
            {/* Header */}
            <header>
                 <div className="header-area header_area">
                    <div className="main-header">
                        <div className="header-bottom header-sticky">
                            <div className="logo">
                                <Link to="/"><img src="/assets/assets/img/logo/wio logo.png" alt="WIO Logo" width="180" /></Link>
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
                      <h2>Collections</h2>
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
                {/* Title Section */}
                <div className="container mx-auto px-6 py-20">
                    <div className="max-w-2xl">
                        <h1 className="text-7xl lg:text-9xl font-bold tracking-widest mb-4">Discover our <br/> Collection</h1>
                        <p className="text-2xl text-gray-300">
                            Explore a range of meticulously designed suits, from classic cuts to modern styles, all tailored to your exact measurements for a flawless fit.
                        </p>
                    </div>
                </div>

                {/* --- START: HORIZONTAL SCROLLING SECTION --- */}
                <div className="pl-6 container mx-auto">
                    {/* 2. Replace inline styles with the new CSS class */}
                    <div className="collections-container">
                        {featuredItems.map((item, index) => (
                            <div key={index} className="collection-item">
                                <div className="overflow-hidden">
                                    <img 
                                        src={item.imageUrl} 
                                        alt={item.name} 
                                        className="collection-image"
                                    />
                                </div>
                                <div className="collection-text">
                                    <h3 className="collection-name">{item.name}</h3>
                                    <p className="collection-rate">Starting at: ₹{item.rate}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* --- END: HORIZONTAL SCROLLING SECTION --- */}
            </main>

            {/* Footer Section */}
            <footer>
                <div className="footer-wrapper section-bg2 pl-100" style={{ backgroundImage: "url('/assets/assets/img/gallery/footer-bg.png')" }}>
                    <div className="footer-area footer-padding">
                        <div className="container">
                            <div className="row justify-content-end">
                                <div className="col-xl-3 col-lg-4 col-md-4 col-sm-6">
                                    <div className="single-footer-caption mb-50">
                                        <div className="single-footer-caption mb-30">
                                            <div className="footer-logo mb-35">
                                                <Link to="/"><img src="/assets/assets/img/logo/logo2_footer.png" alt="Footer Logo" /></Link>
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

export default Collections;

