import React from 'react';
import './Cards.css';

const Cards = ({ stages, onSelectStage }) => {
  return (
    <section className="stages-grid">
      {stages.map((stage) => (
        <button
          key={stage.id}
          type="button"
          className="stage-card"
          onClick={() => onSelectStage(stage)}
        >
          <span className="stage-number">{stage.number}</span>
          <span className="stage-title">{stage.title}</span>
        </button>
      ))}
    </section>
  );
};

export default Cards;