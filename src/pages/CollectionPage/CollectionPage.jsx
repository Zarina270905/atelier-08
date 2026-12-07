import React from 'react';
import { Link } from 'react-router-dom';
import './CollectionPage.css';

const CollectionPage = () => {
  return (
    <section className="collection-page">
      <div className="collection-page__card">
        <span className="collection-page__badge">01 · РАЗДЕЛ</span>
        <h1>Коллекция</h1>
        <p>Это страница «Коллекция».</p>
        <Link to="/" className="collection-page__btn">На главную</Link>
      </div>
    </section>
  );
};

export default CollectionPage;