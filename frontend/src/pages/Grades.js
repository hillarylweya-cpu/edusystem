import React, { useState } from 'react';
import axios from 'axios';

const Grades = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: '',
    assignmentName: '',
    marksObtained: '',
    marksTotal: '',
    weight: 1.0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${process.env.REACT_APP_API_URL}/grades`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ studentId: '', courseId: '', assignmentName: '', marksObtained: '', marksTotal: '', weight: 1.0 });
      alert('Grade recorded successfully');
    } catch (err) {
      console.error('Error recording grade:', err);
    }
  };

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h1 style={{ marginBottom: '30px' }}>Grades Management</h1>
      
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Record Grade</h2>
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
            <label>Assignment Name</label>
            <input
              type="text"
              value={formData.assignmentName}
              onChange={(e) => setFormData({ ...formData, assignmentName: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Marks Obtained</label>
            <input
              type="number"
              step="0.01"
              value={formData.marksObtained}
              onChange={(e) => setFormData({ ...formData, marksObtained: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Total Marks</label>
            <input
              type="number"
              step="0.01"
              value={formData.marksTotal}
              onChange={(e) => setFormData({ ...formData, marksTotal: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Record Grade</button>
        </form>
      </div>
    </div>
  );
};

export default Grades;
