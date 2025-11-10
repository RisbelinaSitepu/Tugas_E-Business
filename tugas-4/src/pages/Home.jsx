import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Blazing Fast',
      description: 'Lightning-fast performance with optimized loading times and smooth animations.',
      color: '#FF6B6B'
    },
    {
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Enterprise-level security to protect your data and ensure privacy.',
      color: '#4ECDC4'
    },
    {
      icon: '💡',
      title: 'Innovative',
      description: 'Cutting-edge technology stack with modern development practices.',
      color: '#45B7D1'
    },
    {
      icon: '📱',
      title: 'Responsive',
      description: 'Perfect experience on all devices, from mobile to desktop.',
      color: '#96CEB4'
    },
    {
      icon: '⚡',
      title: 'Efficient',
      description: 'Optimized workflows and processes to save you time and resources.',
      color: '#FFEAA7'
    },
    {
      icon: '🌟',
      title: 'Premium',
      description: 'High-quality design and exceptional user experience standards.',
      color: '#DDA0DD'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Happy Users' },
    { number: '500+', label: 'Projects' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-glow"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span>✨ Now Available</span>
          </div>
          <h1 className="hero-title">
            Build Amazing
            <span className="gradient-text"> Digital Experiences</span>
          </h1>
          <p className="hero-description">
            Transform your ideas into reality with our cutting-edge platform. 
            Fast, secure, and designed for the future.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary btn-large">
              Get Started Free
            </Link>
            <Link to="/about" className="btn btn-secondary btn-large">
              Learn More
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-content">
              <div className="card-icon">🚀</div>
              <h4>Fast Setup</h4>
            </div>
          </div>
          <div className="floating-card card-2">
            <div className="card-content">
              <div className="card-icon">🔧</div>
              <h4>Easy Customization</h4>
            </div>
          </div>
          <div className="floating-card card-3">
            <div className="card-content">
              <div className="card-icon">📊</div>
              <h4>Analytics</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Us?</h2>
            <p>Experience the difference with our premium features</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                style={{ '--accent-color': feature.color }}
              >
                <div 
                  className="feature-icon"
                  style={{ backgroundColor: feature.color }}
                >
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-hover"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background">
          <div className="cta-glow"></div>
        </div>
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of satisfied users and transform your digital presence today.</p>
          <div className="cta-buttons">
            <Link to="/login" className="btn btn-primary btn-large">
              Start Free Trial
            </Link>
            <Link to="/contact" className="btn btn-ghost btn-large">
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;