import { motion } from 'framer-motion';
import {
  User,
  Award,
  TrendingUp,
  BookOpen,
  Github,
  Youtube,
  Clock,
  Target
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/Topbar';
import './StudentDashboard.css';

const platformTimeData = [
  { name: 'Coursera', hours: 45 },
  { name: 'GitHub', hours: 38 },
  { name: 'YouTube', hours: 32 },
  { name: 'LeetCode', hours: 25 }
];

const progressData = [
  { week: 'Week 1', hours: 8 },
  { week: 'Week 2', hours: 12 },
  { week: 'Week 3', hours: 15 },
  { week: 'Week 4', hours: 18 },
  { week: 'Week 5', hours: 16 },
  { week: 'Week 6', hours: 22 }
];

const skillsData = [
  { skill: 'JavaScript', level: 85 },
  { skill: 'React', level: 78 },
  { skill: 'Python', level: 72 },
  { skill: 'Machine Learning', level: 65 },
  { skill: 'Docker', level: 60 }
];

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];

const StudentDashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar role="student" />

      <div className="dashboard-main">
        <TopBar role="student" />

        <div className="dashboard-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="page-title">Student Dashboard</h1>

            <div className="profile-section glass-card">
              <div className="profile-header">
                <div className="profile-avatar">
                  <User size={50} color="white" />
                </div>
                <div className="profile-info">
                  <h2>John Doe</h2>
                  <p className="student-id">Student ID: STU2024001</p>
                  <p className="department">Computer Science Engineering</p>
                </div>
              </div>

              <div className="profile-stats">
                <div className="profile-stat">
                  <Clock size={24} color="#667eea" />
                  <div>
                    <p className="stat-value">142 hrs</p>
                    <p className="stat-label">Total Learning Time</p>
                  </div>
                </div>
                <div className="profile-stat">
                  <BookOpen size={24} color="#f093fb" />
                  <div>
                    <p className="stat-value">18</p>
                    <p className="stat-label">Courses Completed</p>
                  </div>
                </div>
                <div className="profile-stat">
                  <Award size={24} color="#4facfe" />
                  <div>
                    <p className="stat-value">12</p>
                    <p className="stat-label">Certificates Earned</p>
                  </div>
                </div>
                <div className="profile-stat">
                  <TrendingUp size={24} color="#10b981" />
                  <div>
                    <p className="stat-value">Top 15%</p>
                    <p className="stat-label">Class Ranking</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="learning-overview">
              <div className="chart-card glass-card">
                <h3>Time Spent per Platform</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={platformTimeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, hours }) => `${name}: ${hours}h`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="hours"
                    >
                      {platformTimeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card glass-card">
                <h3>Weekly Progress</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="week" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="hours"
                      stroke="#667eea"
                      strokeWidth={3}
                      dot={{ fill: '#667eea', r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="skills-section glass-card">
              <h3>Top Skills</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillsData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" stroke="#6b7280" />
                  <YAxis type="category" dataKey="skill" stroke="#6b7280" width={120} />
                  <Tooltip />
                  <Bar dataKey="level" fill="#667eea" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="activities-section">
              <div className="activity-card glass-card">
                <div className="activity-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  <BookOpen size={24} color="white" />
                </div>
                <h4>Recent Courses</h4>
                <div className="activity-list">
                  <div className="activity-item">
                    <span className="activity-name">Advanced React Patterns</span>
                    <span className="activity-platform">Coursera</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-name">Machine Learning Basics</span>
                    <span className="activity-platform">Coursera</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-name">Docker for Developers</span>
                    <span className="activity-platform">Udemy</span>
                  </div>
                </div>
              </div>

              <div className="activity-card glass-card">
                <div className="activity-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                  <Github size={24} color="white" />
                </div>
                <h4>GitHub Activity</h4>
                <div className="activity-list">
                  <div className="activity-item">
                    <span className="activity-name">Full-stack Todo App</span>
                    <span className="activity-commits">42 commits</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-name">ML Model Deployment</span>
                    <span className="activity-commits">28 commits</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-name">React Dashboard</span>
                    <span className="activity-commits">35 commits</span>
                  </div>
                </div>
              </div>

              <div className="activity-card glass-card">
                <div className="activity-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                  <Youtube size={24} color="white" />
                </div>
                <h4>Learning Videos</h4>
                <div className="activity-list">
                  <div className="activity-item">
                    <span className="activity-name">React Hooks Deep Dive</span>
                    <span className="activity-duration">2.5 hrs</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-name">Python for Data Science</span>
                    <span className="activity-duration">3.2 hrs</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-name">System Design Basics</span>
                    <span className="activity-duration">1.8 hrs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="recommendations-section glass-card">
              <div className="recommendations-header">
                <Target size={32} color="#667eea" />
                <h3>Personalized Recommendations</h3>
              </div>
              <div className="recommendations-grid">
                <div className="recommendation-card">
                  <h4>Continue Learning</h4>
                  <p>You're making great progress in React! Consider diving deeper into state management with Redux or Zustand.</p>
                </div>
                <div className="recommendation-card">
                  <h4>Explore New Topics</h4>
                  <p>Based on your ML interest, explore Neural Networks and Deep Learning courses on Coursera.</p>
                </div>
                <div className="recommendation-card">
                  <h4>Build Projects</h4>
                  <p>Apply your Docker knowledge by containerizing your existing projects on GitHub.</p>
                </div>
                <div className="recommendation-card">
                  <h4>Strengthen Fundamentals</h4>
                  <p>Practice more data structures and algorithms on LeetCode to complement your learning.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
