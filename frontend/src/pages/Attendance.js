import React, { useState } from 'react';
import axios from 'axios';

const Attendance = () => {
  const [formData, setFormData] = useState({ studentId: '', courseId: '', attendanceDate: '', status: 'present' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${process.env.REACT_APP_API_URL}/attendance`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ studentId: '', courseId: '', attendanceDate: '', status: 'present' });
      alert('Attendance recorded successfully');
    } catch (err) {
      console.error('Error recording attendance:', err);
    }
  };

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h1 style={{ marginBottom: '30px' }}>Attendance Management</h1>
      
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Mark Attendance</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student ID</label>
            <input
              type="number"
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Course ID</label>
            <input
              type="number"
              value={formData.courseId}
              onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={formData.attendanceDate}
              onChange={(e) => setFormData({ ...formData, attendanceDate: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="excused">Excused</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Mark Attendance</button>
        </form>
      </div>
    </div>
  );
};

export default Attendance;
