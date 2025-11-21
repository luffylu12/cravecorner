import React from "react";
import "../styles/home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* Navigation Bar */}
      <nav className="navbar" data-testid="navbar">
        <div className="nav-container">
          <div className="nav-logo" data-testid="nav-logo">
            <img src="https://craftburgerboro.com/assets/logo.png" alt="Craft Burger" onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<span class="logo-text">CRAFT BURGER</span>';
            }} />
          </div>
          <div className="nav-links" data-testid="nav-links">
            <a href="#order" data-testid="nav-order">Order Now</a>
            <a href="#about" data-testid="nav-about">ABOUT</a>
            <a href="#reorder" data-testid="nav-reorder">Reorder</a>
            <a href="#reviews" data-testid="nav-reviews">Reviews</a>
            <a href="#more" data-testid="nav-more">More</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Split Screen */}
      <section className="hero-split" data-testid="hero-section">
        {/* Left Side - White with Illustration */}
        <div className="hero-left" data-testid="hero-left">
          <h1 className="hero-tagline" data-testid="hero-tagline">BURGERS FRIES SHAKES</h1>
          <div className="hero-illustration" data-testid="hero-illustration">
            <div className="brand-text-graphic">
              <span className="craft-text">CRAFT</span>
              <span className="burger-text">BURGER</span>
            </div>
            {/* Using a cow emoji as placeholder - in production would use actual illustration */}
            <div className="cow-illustration">
              <span role="img" aria-label="cow">🐮</span>
            </div>
          </div>
        </div>

        {/* Right Side - Yellow with CTA */}
        <div className="hero-right" data-testid="hero-right">
          <h2 className="hero-headline" data-testid="hero-headline">
            Crafted To Pure<br/>Perfection
          </h2>
          <a href="#order" className="btn-order-hero" data-testid="btn-order-hero">ORDER NOW</a>
        </div>
      </section>

      {/* Welcome Section with Cards */}
      <section 
        className="welcome-section" 
        style={{
          backgroundImage: 'url(https://s3.eu-west-2.amazonaws.com/prod-cloudfiles-private.com/private/13de6bf9f48e60e2d6ca00341c05d31b/extra_info/1644435627phpw87wI9.jpg)'
        }}
        data-testid="welcome-section"
      >
        <div className="dark-overlay"></div>
        <div className="container">
          <div className="welcome-header" data-testid="welcome-header">
            <h6 className="welcome-subtitle" data-testid="welcome-subtitle">Welcome to</h6>
            <h3 className="welcome-title" data-testid="welcome-title">Craft Burger</h3>
          </div>
          
          <div className="icon-boxes-row">
            {/* Card 1 - Our Best */}
            <div className="icon-box" data-testid="card-our-best">
              <div 
                className="icon-box-background"
                style={{
                  backgroundImage: 'url(https://assets.foodhub.com/static/9807ed1b28c6304eb8adec54bc41798e/img/1605685390php02v7S7.jpg)'
                }}
              >
                <div className="dark-overlay"></div>
              </div>
              
              <div className="icon-box-overlay bg-pink" data-testid="overlay-pink">
                <div className="icon-box-overlay-content">
                  <i className="dripicons-cutlery"></i>
                  <h4>Our Best<span className="color-dot">.</span></h4>
                </div>
              </div>
              
              <div className="icon-box-content" data-testid="content-our-best">
                <h4>Our Best</h4>
                <p>Order food online from Craft Burger! It's so easy to use, fast and convenient. Try our new, online website which contains our entire takeaway menu.</p>
                <a href="/order-now" className="btn btn-outline-light" data-testid="btn-order-1">Order Now</a>
              </div>
            </div>

            {/* Card 2 - Our Services */}
            <div className="icon-box" data-testid="card-our-services">
              <div 
                className="icon-box-background"
                style={{
                  backgroundImage: 'url(https://assets.foodhub.com/static/9807ed1b28c6304eb8adec54bc41798e/img/1605685390php02v7S7.jpg)'
                }}
              >
                <div className="dark-overlay"></div>
              </div>
              
              <div className="icon-box-overlay bg-yellow" data-testid="overlay-yellow">
                <div className="icon-box-overlay-content">
                  <i className="dripicons-store"></i>
                  <h4>Our Services<span className="color-dot">.</span></h4>
                </div>
              </div>
              
              <div className="icon-box-content" data-testid="content-our-services">
                <h4>Our Services</h4>
                <p>You can now order online, all your favourite dishes and many more delicious options, and have them delivered straight to your door in no time at all.</p>
                <a href="/order-now" className="btn btn-outline-light" data-testid="btn-order-2">Order Now</a>
              </div>
            </div>

            {/* Card 3 - Order Online */}
            <div className="icon-box" data-testid="card-order-online">
              <div 
                className="icon-box-background"
                style={{
                  backgroundImage: 'url(https://assets.foodhub.com/static/9807ed1b28c6304eb8adec54bc41798e/img/1605685390php02v7S7.jpg)'
                }}
              >
                <div className="dark-overlay"></div>
              </div>
              
              <div className="icon-box-overlay bg-blue" data-testid="overlay-blue">
                <div className="icon-box-overlay-content">
                  <i className="dripicons-device-tablet"></i>
                  <h4>Order Online<span className="color-dot">.</span></h4>
                </div>
              </div>
              
              <div className="icon-box-content" data-testid="content-order-online">
                <h4>Order Online</h4>
                <p>Thank you for visiting Craft Burger in Linthorpe Road. We hope you enjoy our online ordering website and your food.</p>
                <a href="/order-now" className="btn btn-outline-light" data-testid="btn-order-3">Order Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Title Section */}
      <section className="about-title-section" data-testid="about-title-section">
        <div className="container">
          <div className="section-header" data-testid="about-header">
            <h6 className="section-subtitle" data-testid="about-subtitle">Who we are?</h6>
            <h3 className="section-title" data-testid="about-title">About Us</h3>
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section 
        className="about-section"
        style={{
          backgroundImage: 'url(https://s3.eu-west-2.amazonaws.com/prod-cloudfiles-private.com/private/13de6bf9f48e60e2d6ca00341c05d31b/extra_info/1644435627phpw87wI9.jpg)'
        }}
        data-testid="about-section"
      >
        <div className="dark-overlay"></div>
        <div className="container">
          <div className="about-content" data-testid="about-content">
            <p>Here at Craft Burger, we are constantly striving to improve our service and quality in order to give our customers the very best experience. As a result, we are finally proud to unveil and introduce our latest improvement, our new online ordering website! You can now relax at home and order your favourite, freshly prepared meals from Craft Burger. You can even pay online!</p>
            <p>Craft Burger in Linthorpe Road will always be offering great food at affordable prices. Please feel free to browse our new website and place your order online. Remember to check our new online ordering site to get up to date prices and exclusive special offers, limited to our online customers only!</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-testid="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column" data-testid="footer-customer-service">
              <h4>Customer Service</h4>
              <ul>
                <li><a href="/order-now" data-testid="footer-order-now">Order Now</a></li>
                <li><a href="/review" data-testid="footer-reviews">Reviews</a></li>
                <li><a href="/info" data-testid="footer-contact">Contact Us</a></li>
                <li><a href="/allergy" data-testid="footer-allergy">Allergy Information</a></li>
                <li><span data-testid="footer-unsubscribe">Unsubscribe</span></li>
              </ul>
            </div>

            <div className="footer-column" data-testid="footer-business">
              <h4>For Business</h4>
              <ul>
                <li><a href="https://foodhubforbusiness.com/" data-testid="footer-business-link">Foodhub For Business</a></li>
              </ul>
              <h4 style={{marginTop: '30px'}}>Legal</h4>
              <ul>
                <li><a href="/terms-and-condition" data-testid="footer-terms">Terms and Conditions</a></li>
                <li><a href="/terms-and-use" data-testid="footer-terms-use">Terms of use</a></li>
                <li><a href="/privacy" data-testid="footer-privacy">Privacy Policy</a></li>
                <li><a href="/cookies" data-testid="footer-cookies">Cookies Policy</a></li>
              </ul>
            </div>

            <div className="footer-column footer-app" data-testid="footer-app">
              <h3>Download our App to<br/>Get Exclusive Discounts!</h3>
              <div className="app-buttons">
                <a href="https://apps.apple.com/us/app/craft-burger/id6448924891" data-testid="app-store-link">
                  <img src="https://nativesites.touch2success.com/compressed_images/Appstore.svg" alt="App Store" />
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.fh851544" data-testid="play-store-link">
                  <img src="https://nativesites.touch2success.com/compressed_images/Playstore.svg" alt="Play Store" />
                </a>
              </div>
            </div>

            <div className="footer-column footer-hygiene" data-testid="footer-hygiene">
              <div className="hygiene-box">
                <h2>Food Hygiene Rating</h2>
                <p>For food hygiene rating please visit</p>
                <a href="https://ratings.food.gov.uk" data-testid="hygiene-link">https://ratings.food.gov.uk</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom" data-testid="footer-bottom">
          <div className="container">
            <a href="https://foodhub.co.uk/linthorpe-road/craft-burger/ordernow" data-testid="footer-logo-link">
              <img 
                src="https://craftburgerboro.com/assets/powered_by-ca872fd7d3d2dde964c4..png" 
                alt="Powered by Foodhub" 
                className="footer-logo"
                data-testid="footer-logo"
              />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;