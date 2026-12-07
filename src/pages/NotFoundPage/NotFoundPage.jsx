import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
  return (
    <section className="not-found-page">
      <div className="not-found-page__card">
        <span className="not-found-page__badge">ОШИБКА</span>
        <h1>404</h1>
        <p>Это страница 404 — страница не найдена.</p>
        <Link to="/" className="not-found-page__btn">На главную</Link>
      </div>
    </section>
  );
};

export default NotFoundPage;