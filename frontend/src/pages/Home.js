import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, ChevronRight, Star, Clock, Truck, Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast.error("Please enter your email");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(`${API}/newsletter`, { email: newsletterEmail });
      toast.success("Successfully subscribed to newsletter!");
      setNewsletterEmail("");
    } catch (error) {
      if (error.response?.status === 400) {
        toast.error("Email already subscribed");
      } else {
        toast.error("Failed to subscribe. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="home-page">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900" data-testid="logo">
                Craft <span className="text-orange-500">Burger</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection("hero")} className="text-gray-700 hover:text-orange-500 transition-colors font-medium" data-testid="nav-home">
                Home
              </button>
              <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-orange-500 transition-colors font-medium" data-testid="nav-services">
                Services
              </button>
              <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-orange-500 transition-colors font-medium" data-testid="nav-about">
                About
              </button>
              <button onClick={() => navigate("/menu")} className="text-gray-700 hover:text-orange-500 transition-colors font-medium" data-testid="nav-menu">
                Menu
              </button>
              <button onClick={() => navigate("/contact")} className="btn-primary" data-testid="nav-contact-btn">
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              data-testid="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200" data-testid="mobile-menu">
            <div className="px-4 py-6 space-y-4">
              <button onClick={() => scrollToSection("hero")} className="block w-full text-left text-gray-700 hover:text-orange-500 transition-colors font-medium py-2" data-testid="mobile-nav-home">
                Home
              </button>
              <button onClick={() => scrollToSection("services")} className="block w-full text-left text-gray-700 hover:text-orange-500 transition-colors font-medium py-2" data-testid="mobile-nav-services">
                Services
              </button>
              <button onClick={() => scrollToSection("about")} className="block w-full text-left text-gray-700 hover:text-orange-500 transition-colors font-medium py-2" data-testid="mobile-nav-about">
                About
              </button>
              <button onClick={() => navigate("/menu")} className="block w-full text-left text-gray-700 hover:text-orange-500 transition-colors font-medium py-2" data-testid="mobile-nav-menu">
                Menu
              </button>
              <button onClick={() => navigate("/contact")} className="btn-primary w-full" data-testid="mobile-nav-contact-btn">
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-20 min-h-screen flex items-center" data-testid="hero-section">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-amber-50"></div>
          <img
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Gourmet Burger"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <p className="text-orange-500 font-semibold mb-4 text-sm sm:text-base tracking-wide uppercase" data-testid="hero-welcome">Welcome to</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight" data-testid="hero-title">
                Craft Burger
              </h1>
              <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-lg" data-testid="hero-description">
                Experience the finest handcrafted burgers made with premium ingredients and served with love. Order online and get it delivered fresh to your door!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => navigate("/menu")} className="btn-primary" data-testid="hero-order-btn">
                  Order Now <ChevronRight className="inline ml-2" size={20} />
                </button>
                <button onClick={() => scrollToSection("about")} className="btn-secondary" data-testid="hero-learn-more-btn">
                  Learn More
                </button>
              </div>
            </div>

            <div className="slide-in-right hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1632898658005-af95f6fa589c?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Delicious Craft Burger"
                className="rounded-3xl shadow-2xl"
                data-testid="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section bg-white" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-3 text-sm tracking-wide uppercase" data-testid="services-subtitle">Our Services</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" data-testid="services-title">What We Offer</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto" data-testid="services-description">
              Quality food and exceptional service, delivered right to your doorstep
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-hover bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100" data-testid="service-card-quality">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
                <Star className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Best</h3>
              <p className="text-gray-600 mb-6">
                Premium quality ingredients handpicked daily. Every burger is crafted with passion and attention to detail, ensuring an unforgettable taste experience.
              </p>
              <button onClick={() => navigate("/menu")} className="text-orange-500 font-semibold flex items-center hover:gap-2 transition-all" data-testid="service-quality-btn">
                Explore Menu <ChevronRight size={20} />
              </button>
            </div>

            <div className="card-hover bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100" data-testid="service-card-delivery">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <Truck className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fast Delivery</h3>
              <p className="text-gray-600 mb-6">
                Order your favorite dishes and have them delivered straight to your door in no time. Hot, fresh, and ready to enjoy.
              </p>
              <button onClick={() => navigate("/menu")} className="text-blue-500 font-semibold flex items-center hover:gap-2 transition-all" data-testid="service-delivery-btn">
                Order Now <ChevronRight size={20} />
              </button>
            </div>

            <div className="card-hover bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100" data-testid="service-card-online">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Order Online</h3>
              <p className="text-gray-600 mb-6">
                Easy online ordering system. Browse our menu, customize your order, and pay online. It's fast, simple, and convenient!
              </p>
              <button onClick={() => navigate("/menu")} className="text-green-500 font-semibold flex items-center hover:gap-2 transition-all" data-testid="service-online-btn">
                Get Started <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section bg-gradient-to-br from-gray-50 to-orange-50" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="slide-in-left">
              <img
                src="https://images.unsplash.com/photo-1610440042657-612c34d95e9f?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="About Craft Burger"
                className="rounded-3xl shadow-2xl"
                data-testid="about-image"
              />
            </div>

            <div className="fade-in">
              <p className="text-orange-500 font-semibold mb-3 text-sm tracking-wide uppercase" data-testid="about-subtitle">Who we are?</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6" data-testid="about-title">About Us</h2>
              <p className="text-gray-600 mb-6 leading-relaxed" data-testid="about-description">
                Here at Craft Burger, we are constantly striving to improve our service and quality in order to give our customers the very best experience. As a result, we are finally proud to unveil and introduce our latest improvement, our new online ordering website!
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed" data-testid="about-description-2">
                You can now relax at home and order your favourite, freshly prepared meals from Craft Burger. You can even pay online! Craft Burger in Linthorpe Road will always be offering great food at affordable prices.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed" data-testid="about-description-3">
                Please feel free to browse our new website and place your order online. Remember to check our new online ordering site to get up to date prices and exclusive special offers, limited to our online customers only!
              </p>
              <button onClick={() => navigate("/contact")} className="btn-primary" data-testid="about-contact-btn">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section bg-gradient-to-r from-orange-500 to-amber-500" data-testid="newsletter-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" data-testid="newsletter-title">
            Get Exclusive Discounts!
          </h2>
          <p className="text-white/90 mb-8 text-base sm:text-lg" data-testid="newsletter-description">
            Subscribe to our newsletter and be the first to know about special offers and new menu items.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
              data-testid="newsletter-email-input"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="newsletter-submit-btn"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" data-testid="footer-logo">
                Craft <span className="text-orange-500">Burger</span>
              </h3>
              <p className="text-gray-400" data-testid="footer-description">
                Your go-to for authentic burgers in Linthorpe Road. Quality food at affordable prices.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg" data-testid="footer-customer-service-title">Customer Service</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => navigate("/menu")} className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-order-link">
                    Order Now
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("/contact")} className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-contact-link">
                    Contact Us
                  </button>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-reviews-link">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-allergy-link">
                    Allergy Information
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg" data-testid="footer-legal-title">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-terms-link">
                    Terms and Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-privacy-link">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-cookies-link">
                    Cookies Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg" data-testid="footer-contact-title">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <MapPin size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-400 text-sm" data-testid="footer-address">Linthorpe Road, Middlesbrough</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={18} className="text-orange-500 flex-shrink-0" />
                  <a href="tel:+441234567890" className="text-gray-400 hover:text-orange-500 transition-colors text-sm" data-testid="footer-phone">
                    +44 123 456 7890
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={18} className="text-orange-500 flex-shrink-0" />
                  <a href="mailto:info@craftburger.com" className="text-gray-400 hover:text-orange-500 transition-colors text-sm" data-testid="footer-email">
                    info@craftburger.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 text-sm" data-testid="footer-copyright">
              © 2025 Craft Burger. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;