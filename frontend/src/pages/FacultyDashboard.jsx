import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  TrendingUp,
  BookOpen,
  Clock,
  Search,
  BarChart3,
  Target,
  Award,
  ChevronRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/Topbar';
import './FacultyDashboard.css';

const platformData = [
  { name: 'Coursera', engagement: 450 },
  { name: 'GitHub', engagement: 380 },
  { name: 'YouTube', engagement: 320 },
  { name: 'Udemy', engagement: 290 },
  { name: 'LeetCode', engagement: 260 }
];

const engagementTypeData = [
  { name: 'Course Hours', value: 35 },
  { name: 'Commits', value: 28 },
  { name: 'Videos Watched', value: 22 },
  { name: 'Exercises', value: 15 }
];

const trendData = [
  { month: 'Jan', engagement: 65 },
  { month: 'Feb', engagement: 72 },
  { month: 'Mar', engagement: 78 },
  { month: 'Apr', engagement: 85 },
  { month: 'May', engagement: 92 },
  { month: 'Jun', engagement: 88 }
];

const curriculumGaps = [
  { topic: 'Machine Learning', inSyllabus: true, gap: false, recommendation: 'Reinforce with lab tasks' },
  { topic: 'ReactJS', inSyllabus: false, gap: true, recommendation: 'Add as elective' },
  { topic: 'Docker', inSyllabus: false, gap: true, recommendation: 'Include in DevOps module' },
  { topic: 'Data Structures', inSyllabus: true, gap: false, recommendation: 'Continue current approach' },
  { topic: 'GraphQL', inSyllabus: false, gap: true, recommendation: 'Add to web development track' }
];

const trendingTopics = [
  'Machine Learning',
  'ReactJS',
  'Python',
  'Data Science',
  'Cloud Computing',
  'Docker',
  'Kubernetes',
  'TypeScript'
];

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];

const FacultyDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="dashboard-layout">
      <Sidebar role="faculty" activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="dashboard-main">
        <TopBar role="faculty" />

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="page-title">Faculty Dashboard</h1>

              <div className="stats-grid">
                <div className="stat-card glass-card">
                  <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                    <Users size={24} color="white" />
                  </div>
                  <div className="stat-content">
                    <h3>Total Students</h3>
                    <p className="stat-value">1,247</p>
                    <span className="stat-change positive">+12% this month</span>
                  </div>
                </div>

                <div className="stat-card glass-card">
                  <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                    <BookOpen size={24} color="white" />
                  </div>
                  <div className="stat-content">
                    <h3>Active Platforms</h3>
                    <p className="stat-value">8</p>
                    <span className="stat-change neutral">Coursera, GitHub, YouTube...</span>
                  </div>
                </div>

                <div className="stat-card glass-card">
                  <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                    <TrendingUp size={24} color="white" />
                  </div>
                  <div className="stat-content">
                    <h3>Trending Topics</h3>
                    <p className="stat-value">24</p>
                    <span className="stat-change positive">Machine Learning leading</span>
                  </div>
                </div>

                <div className="stat-card glass-card">
                  <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
                    <Clock size={24} color="white" />
                  </div>
                  <div className="stat-content">
                    <h3>Avg. Engagement</h3>
                    <p className="stat-value">4.2 hrs</p>
                    <span className="stat-change positive">+8% from last week</span>
                  </div>
                </div>
              </div>

              <div className="charts-row">
                <div className="chart-card glass-card">
                  <h3>Platform-wise Engagement</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={platformData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="name" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip />
                      <Bar dataKey="engagement" fill="#667eea" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card glass-card">
                  <h3>Engagement Type Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={engagementTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {engagementTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="full-width-card glass-card">
                <h3>Engagement Trend (Last 6 Months)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="engagement"
                      stroke="#667eea"
                      strokeWidth={3}
                      dot={{ fill: '#667eea', r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="page-title">Analytics & Insights</h1>

              <div className="insights-grid">
                <div className="insight-card glass-card">
                  <div className="insight-header">
                    <Award size={32} color="#667eea" />
                    <h3>Top Performers</h3>
                  </div>
                  <div className="insight-list">
                    <div className="insight-item">
                      <span className="rank">1</span>
                      <span className="student-name">Alice Johnson</span>
                      <span className="score">98%</span>
                    </div>
                    <div className="insight-item">
                      <span className="rank">2</span>
                      <span className="student-name">Bob Smith</span>
                      <span className="score">95%</span>
                    </div>
                    <div className="insight-item">
                      <span className="rank">3</span>
                      <span className="student-name">Carol White</span>
                      <span className="score">92%</span>
                    </div>
                  </div>
                </div>

                <div className="insight-card glass-card">
                  <div className="insight-header">
                    <Target size={32} color="#f093fb" />
                    <h3>Learning Clusters</h3>
                  </div>
                  <div className="cluster-tags">
                    <span className="cluster-tag" style={{ background: '#667eea' }}>Web Development (342)</span>
                    <span className="cluster-tag" style={{ background: '#764ba2' }}>Data Science (289)</span>
                    <span className="cluster-tag" style={{ background: '#f093fb' }}>Mobile Apps (245)</span>
                    <span className="cluster-tag" style={{ background: '#4facfe' }}>DevOps (198)</span>
                  </div>
                </div>

                <div className="insight-card glass-card word-cloud-card">
                  <div className="insight-header">
                    <BarChart3 size={32} color="#4facfe" />
                    <h3>Trending Topics</h3>
                  </div>
                  <div className="word-cloud">
                    {trendingTopics.map((topic, index) => (
                      <span
                        key={topic}
                        className="word-cloud-item"
                        style={{
                          fontSize: `${1.5 - index * 0.1}rem`,
                          opacity: 1 - index * 0.08
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="full-width-card glass-card">
                <h3>AI-Generated Recommendations</h3>
                <div className="recommendations-list">
                  <div className="recommendation-item">
                    <div className="recommendation-icon">
                      <ChevronRight size={20} color="#667eea" />
                    </div>
                    <div className="recommendation-content">
                      <h4>High Interest in ReactJS</h4>
                      <p>345 students are actively learning ReactJS, but it's not part of the current curriculum. Consider adding it as an elective.</p>
                    </div>
                  </div>
                  <div className="recommendation-item">
                    <div className="recommendation-icon">
                      <ChevronRight size={20} color="#667eea" />
                    </div>
                    <div className="recommendation-content">
                      <h4>Docker & Containerization</h4>
                      <p>Students are self-learning Docker. Integrate it into the DevOps module for better alignment.</p>
                    </div>
                  </div>
                  <div className="recommendation-item">
                    <div className="recommendation-icon">
                      <ChevronRight size={20} color="#667eea" />
                    </div>
                    <div className="recommendation-content">
                      <h4>Machine Learning Labs</h4>
                      <p>Strong engagement in ML courses. Reinforce with hands-on lab tasks and projects.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'curriculum' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="page-title">Curriculum Mapping</h1>

              <div className="curriculum-table glass-card">
                <table>
                  <thead>
                    <tr>
                      <th>Student Learning Topic</th>
                      <th>In Syllabus</th>
                      <th>Gap Identified</th>
                      <th>AI Recommendation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {curriculumGaps.map((item, index) => (
                      <tr key={index}>
                        <td className="topic-cell">{item.topic}</td>
                        <td>
                          <span className={`badge ${item.inSyllabus ? 'badge-success' : 'badge-warning'}`}>
                            {item.inSyllabus ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${item.gap ? 'badge-error' : 'badge-neutral'}`}>
                            {item.gap ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="recommendation-cell">{item.recommendation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="gap-summary glass-card">
                <h3>Summary</h3>
                <div className="summary-stats">
                  <div className="summary-item">
                    <p className="summary-number">3</p>
                    <p className="summary-label">Curriculum Gaps</p>
                  </div>
                  <div className="summary-item">
                    <p className="summary-number">2</p>
                    <p className="summary-label">Aligned Topics</p>
                  </div>
                  <div className="summary-item">
                    <p className="summary-number">5</p>
                    <p className="summary-label">Action Items</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'students' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="page-title">Student Explorer</h1>

              <div className="search-card glass-card">
                <div className="search-bar">
                  <Search size={20} color="#6b7280" />
                  <input
                    type="text"
                    placeholder="Search by student ID or name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="students-grid">
                {[1, 2, 3, 4, 5, 6].map((student) => (
                  <div key={student} className="student-card glass-card">
                    <div className="student-avatar">
                      <Users size={40} color="#667eea" />
                    </div>
                    <h4>Student {student}</h4>
                    <p className="student-id">ID: STU{2024000 + student}</p>
                    <div className="student-stats">
                      <div className="student-stat">
                        <span className="stat-label">Courses</span>
                        <span className="stat-value">{12 + student}</span>
                      </div>
                      <div className="student-stat">
                        <span className="stat-label">Hours</span>
                        <span className="stat-value">{45 + student * 5}</span>
                      </div>
                    </div>
                    <button className="btn-view-details">View Timeline</button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
