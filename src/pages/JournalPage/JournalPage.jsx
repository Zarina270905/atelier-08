
import { useState } from 'react';
import './JournalPage.css';

const articles = [
  {
    id: 1,
    number: '01',
    category: 'ДИЗАЙН',
    date: '12.11.2026',
    title: 'С чего начинается хорошая идея?',
    preview: 'Любой интересный проект начинается с наблюдения, поиска и желания найти необычное решение.',
    color: 'journal-card--lavender',
    readTime: '4 минуты',
    content: [
      'Хорошая идея редко появляется сама по себе. Чаще всего она становится результатом наблюдений, экспериментов и внимательного отношения к окружающему миру.',
      'Перед началом работы важно понять задачу и определить, какое впечатление должен производить будущий проект. На этом этапе мы собираем референсы, изучаем визуальные решения и пробуем разные направления.',
      'Когда появляется общая концепция, отдельные элементы начинают складываться в единую систему. Именно так идея постепенно превращается в полноценный дизайн-проект.',
    ],
  },
  {
    id: 2,
    number: '02',
    category: 'МАТЕРИАЛЫ',
    date: '28.10.2026',
    title: 'Почему детали имеют значение',
    preview: 'Небольшие элементы способны изменить восприятие всего проекта и сделать его завершённым.',
    color: 'journal-card--peach',
    readTime: '3 минуты',
    content: [
      'В дизайне большое значение имеют не только основные формы и цвета, но и небольшие детали. Именно они помогают создать целостное впечатление и подчеркнуть характер проекта.',
      'Фактура поверхности, расстояние между элементами, толщина линии или способ соединения материалов могут заметно повлиять на результат.',
      'Внимание к деталям не означает усложнение. Иногда достаточно одного точного решения, чтобы сделать композицию выразительной.',
    ],
  },
  {
    id: 3,
    number: '03',
    category: 'ТЕНДЕНЦИИ',
    date: '15.10.2026',
    title: 'Минимализм вне времени',
    preview: 'Почему простые формы, спокойные цвета и свободное пространство остаются актуальными.',
    color: 'journal-card--green',
    readTime: '5 минут',
    content: [
      'Минимализм строится на принципе осознанного выбора. В проекте остаётся только то, что действительно необходимо для его идеи и удобства использования.',
      'Простые формы помогают сосредоточиться на пропорциях, материалах и композиции. При этом минималистичный дизайн не обязательно должен быть строгим или холодным.',
      'Сочетание естественных оттенков, выразительных фактур и продуманной типографики позволяет создавать спокойные, но запоминающиеся решения.',
    ],
  },
  {
    id: 4,
    number: '04',
    category: 'ПРОЦЕСС',
    date: '02.10.2026',
    title: 'Как сочетать разные материалы',
    preview: 'Несколько простых принципов, которые помогают объединить разные фактуры в одной композиции.',
    color: 'journal-card--blue',
    readTime: '4 минуты',
    content: [
      'Сочетание разных материалов помогает сделать проект более интересным и объёмным. Однако важно учитывать не только внешний вид, но и свойства каждой поверхности.',
      'При выборе сочетаний можно отталкиваться от контраста. Например, гладкое стекло хорошо смотрится рядом с выраженной деревянной фактурой, а металл может подчеркнуть мягкость текстиля.',
      'Чтобы композиция выглядела гармонично, стоит заранее определить основной материал и использовать остальные как дополнение.',
    ],
  },
];

const JournalPage = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section className="journal-page">
      <div className="journal-page__intro">
        <span className="journal-page__eyebrow">ЖУРНАЛ ATELIER 08</span>
        <h1>Мысли о дизайне</h1>
        <p>
          Делимся идеями, наблюдениями и небольшими заметками
          о дизайне, материалах и творческом процессе.
        </p>
      </div>

      <div className="journal-page__list">
        {articles.map((article) => (
          <button
            className="journal-card"
            type="button"
            key={article.id}
            onClick={() => setSelectedArticle(article)}
          >
            <div className={`journal-card__visual ${article.color}`}>
              <span className="journal-card__number">{article.number}</span>
              <span className="journal-card__symbol">
                {article.number}
              </span>
              <span className="journal-card__arrow">↗</span>
            </div>

            <div className="journal-card__content">
              <div className="journal-card__meta">
                <span>{article.category}</span>
                <span>{article.date}</span>
              </div>

              <h2>{article.title}</h2>
              <p>{article.preview}</p>

              <span className="journal-card__read">
                Читать статью <span>↗</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedArticle && (
        <div
          className="journal-modal"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="journal-modal__content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="journal-modal__close"
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Закрыть статью"
            >
              ×
            </button>

            <div className="journal-modal__meta">
              <span>{selectedArticle.category}</span>
              <span>{selectedArticle.date}</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <h2>{selectedArticle.title}</h2>

            <div className="journal-modal__body">
              {selectedArticle.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
};

export default JournalPage;
