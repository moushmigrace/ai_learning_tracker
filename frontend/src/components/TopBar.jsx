import { Search, Bell, User } from 'lucide-react';
import './TopBar.css';

const TopBar = ({ role }) => {
  return (
    <div className="topbar">
      <div className="topbar-search">
        <Search size={20} color="#9ca3af" />
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
        />
      </div>

      <div className="topbar-actions">
        <button className="action-button">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>

        <div className="user-profile">
          <div className="user-avatar">
            <User size={20} color="white" />
          </div>
          <div className="user-info">
            <p className="user-name">{role === 'faculty' ? 'Dr. Smith' : 'John Doe'}</p>
            <p className="user-role">{role === 'faculty' ? 'Faculty' : 'Student'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
