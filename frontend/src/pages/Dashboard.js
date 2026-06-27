import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Dashboard.css';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({ courses: 0, students: 0, messages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };
        
        const [coursesRes, studentsRes, messagesRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}/courses`, { headers }),
          axios.get(`${process.env.REACT_APP_API_URL}/students`, { headers }),
          axios.get(`${process.env.REACT_APP_API_URL}/communication/messages/inbox`, { headers })
        ]);

        setStats({
          courses: coursesRes.data.data?.length || 0,
          students: studentsRes.data.data?.length || 0,
          messages: messagesRes.data.data?.length || 0
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h1 style={{ marginBottom: '30px' }}>Welcome, {user?.firstName}!</h1>
      
      <div className="grid">
        <div className="stat-card">
          <h3>📚 Courses</h3>
          <div className="stat-value">{stats.courses}</div>
        </div>
        <div className="stat-card">
          <h3>👥 Students</h3>
          <div className="stat-value">{stats.students}</div>
        </div>
        <div className="stat-card">
          <h3>💬 Messages</h3>
          <div className="stat-value">{stats.messages}</div>
        </div>
      </div>

      <div className="card">
        <h2>System Overview</h2>
        <p style={{ marginTop: '10px', color: 'var(--secondary-color)' }}>
          You are logged in as <strong>{user?.role.toUpperCase()}</strong>. Use the navigation menu to access different features of the EduSystem.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
