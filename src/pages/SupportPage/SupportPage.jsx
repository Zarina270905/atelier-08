import React from 'react';
import { Link } from 'react-router-dom';
import './SupportPage.css';

const SupportPage = () => {
  return (
    <section className="support-page">
      <div className="support-page__card">
        <span className="support-page__badge">05 · РАЗДЕЛ</span>
        <h1>Поддержка</h1>
        <p>Это страница «Поддержка».</p>
        <Link to="/" className="support-page__btn">На главную</Link>
      </div>
    </section>
  );
};

export default SupportPage;