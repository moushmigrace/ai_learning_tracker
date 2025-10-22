import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, ArrowLeft, LogIn } from 'lucide-react';
import './LoginPage.css';

const LoginPage = () => {
  const { role } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === 'faculty') {
      navigate('/faculty/dashboard');
    } else {
      navigate('/student/dashboard');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-page">
      <Link to="/" className="back-button">
        <ArrowLeft size={20} />
        Back to Home
      </Link>

      <motion.div
        className="login-container glass-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="login-icon">
          {role === 'faculty' ? (
            <GraduationCap size={60} color="#667eea" />
          ) : (
            <BookOpen size={60} color="#667eea" />
          )}
        </div>

        <h2 className="login-title">
          {role === 'faculty' ? 'Faculty Login' : 'Student Login'}
        </h2>

        <p className="login-subtitle">
          {role === 'faculty'
            ? 'Access your dashboard to view student insights'
            : 'Track your learning journey'}
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">
              {role === 'faculty' ? 'Faculty ID' : 'Student ID'}
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder={role === 'faculty' ? 'Enter faculty ID' : 'Enter student ID'}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            <LogIn size={20} />
            Login
          </button>
        </form>

        <p className="login-footer">
          Demo mode - enter any credentials to continue
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
