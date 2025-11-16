import React from 'react';
import styles from './Services.module.css';

const Services = () => (
  <div className={styles.wrapper}>
    <h1 className={styles.heading}>Our Services</h1>
    <div className={styles.cards}>
      <div className={styles.card}>
        <div className={styles.title}>Bridal Makeup</div>
        <div className={styles.desc}>
          Elegant, long-lasting bridal looks for your special day. Includes trial, consultation, and on-location service.
        </div>
        <div className={styles.price}>₹8,000</div>
      </div>
      <div className={styles.card}>
        <div className={styles.title}>Party Glam</div>
        <div className={styles.desc}>
          Stunning party-ready makeup for any occasion. Choose your style: bold, natural, or trendy.
        </div>
        <div className={styles.price}>₹3,000</div>
      </div>
      <div className={styles.card}>
        <div className={styles.title}>Fashion/Editorial</div>
        <div className={styles.desc}>
          High-impact looks for photoshoots, runway, or editorial. Includes creative consultation and touch-ups.
        </div>
        <div className={styles.price}>₹5,500</div>
      </div>
      <div className={styles.card}>
        <div className={styles.title}>Personal Makeup Class</div>
        <div className={styles.desc}>
          One-on-one session to master your own makeup. Learn techniques, product selection, and personalized tips.
        </div>
        <div className={styles.price}>₹2,500</div>
      </div>
      <div className={styles.card}>
        <div className={styles.title}>Special Effects Makeup</div>
        <div className={styles.desc}>
          Transformative looks for Halloween, cosplay, or themed events. Custom designs available.
        </div>
        <div className={styles.price}>₹4,000</div>
        </div>
      <div className={styles.card}>
        <div className={styles.title}>Airbrush Makeup</div>
        <div className={styles.desc}>
          Flawless, lightweight airbrush application for a natural finish. Perfect for weddings and photoshoots.
        </div>
        <div className={styles.price}>₹6,000</div>
        </div>
    </div>
  </div>
);

export default Services;
