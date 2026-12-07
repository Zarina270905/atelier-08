import React, { useState } from 'react';
import './ContactModal.css';

const ContactModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      onClose();
    }, 1200);
  };

  return (
    <div className="contact-backdrop" onClick={onClose}>
      <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Связаться с нами</h2>
        {sent ? (
          <p className="contact-ok">Заявка отправлена!</p>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              required
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input type="email" required placeholder="Ваш Email" />
            <button type="submit">Отправить</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactModal;