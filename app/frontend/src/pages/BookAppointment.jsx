import React from 'react';
import AppointmentForm from '../components/AppointmentForm';
import styles from './BookAppointment.module.css';

const BookAppointment = () => (
  <div className={styles.wrapper}>
    <AppointmentForm />
  </div>
);

export default BookAppointment;
