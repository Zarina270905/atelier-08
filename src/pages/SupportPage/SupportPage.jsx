
import { useState } from 'react';
import './SupportPage.css';

const questions = [
  {
    question: 'С какими проектами работает студия?',
    answer: 'Мы работаем с проектами в области визуальной айдентики, веб-дизайна, упаковки, интерьеров и предметного дизайна.',
  },
  {
    question: 'Как начать сотрудничество?',
    answer: 'Заполните форму обратной связи на этой странице. Расскажите немного о своей задаче, и мы сможем обсудить детали проекта.',
  },
  {
    question: 'Можно ли заказать только одну услугу?',
    answer: 'Да, можно обратиться за отдельной услугой, например разработкой логотипа, оформлением упаковки или дизайном сайта.',
  },
  {
    question: 'Сколько времени занимает разработка проекта?',
    answer: 'Сроки зависят от сложности задачи и объёма работ. Продолжительность и основные этапы обсуждаются перед началом проекта.',
  },
  {
    question: 'Можно ли внести изменения в готовый дизайн?',
    answer: 'Да, в процессе работы мы обсуждаем промежуточные варианты и учитываем согласованные пожелания по проекту.',
  },
];

const SupportPage = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    event.target.reset();
  };

  return (
    <section className="support-page">
      <div className="support-page__intro">
        <span className="support-page__eyebrow">МЫ НА СВЯЗИ</span>
        <h1>Давайте обсудим вашу идею</h1>
        <p>
          Есть вопрос или интересный проект? Напишите нам.
          Мы будем рады познакомиться с вашей задачей и обсудить возможное сотрудничество.
        </p>
      </div>

      <div className="support-page__layout">
        <div className="support-page__form-block">
          <span className="support-page__eyebrow">ОБРАТНАЯ СВЯЗЬ</span>
          <h2>Расскажите о своём проекте</h2>

          {isSubmitted ? (
            <div className="support-success">
              <span className="support-success__icon">✓</span>
              <h3>Спасибо за обращение!</h3>
              <p>
                Форма заполнена. Это демонстрационная версия сайта,
                поэтому сообщение пока не отправляется на почту.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
              >
                Отправить ещё раз
              </button>
            </div>
          ) : (
            <form className="support-form" onSubmit={handleSubmit}>
              <label htmlFor="support-name">Ваше имя</label>
              <input
                id="support-name"
                name="name"
                type="text"
                placeholder="Как к вам обращаться?"
                required
              />

              <label htmlFor="support-email">Электронная почта</label>
              <input
                id="support-email"
                name="email"
                type="email"
                placeholder="example@mail.com"
                required
              />

              <label htmlFor="support-subject">Тема обращения</label>
              <select
                id="support-subject"
                name="subject"
                defaultValue=""
                required
              >
                <option value="" disabled>Выберите тему</option>
                <option value="project">Новый проект</option>
                <option value="cooperation">Сотрудничество</option>
                <option value="question">Вопрос</option>
                <option value="other">Другое</option>
              </select>

              <label htmlFor="support-message">Сообщение</label>
              <textarea
                id="support-message"
                name="message"
                rows="5"
                placeholder="Расскажите немного о вашей идее..."
                required
              />

              <button className="support-form__submit" type="submit">
                Отправить сообщение <span>↗</span>
              </button>
            </form>
          )}
        </div>

        <aside className="support-page__contacts">
          <div className="support-contact">
            <span className="support-contact__label">ЭЛЕКТРОННАЯ ПОЧТА</span>
            <a href="mailto:hello@atelier08.ru">hello@atelier08.ru</a>
          </div>

          <div className="support-contact">
            <span className="support-contact__label">ВРЕМЯ РАБОТЫ</span>
            <p>Понедельник — пятница</p>
            <p>10:00 — 18:00</p>
          </div>

          <div className="support-contact">
            <span className="support-contact__label">ОТВЕТЫ НА ВОПРОСЫ</span>
            <p>Возможно, ответ на ваш вопрос уже есть в разделе FAQ.</p>
          </div>

          <div className="support-page__note">
            <span>ATELIER 08</span>
            <p>Открыты новым идеям и интересным проектам.</p>
          </div>
        </aside>
      </div>

      <div className="support-page__faq">
        <div className="support-page__faq-heading">
          <span className="support-page__eyebrow">FAQ</span>
          <h2>Часто задаваемые вопросы</h2>
          <p>Собрали ответы на вопросы, которые возникают чаще всего.</p>
        </div>

        <div className="support-faq">
          {questions.map((item, index) => (
            <div className="support-faq__item" key={index}>
              <button
                className="support-faq__question"
                type="button"
                aria-expanded={activeQuestion === index}
                onClick={() =>
                  setActiveQuestion(activeQuestion === index ? null : index)
                }
              >
                <span>{item.question}</span>
                <span className="support-faq__icon">
                  {activeQuestion === index ? '−' : '+'}
                </span>
              </button>

              {activeQuestion === index && (
                <div className="support-faq__answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportPage;
