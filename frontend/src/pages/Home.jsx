import React, { useState } from 'react';
import { Phone, MapPin, Clock, Star, Menu as MenuIcon, X, Mail, Instagram, Facebook, ChevronRight } from 'lucide-react';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const menuItems = [
    {
      category: 'Beverages',
      items: [
        { name: 'Cappuccino', price: '₹120', description: 'Classic Italian coffee with steamed milk' },
        { name: 'Cold Coffee', price: '₹150', description: 'Chilled coffee blended with ice cream' },
        { name: 'Masala Chai', price: '₹60', description: 'Traditional Indian spiced tea' },
        { name: 'Fresh Juice', price: '₹100', description: 'Seasonal fruit juices' }
      ]
    },
    {
      category: 'Food',
      items: [
        { name: 'Club Sandwich', price: '₹180', description: 'Triple decker with chicken and vegetables' },
        { name: 'Pasta Alfredo', price: '₹220', description: 'Creamy white sauce pasta' },
        { name: 'Paneer Tikka', price: '₹200', description: 'Grilled cottage cheese with spices' },
        { name: 'Burger & Fries', price: '₹180', description: 'Juicy burger with crispy fries' }
      ]
    },
    {
      category: 'Desserts',
      items: [
        { name: 'Chocolate Brownie', price: '₹140', description: 'Warm brownie with ice cream' },
        { name: 'Tiramisu', price: '₹160', description: 'Classic Italian coffee dessert' },
        { name: 'Fruit Tart', price: '₹120', description: 'Fresh seasonal fruits on pastry' }
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Amazing ambiance and delicious food! The coffee is absolutely perfect. Been coming here for years.',
      date: '2 weeks ago'
    },
    {
      name: 'Rajesh Kumar',
      rating: 4,
      text: 'Great place to hang out with friends. The service is quick and staff is very friendly.',
      date: '1 month ago'
    },
    {
      name: 'Anita Desai',
      rating: 5,
      text: 'Best cafe in Jayanagar! Love their sandwiches and the cozy atmosphere. Highly recommend!',
      date: '3 weeks ago'
    },
    {
      name: 'Vikram Patel',
      rating: 4,
      text: 'Excellent food quality and reasonable prices. The pasta is a must-try!',
      date: '1 week ago'
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
    'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80',
    'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80',
    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80',
    'https://images.unsplash.com/photo-1559305616-3fc240abe6e3?w=800&q=80'
  ];

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header-nav">
        <div className="container header-content">
          <h1 className="logo-text">Kapoor's Cafe</h1>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>

          <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <button onClick={() => scrollToSection('hero')} className="nav-link">Home</button>
            <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
            <button onClick={() => scrollToSection('menu')} className="nav-link">Menu</button>
            <button onClick={() => scrollToSection('gallery')} className="nav-link">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
            <a href="tel:+919364151457" className="btn-primary">Call Now</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div className="hero-announcement">
            <Star size={14} fill="currentColor" />
            <span>4.2 Rating · 10000+ Reviews</span>
          </div>
          
          <h1 className="heading-hero">
            Welcome to Kapoor's Cafe
          </h1>
          
          <p className="hero-subtitle body-large">
            Experience the finest coffee and food in the heart of Jayanagar, Bengaluru. 
            Where every cup tells a story and every meal is a celebration.
          </p>
          
          <div className="hero-cta">
            <a href="tel:+919364151457" className="btn-primary">
              <Phone size={18} />
              Call to Reserve
            </a>
            <button onClick={() => scrollToSection('menu')} className="btn-secondary">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Our Story</h2>
            <p className="body-large text-muted">Brewing excellence since years</p>
          </div>
          
          <div className="about-grid">
            <div className="about-card">
              <div className="about-image">
                <img 
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80" 
                  alt="Cafe interior"
                  loading="lazy"
                />
              </div>
            </div>
            
            <div className="about-content">
              <p className="body-large">
                Kapoor's Cafe has been a beloved gathering place in Jayanagar for food lovers 
                and coffee enthusiasts. We pride ourselves on serving the finest quality beverages 
                and dishes in a warm, welcoming atmosphere.
              </p>
              <p className="body-large">
                Our commitment to excellence is reflected in every cup of coffee we brew and every 
                dish we prepare. Using premium ingredients and time-tested recipes, we create 
                experiences that keep our customers coming back.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <h3 className="heading-2">4.2★</h3>
                  <p className="body-small">Google Rating</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-2">10000+</h3>
                  <p className="body-small">Happy Customers</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-2">Daily</h3>
                  <p className="body-small">Open 7 Days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Our Menu</h2>
            <p className="body-large text-muted">Delicious offerings crafted with care</p>
          </div>
          
          <div className="menu-grid">
            {menuItems.map((category, idx) => (
              <div key={idx} className="menu-category">
                <h3 className="heading-2 category-title">{category.category}</h3>
                <div className="menu-items">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="menu-item">
                      <div className="menu-item-header">
                        <h4 className="heading-3">{item.name}</h4>
                        <span className="menu-price mono-text">{item.price}</span>
                      </div>
                      <p className="body-small text-secondary">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Gallery</h2>
            <p className="body-large text-muted">A glimpse into our cafe</p>
          </div>
          
          <div className="gallery-grid">
            {galleryImages.map((image, idx) => (
              <div key={idx} className="gallery-item">
                <img 
                  src={image} 
                  alt={`Cafe gallery ${idx + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">What Our Customers Say</h2>
            <p className="body-large text-muted">Real reviews from real people</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="star-icon" />
                  ))}
                </div>
                <p className="body-medium testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <p className="body-small font-weight-500">{testimonial.name}</p>
                  <p className="caption text-muted">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Visit Us</h2>
            <p className="body-large text-muted">We'd love to see you</p>
          </div>
          
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <h3 className="heading-3">Call Us</h3>
              <a href="tel:+919364151457" className="contact-link body-medium">+91 93641 51457</a>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={24} />
              </div>
              <h3 className="heading-3">Location</h3>
              <p className="body-medium">Jayanagar, Bengaluru</p>
              <p className="body-medium">Karnataka, India</p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Kapoor's+Cafe+Jayanagar+Bengaluru" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-link body-small"
              >
                Get Directions <ChevronRight size={16} />
              </a>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <Clock size={24} />
              </div>
              <h3 className="heading-3">Hours</h3>
              <p className="body-medium">Open Daily</p>
              <p className="body-small text-muted">8:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="heading-3">Kapoor's Cafe</h3>
              <p className="body-small text-muted">
                Serving the finest coffee and food in Jayanagar, Bengaluru.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="social-icon" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
            
            <div className="footer-col">
              <h4 className="heading-3">Quick Links</h4>
              <button onClick={() => scrollToSection('about')} className="footer-link">About Us</button>
              <button onClick={() => scrollToSection('menu')} className="footer-link">Menu</button>
              <button onClick={() => scrollToSection('gallery')} className="footer-link">Gallery</button>
              <button onClick={() => scrollToSection('contact')} className="footer-link">Contact</button>
            </div>
            
            <div className="footer-col">
              <h4 className="heading-3">Contact Info</h4>
              <a href="tel:+919364151457" className="footer-link">
                <Phone size={16} />
                +91 93641 51457
              </a>
              <p className="footer-link">
                <MapPin size={16} />
                Jayanagar, Bengaluru
              </p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p className="body-small text-muted">
              © 2025 Kapoor's Cafe. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;