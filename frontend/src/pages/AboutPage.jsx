import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Brain, Target, Zap, Users } from 'lucide-react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <Link to="/" className="back-button">
        <ArrowLeft size={20} />
        Back to Home
      </Link>

      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="about-header"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Brain size={60} color="white" />
          <h1>About the Project</h1>
          <p className="tagline">AI-Powered Student Learning Tracker</p>
        </motion.div>

        <div className="about-content glass-card">
          <section className="about-section">
            <h2>Project Motivation</h2>
            <p>
              In today's digital age, students engage in extensive self-learning across multiple platforms
              like Coursera, GitHub, YouTube, and more. However, educational institutions often lack visibility
              into these valuable learning activities. Our AI-Powered Student Learning Tracker bridges this gap
              by aggregating and analyzing student self-learning data to provide actionable insights for both
              students and faculty.
            </p>
          </section>

          <section className="about-section">
            <h2>Key Features</h2>
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon">
                  <Brain size={32} color="#667eea" />
                </div>
                <div>
                  <h3>AI-Driven Analytics</h3>
                  <p>
                    Utilizes K-Means clustering and LDA topic modeling to identify student learning patterns
                    and group students by interests and skills.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <Target size={32} color="#f093fb" />
                </div>
                <div>
                  <h3>Curriculum Mapping</h3>
                  <p>
                    Automatically identifies gaps between student self-learning topics and institutional
                    curriculum, enabling data-driven curriculum updates.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <Zap size={32} color="#4facfe" />
                </div>
                <div>
                  <h3>Real-Time Insights</h3>
                  <p>
                    Provides real-time dashboards for faculty to monitor student engagement across multiple
                    learning platforms and track progress over time.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <Users size={32} color="#10b981" />
                </div>
                <div>
                  <h3>Personalized Recommendations</h3>
                  <p>
                    Offers tailored learning recommendations for students based on their interests, progress,
                    and career goals using AI-powered analysis.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Technologies Used</h2>
            <div className="tech-grid">
              <div className="tech-card">
                <h4>Frontend</h4>
                <ul>
                  <li>React 18</li>
                  <li>Recharts (Data Visualization)</li>
                  <li>Framer Motion (Animations)</li>
                  <li>React Router (Navigation)</li>
                  <li>Lucide React (Icons)</li>
                </ul>
              </div>

              <div className="tech-card">
                <h4>Backend (Conceptual)</h4>
                <ul>
                  <li>Flask (REST API)</li>
                  <li>Python</li>
                  <li>PostgreSQL / MongoDB</li>
                  <li>JWT Authentication</li>
                </ul>
              </div>

              <div className="tech-card">
                <h4>AI/ML Components</h4>
                <ul>
                  <li>K-Means Clustering</li>
                  <li>LDA Topic Modeling</li>
                  <li>NLP for Text Analysis</li>
                  <li>Scikit-learn</li>
                  <li>TensorFlow / PyTorch</li>
                </ul>
              </div>

              <div className="tech-card">
                <h4>Data Sources</h4>
                <ul>
                  <li>Coursera API</li>
                  <li>GitHub API</li>
                  <li>YouTube API</li>
                  <li>LeetCode (Web Scraping)</li>
                  <li>Custom Platform Integrations</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>How It Works</h2>
            <div className="workflow">
              <div className="workflow-step">
                <div className="step-number">1</div>
                <h4>Data Collection</h4>
                <p>Students connect their learning platform accounts, and the system aggregates activity data.</p>
              </div>
              <div className="workflow-arrow">→</div>
              <div className="workflow-step">
                <div className="step-number">2</div>
                <h4>AI Processing</h4>
                <p>Machine learning algorithms analyze patterns, cluster students, and extract learning topics.</p>
              </div>
              <div className="workflow-arrow">→</div>
              <div className="workflow-step">
                <div className="step-number">3</div>
                <h4>Insights Generation</h4>
                <p>The system generates actionable insights and recommendations for students and faculty.</p>
              </div>
              <div className="workflow-arrow">→</div>
              <div className="workflow-step">
                <div className="step-number">4</div>
                <h4>Visualization</h4>
                <p>Interactive dashboards display trends, gaps, and personalized learning paths.</p>
              </div>
            </div>
          </section>

          <section className="about-section impact-section">
            <h2>Impact & Benefits</h2>
            <div className="impact-grid">
              <div className="impact-card">
                <h4>For Students</h4>
                <ul>
                  <li>Track and visualize learning progress</li>
                  <li>Get personalized course recommendations</li>
                  <li>Identify skill gaps and improvement areas</li>
                  <li>Showcase self-learning to educators</li>
                </ul>
              </div>

              <div className="impact-card">
                <h4>For Faculty</h4>
                <ul>
                  <li>Understand student interests and trends</li>
                  <li>Make data-driven curriculum decisions</li>
                  <li>Identify curriculum gaps and opportunities</li>
                  <li>Support students with targeted guidance</li>
                </ul>
              </div>

              <div className="impact-card">
                <h4>For Institutions</h4>
                <ul>
                  <li>Stay aligned with industry demands</li>
                  <li>Improve student engagement metrics</li>
                  <li>Enhance educational outcomes</li>
                  <li>Build a culture of continuous learning</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section team-section">
            <h2>Development Team</h2>
            <p className="team-description">
              This project was developed as part of an academic initiative to bridge the gap between
              self-learning and formal education using artificial intelligence and data analytics.
            </p>
            <div className="team-note">
              <p>
                Built with passion for education and technology. This is a demonstration prototype
                showcasing the potential of AI in educational technology.
              </p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutPage;
