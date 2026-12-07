import React from 'react';
import { Link } from 'react-router-dom';
import './JournalPage.css';

const JournalPage = () => {
  return (
    <section className="journal-page">
      <div className="journal-page__card">
        <span className="journal-page__badge">03 · РАЗДЕЛ</span>
        <h1>Журнал</h1>
        <p>Это страница «Журнал».</p>
        <Link to="/" className="journal-page__btn">На главную</Link>
      </div>
    </section>
  );
};

export default JournalPage;