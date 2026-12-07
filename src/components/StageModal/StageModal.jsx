import React from 'react';
import './StageModal.css';

const StageModal = ({ stage, onClose }) => {
  if (!stage) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="stage-modal" onClick={(e) => e.stopPropagation()}>
        <span className="stage-modal__badge">Этап {stage.number}</span>
        <h2>{stage.title}</h2>
        <p>{stage.description}</p>
        <button type="button" className="stage-modal__btn" onClick={onClose}>
          Закрыть
        </button>
      </div>
    </div>
  );
};

export default StageModal;