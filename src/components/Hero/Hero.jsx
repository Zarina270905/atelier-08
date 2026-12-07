import React from 'react';
import './Hero.css';

const Hero = ({ onLearnMore }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow">ПРОСТРАНСТВО ДЛЯ НОВОГО</span>
        <h1 className="hero-title">
          Дизайн, который
          <br />
          говорит за себя
        </h1>
        <p className="hero-subtitle">
          Мы соединяем функциональность, выразительный
          <br />
          визуальный язык и внимание к деталям.
        </p>
        <button type="button" className="hero-btn" onClick={onLearnMore}>
          Узнать больше
        </button>
      </div>

      <div className="hero-visual">
        <div className="art-outer-card">
          <div className="art-inner-card">
            <div className="art-circle-peach" />
            <div className="art-circle-white" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;