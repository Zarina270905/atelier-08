import React from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <section className="about-page">
      <div className="about-page__card">
        <span className="about-page__badge">04 · РАЗДЕЛ</span>
        <h1>О нас</h1>
        <p>Это страница «О нас».</p>
        <Link to="/" className="about-page__btn">На главную</Link>
      </div>
    </section>
  );
};

export default AboutPage;