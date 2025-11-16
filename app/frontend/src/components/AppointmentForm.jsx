import React, { useState } from 'react';
import axios from 'axios';
import styles from './AppointmentForm.module.css';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', date: '' });

  // Use environment variable for API base URL
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    await axios.post(
  'http://localhost:5000/api/appointments',
  formData
);
      alert('Appointment booked successfully!');
      setFormData({ name: '', email: '', date: '' });
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Error booking appointment.');
    }
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Book Your Appointment</h2>

      <label className={styles.label}>Name</label>
      <input
        className={styles.input}
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label className={styles.label}>Email</label>
      <input
        className={styles.input}
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label className={styles.label}>Date</label>
      <input
        className={styles.input}
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <button type="submit" className={styles.button}>
        Submit
      </button>
    </form>
  );
};

export default AppointmentForm;
