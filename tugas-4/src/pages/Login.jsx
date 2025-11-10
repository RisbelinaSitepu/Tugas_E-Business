import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Login attempt:', { ...credentials, rememberMe });
    alert('Login successful! Welcome back.');
    navigate('/');
    setIsLoading(false);
  };

  const handleDemoLogin = (type) => {
    const demoAccounts = {
      admin: { email: 'admin@demo.com', password: 'demo123' },
      user: { email: 'user@demo.com', password: 'demo123' }
    };
    
    setCredentials(demoAccounts[type]);
  };

  return (
    <div className="page-container">
      <div className="login-wrapper">
        <div className="login-container">
          <div className="login-header">
            <h1>Welcome Back</h1>
            <p>Please sign in to your account</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="checkmark"></span>
                Remember me
              </label>
              
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            <button 
              type="submit" 
              className={`login-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>

            <div className="demo-buttons">
              <p>Quick Demo:</p>
              <div className="demo-btns">
                <button 
                  type="button" 
                  className="demo-btn admin"
                  onClick={() => handleDemoLogin('admin')}
                >
                  Admin Demo
                </button>
                <button 
                  type="button" 
                  className="demo-btn user"
                  onClick={() => handleDemoLogin('user')}
                >
                  User Demo
                </button>
              </div>
            </div>
          </form>

          <div className="login-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="signup-link">
                Sign up here
              </Link>
            </p>
          </div>

          <div className="social-login">
            <div className="divider">
              <span>Or continue with</span>
            </div>
            <div className="social-buttons">
              <button className="social-btn google">Google</button>
              <button className="social-btn github">GitHub</button>
              <button className="social-btn facebook">Facebook</button>
            </div>
          </div>
        </div>
        
        <div className="login-sidebar">
          <div className="sidebar-content">
            <h2>New here?</h2>
            <p>Join our community and discover amazing features!</p>
            <ul className="features-list">
              <li>✓ Access to exclusive content</li>
              <li>✓ Personalized experience</li>
              <li>✓ Priority support</li>
              <li>✓ Advanced features</li>
            </ul>
            <Link to="/signup" className="sidebar-btn">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;