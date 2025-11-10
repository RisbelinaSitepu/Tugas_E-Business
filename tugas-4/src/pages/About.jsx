import React from 'react';

const About = () => {
  const teamMembers = [
    { 
      name: 'Sarah Chen', 
      role: 'CEO & Founder', 
      bio: 'Visionary leader with 10+ years in tech industry',
      avatar: '👩‍💼',
      color: '#FF6B6B'
    },
    { 
      name: 'Marcus Johnson', 
      role: 'CTO', 
      bio: 'Technology expert passionate about innovation',
      avatar: '👨‍💻',
      color: '#4ECDC4'
    },
    { 
      name: 'Elena Rodriguez', 
      role: 'Lead Designer', 
      bio: 'Creative designer focused on user experience',
      avatar: '👩‍🎨',
      color: '#45B7D1'
    },
    { 
      name: 'David Kim', 
      role: 'Full Stack Developer', 
      bio: 'Problem solver and coding enthusiast',
      avatar: '👨‍🔧',
      color: '#96CEB4'
    }
  ];

  const milestones = [
    { year: '2020', event: 'Company Founded', description: 'Started with a vision to revolutionize digital experiences' },
    { year: '2021', event: 'First Product Launch', description: 'Successfully launched our flagship product' },
    { year: '2022', event: 'User Growth', description: 'Reached 10,000+ active users worldwide' },
    { year: '2023', event: 'Global Expansion', description: 'Expanded our services to international markets' },
    { year: '2024', event: 'Innovation Leader', description: 'Recognized as industry innovation leader' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1>About Our Journey</h1>
            <p className="hero-subtitle">
              We're a passionate team dedicated to creating exceptional digital experiences 
              that make a difference in people's lives.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-content">
              <h2>Our Mission</h2>
              <p>
                To empower businesses and individuals through innovative technology solutions 
                that are accessible, reliable, and transformative. We believe in creating 
                digital experiences that not only meet needs but exceed expectations.
              </p>
              <div className="mission-stats">
                <div className="mission-stat">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Countries Served</div>
                </div>
                <div className="mission-stat">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">Happy Clients</div>
                </div>
                <div className="mission-stat">
                  <div className="stat-number">99.9%</div>
                  <div className="stat-label">Uptime Record</div>
                </div>
              </div>
            </div>
            <div className="mission-visual">
              <div className="floating-element el-1">🚀</div>
              <div className="floating-element el-2">💡</div>
              <div className="floating-element el-3">🌟</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2>Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.event}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p>The brilliant minds behind our success</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="team-card"
                style={{ '--accent-color': member.color }}
              >
                <div 
                  className="team-avatar"
                  style={{ backgroundColor: member.color }}
                >
                  {member.avatar}
                </div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <div className="team-social">
                  <span>📱</span>
                  <span>💼</span>
                  <span>🐦</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>We strive for perfection in everything we do, delivering exceptional quality.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>We believe in the power of teamwork and open communication.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We constantly push boundaries and explore new possibilities.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;