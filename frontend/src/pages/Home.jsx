import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Star, Menu as MenuIcon, X, Mail, Instagram, Facebook, ChevronRight, Coffee, Award, Users, Heart } from 'lucide-react';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const menuCategories = [
    {
      category: 'Breakfast Specials',
      description: 'Start your day right',
      items: [
        { name: 'Masala Omelette', price: '₹80', description: 'Fluffy eggs with onions, tomatoes & green chillies', popular: true },
        { name: 'Poha', price: '₹60', description: 'Traditional flattened rice with peanuts & curry leaves' },
        { name: 'Idli Vada Combo', price: '₹90', description: 'Soft idlis & crispy vadas with sambar & chutneys' },
        { name: 'Toast Butter Jam', price: '₹50', description: 'Crispy toast with butter and mixed fruit jam' }
      ]
    },
    {
      category: 'Hot Beverages',
      description: 'Freshly brewed perfection',
      items: [
        { name: 'Filter Coffee', price: '₹40', description: 'South Indian style filter coffee - our signature', popular: true },
        { name: 'Cappuccino', price: '₹120', description: 'Classic Italian coffee with steamed milk foam' },
        { name: 'Masala Chai', price: '₹50', description: 'Traditional spiced tea with cardamom & ginger', popular: true },
        { name: 'Hot Chocolate', price: '₹110', description: 'Rich chocolate drink topped with whipped cream' }
      ]
    },
    {
      category: 'Cold Beverages',
      description: 'Refreshing & delicious',
      items: [
        { name: 'Cold Coffee', price: '₹130', description: 'Chilled coffee blended with vanilla ice cream', popular: true },
        { name: 'Mango Lassi', price: '₹90', description: 'Sweet yogurt drink with fresh mango pulp' },
        { name: 'Fresh Lime Soda', price: '₹60', description: 'Freshly squeezed lime with soda - sweet or salt' },
        { name: 'Fruit Smoothie', price: '₹120', description: 'Seasonal fruits blended with yogurt' }
      ]
    },
    {
      category: 'Main Course',
      description: 'Hearty & satisfying',
      items: [
        { name: 'Club Sandwich', price: '₹160', description: 'Triple decker with chicken, egg, vegetables & fries' },
        { name: 'Paneer Tikka Sandwich', price: '₹140', description: 'Grilled paneer with mint chutney on wheat bread' },
        { name: 'Pasta Alfredo', price: '₹200', description: 'Creamy white sauce pasta with herbs', popular: true },
        { name: 'Veg Burger Meal', price: '₹150', description: 'Aloo patty burger with crispy fries & coleslaw' },
        { name: 'Chicken Burger Meal', price: '₹180', description: 'Juicy chicken patty with fries & coleslaw' },
        { name: 'Grilled Sandwich', price: '₹100', description: 'Cheese & vegetable grilled sandwich' }
      ]
    },
    {
      category: 'South Indian Delights',
      description: 'Authentic flavors',
      items: [
        { name: 'Masala Dosa', price: '₹80', description: 'Crispy dosa with spiced potato filling', popular: true },
        { name: 'Rava Masala Dosa', price: '₹90', description: 'Semolina dosa with potato masala' },
        { name: 'Set Dosa', price: '₹70', description: 'Soft spongy dosas with sambar & chutney' },
        { name: 'Uttapam', price: '₹85', description: 'Thick rice pancake with onions & tomatoes' }
      ]
    },
    {
      category: 'Snacks & Starters',
      description: 'Perfect for tea-time',
      items: [
        { name: 'Samosa (2 pcs)', price: '₹40', description: 'Crispy pastry filled with spiced potatoes' },
        { name: 'Vada Pav', price: '₹35', description: 'Mumbai style potato fritter in bun' },
        { name: 'Paneer Tikka', price: '₹180', description: 'Grilled cottage cheese with spices & peppers' },
        { name: 'French Fries', price: '₹80', description: 'Crispy golden fries with ketchup' }
      ]
    },
    {
      category: 'Desserts & Sweets',
      description: 'Sweet endings',
      items: [
        { name: 'Chocolate Brownie', price: '₹120', description: 'Warm chocolate brownie with vanilla ice cream', popular: true },
        { name: 'Tiramisu', price: '₹140', description: 'Classic Italian coffee-flavored dessert' },
        { name: 'Gulab Jamun (2 pcs)', price: '₹50', description: 'Traditional milk solid dumplings in sugar syrup' },
        { name: 'Ice Cream Sundae', price: '₹100', description: 'Vanilla ice cream with chocolate sauce & nuts' }
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Coffee size={32} />,
      title: 'Quality Ingredients',
      description: 'We use only the finest, freshest ingredients sourced daily from trusted local suppliers.'
    },
    {
      icon: <Award size={32} />,
      title: '4.2★ Rated',
      description: 'Over 10,000 happy customers have rated us 4.2 stars on Google Reviews.'
    },
    {
      icon: <Users size={32} />,
      title: 'Friendly Service',
      description: 'Our trained staff ensures you feel welcomed and well-taken care of every visit.'
    },
    {
      icon: <Heart size={32} />,
      title: 'Cozy Ambiance',
      description: 'Perfect spot for meetings, dates, or quiet work sessions with complimentary WiFi.'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Been coming here for 3 years! The filter coffee is authentic and reminds me of home. The staff knows my order by heart. Best cafe in Jayanagar hands down!',
      date: '2 weeks ago',
      verified: true
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Great place for breakfast meetings. The masala dosa and filter coffee combo is unbeatable. Service is quick and the ambiance is perfect for work discussions.',
      date: '1 month ago',
      verified: true
    },
    {
      name: 'Anita Desai',
      rating: 5,
      text: 'My favorite weekend hangout spot! The cold coffee and brownies are to die for. Love the cozy atmosphere and friendly staff. Highly recommend!',
      date: '3 weeks ago',
      verified: true
    },
    {
      name: 'Vikram Patel',
      rating: 4,
      text: 'Excellent food quality and very reasonable prices. The pasta is restaurant-quality. Only suggestion would be to expand seating during peak hours.',
      date: '1 week ago',
      verified: true
    },
    {
      name: 'Meera Iyer',
      rating: 5,
      text: 'Best place for authentic South Indian breakfast in the area. The idli vada combo with their special sambar is absolutely delicious!',
      date: '5 days ago',
      verified: true
    },
    {
      name: 'Arjun Reddy',
      rating: 5,
      text: 'Perfect spot for students and freelancers. Good WiFi, comfortable seating, and affordable menu. The chai and samosas are my study session essentials!',
      date: '2 weeks ago',
      verified: true
    }
  ];

  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80', alt: 'Cozy cafe interior' },
    { url: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80', alt: 'Cafe ambiance' },
    { url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80', alt: 'Food preparation' },
    { url: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80', alt: 'Coffee and pastries' },
    { url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80', alt: 'Fresh coffee' },
    { url: 'https://images.unsplash.com/photo-1559305616-3fc240abe6e3?w=800&q=80', alt: 'Cafe seating' },
    { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80', alt: 'Coffee brewing' },
    { url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80', alt: 'Cafe experience' }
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
            <span>4.2 Rating · 10000+ Reviews · Trusted Since Years</span>
          </div>
          
          <h1 className="heading-hero">
            Your Neighborhood Cafe<br />in the Heart of Jayanagar
          </h1>
          
          <p className="hero-subtitle body-large">
            From authentic South Indian filter coffee to global cuisines, we serve happiness in every cup and dish. 
            A perfect blend of taste, comfort, and community where every visit feels like coming home.
          </p>
          
          <div className="hero-cta">
            <a href="tel:+919364151457" className="btn-primary">
              <Phone size={18} />
              Call to Reserve: +91 93641 51457
            </a>
            <button onClick={() => scrollToSection('menu')} className="btn-secondary">
              Explore Menu
            </button>
          </div>
          
          <div className="hero-info">
            <div className="info-badge">
              <Clock size={18} />
              <span>Open Daily: 8:00 AM - 11:00 PM</span>
            </div>
            <div className="info-badge">
              <MapPin size={18} />
              <span>Jayanagar, Bengaluru</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`about-section fade-in ${isVisible.about ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Welcome to Kapoor's Cafe</h2>
            <p className="body-large text-muted">Where tradition meets taste</p>
          </div>
          
          <div className="about-grid">
            <div className="about-card">
              <div className="about-image">
                <img 
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80" 
                  alt="Kapoor's Cafe interior"
                  loading="lazy"
                />
              </div>
            </div>
            
            <div className="about-content">
              <p className="body-large">
                Nestled in the vibrant streets of Jayanagar, <strong>Kapoor's Cafe</strong> has been serving 
                Bengaluru's food lovers for years. What started as a small coffee shop has grown into a beloved 
                community gathering spot, known for authentic flavors and warm hospitality.
              </p>
              <p className="body-large">
                We take pride in maintaining the perfect balance between traditional South Indian favorites 
                and contemporary global cuisine. Our chef team crafts every dish with care, using premium 
                ingredients sourced fresh daily from local suppliers.
              </p>
              <p className="body-large">
                Whether you're here for a quick breakfast, a business lunch, an evening coffee with friends, 
                or a cozy dinner date, we promise an experience that keeps you coming back for more.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <h3 className="heading-2">4.2★</h3>
                  <p className="body-small">Google Rating</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-2">10,000+</h3>
                  <p className="body-small">Happy Customers</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-2">15+</h3>
                  <p className="body-small">Hours Daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose" className={`why-section fade-in ${isVisible['why-choose'] ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Why Choose Kapoor's Cafe</h2>
            <p className="body-large text-muted">What makes us special</p>
          </div>
          
          <div className="why-grid">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3 className="heading-3">{item.title}</h3>
                <p className="body-medium text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className={`menu-section fade-in ${isVisible.menu ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Our Menu</h2>
            <p className="body-large text-muted">Delicious offerings crafted with love and care</p>
          </div>
          
          <div className="menu-container">
            {menuCategories.map((category, idx) => (
              <div key={idx} className="menu-category">
                <div className="category-header">
                  <h3 className="heading-2 category-title">{category.category}</h3>
                  <p className="body-small text-muted">{category.description}</p>
                </div>
                <div className="menu-items">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className={`menu-item ${item.popular ? 'popular' : ''}`}>
                      {item.popular && <span className="popular-badge">Popular</span>}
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

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="heading-1">Ready to Experience Kapoor's Cafe?</h2>
            <p className="body-large">Visit us today or call ahead to reserve your table</p>
            <div className="cta-buttons">
              <a href="tel:+919364151457" className="btn-primary">
                <Phone size={18} />
                Call Now: +91 93641 51457
              </a>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Kapoor's+Cafe+Jayanagar+Bengaluru" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MapPin size={18} />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className={`gallery-section fade-in ${isVisible.gallery ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Gallery</h2>
            <p className="body-large text-muted">A glimpse into our cafe experience</p>
          </div>
          
          <div className="gallery-grid">
            {galleryImages.map((image, idx) => (
              <div key={idx} className="gallery-item">
                <img 
                  src={image.url} 
                  alt={image.alt}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className={`testimonials-section fade-in ${isVisible.testimonials ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">What Our Customers Say</h2>
            <p className="body-large text-muted">Real reviews from real people</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className="star-icon" />
                    ))}
                  </div>
                  {testimonial.verified && <span className="verified-badge">Verified</span>}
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
      <section id="contact" className={`contact-section fade-in ${isVisible.contact ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Visit Us Today</h2>
            <p className="body-large text-muted">We'd love to serve you</p>
          </div>
          
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <h3 className="heading-3">Call Us</h3>
              <a href="tel:+919364151457" className="contact-link body-medium">+91 93641 51457</a>
              <p className="body-small text-muted">Available during business hours</p>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={24} />
              </div>
              <h3 className="heading-3">Location</h3>
              <p className="body-medium">Jayanagar</p>
              <p className="body-medium">Bengaluru, Karnataka</p>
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
              <p className="body-medium">Open Every Day</p>
              <p className="body-small text-muted">Monday - Sunday</p>
              <p className="body-medium font-weight-500">8:00 AM - 11:00 PM</p>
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
                Serving the finest coffee and authentic food in Jayanagar, Bengaluru. 
                Your neighborhood cafe where quality meets comfort.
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
              <button onClick={() => scrollToSection('menu')} className="footer-link">Our Menu</button>
              <button onClick={() => scrollToSection('gallery')} className="footer-link">Gallery</button>
              <button onClick={() => scrollToSection('testimonials')} className="footer-link">Reviews</button>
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
                Jayanagar, Bengaluru, Karnataka
              </p>
              <p className="footer-link">
                <Clock size={16} />
                8:00 AM - 11:00 PM Daily
              </p>
            </div>
            
            <div className="footer-col">
              <h4 className="heading-3">Popular Items</h4>
              <p className="footer-link">• Filter Coffee</p>
              <p className="footer-link">• Masala Dosa</p>
              <p className="footer-link">• Cold Coffee</p>
              <p className="footer-link">• Chocolate Brownie</p>
              <p className="footer-link">• Club Sandwich</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p className="body-small text-muted">
              © 2025 Kapoor's Cafe, Jayanagar. All rights reserved. | Crafted with ❤️ in Bengaluru
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;