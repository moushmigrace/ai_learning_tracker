import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  BookOpen,
  Users,
  Brain,
  LogOut
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ role, activeTab, setActiveTab }) => {
  const facultyMenuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'curriculum', icon: BookOpen, label: 'Curriculum' },
    { id: 'students', icon: Users, label: 'Students' }
  ];

  const handleTabClick = (tabId) => {
    if (setActiveTab) {
      setActiveTab(tabId);
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Brain size={32} color="white" />
        <h2>Learning Tracker</h2>
      </div>

      <nav className="sidebar-nav">
        {role === 'faculty' ? (
          <>
            {facultyMenuItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleTabClick(item.id)}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </>
        ) : (
          <div className="nav-item active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>
        )}
      </nav>

      <div className="sidebar-footer">
        <Link to="/" className="nav-item logout">
          <LogOut size={20} />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
