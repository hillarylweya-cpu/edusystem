import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

const Navigation = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/dashboard" className="nav-logo">
          📚 EduSystem
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link to="/courses" className="nav-link">Courses</Link>
          </li>
          <li className="nav-item">
            <Link to="/students" className="nav-link">Students</Link>
          </li>
          <li className="nav-item">
            <Link to="/attendance" className="nav-link">Attendance</Link>
          </li>
          <li className="nav-item">
            <Link to="/grades" className="nav-link">Grades</Link>
          </li>
          <li className="nav-item">
            <Link to="/messages" className="nav-link">Messages</Link>
          </li>
          <li className="nav-item">
            <span className="nav-user">{user?.firstName} ({user?.role})</span>
          </li>
          <li className="nav-item">
            <button onClick={handleLogout} className="btn btn-small btn-danger">Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
