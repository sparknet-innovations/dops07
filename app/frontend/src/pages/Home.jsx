import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import Services from './Services';
import AppointmentForm from '../components/AppointmentForm'; // <- fixed path

const Home = () => (
  <div className={styles.container}>
    {/* 💄 Hero Section */}
    <div className={styles.hero}>
      <span className={styles.glowIcon} role="img" aria-label="sparkle">💄</span>
      <h1 className={styles.heading}>Welcome to GlamorGlow</h1>
      <p className={styles.description}>
        Unlock your most radiant self with GlamorGlow.<br />
        Professional makeup artistry for weddings, parties, and every special moment.<br />
        <span style={{ color: "#db2777", fontWeight: 600 }}>Let your beauty shine!</span>
      </p>
      <Link to="/book" className={styles.button}>
        Book Your Appointment
      </Link>
    </div>

    {/* 🌟 Testimonials Section */}
    <div className={styles.testimonialSection}>
      <h2 className={styles.testimonialHeading}>What Our Clients Say</h2>
      <div className={styles.testimonialCard}>
        <p className={styles.testimonialText}>
          “Absolutely loved my look! The GlamorGlow team made me feel like a star on my big day.
          Highly recommended for anyone who wants to shine!”
        </p>
        <span className={styles.testimonialAuthor}>— Priya S.</span>
      </div>
    </div>

    {/* 💅 Services Section */}
    <div className={styles.servicesSection}>
      {/* <h2 className={styles.sectionTitle}>Our Services</h2> */}
      <Services />
    </div>

    {/* 📅 Appointment Section */}
    <div className={styles.appointmentSection}>
      {/* <h2 className={styles.sectionTitle}>Book Your Appointment</h2> */}
      <AppointmentForm />
    </div>
  </div>
);

export default Home;
