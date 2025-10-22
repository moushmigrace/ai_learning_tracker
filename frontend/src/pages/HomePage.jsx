import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Brain } from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <motion.div
        className="hero-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="hero-icon"
        >
          <Brain size={80} color="white" />
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          AI-Powered Student Learning Tracker
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Empowering Institutions with AI-driven Learning Insights
        </motion.p>

        <motion.div
          className="button-group"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Link to="/login/faculty" className="btn btn-primary">
            <GraduationCap size={20} />
            Login as Faculty
          </Link>

          <Link to="/login/student" className="btn btn-secondary">
            <BookOpen size={20} />
            Login as Student
          </Link>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Link to="/about" className="btn btn-link">
            About Project
          </Link>
        </motion.div>

        <motion.div
          className="features-grid"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="feature-card glass-card">
            <Brain size={40} color="#667eea" />
            <h3>AI-Driven Insights</h3>
            <p>Machine learning algorithms analyze student learning patterns</p>
          </div>

          <div className="feature-card glass-card">
            <GraduationCap size={40} color="#667eea" />
            <h3>Real-time Tracking</h3>
            <p>Monitor student activities across multiple platforms</p>
          </div>

          <div className="feature-card glass-card">
            <BookOpen size={40} color="#667eea" />
            <h3>Curriculum Mapping</h3>
            <p>Align self-learning with academic curriculum</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;
