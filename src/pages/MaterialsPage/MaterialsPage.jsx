import React from 'react';
import { Link } from 'react-router-dom';
import './MaterialsPage.css';

const MaterialsPage = () => {
  return (
    <section className="materials-page">
      <div className="materials-page__card">
        <span className="materials-page__badge">02 · РАЗДЕЛ</span>
        <h1>Материалы</h1>
        <p>Это страница «Материалы».</p>
        <Link to="/" className="materials-page__btn">На главную</Link>
      </div>
    </section>
  );
};

export default MaterialsPage;