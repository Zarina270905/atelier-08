
import { useState } from 'react';
import './CollectionPage.css';

const projects = [
  {
    id: 1,
    number: '01',
    title: 'Тихое пространство',
    category: 'Интерьер',
    description: 'Оформление современного жилого пространства с акцентом на естественные материалы, свет и спокойные оттенки.',
    color: 'project-card--sand',
    symbol: '01',
  },
  {
    id: 2,
    number: '02',
    title: 'Forma Studio',
    category: 'Айдентика',
    description: 'Разработка фирменного стиля для творческой студии: логотип, типографика и визуальная система.',
    color: 'project-card--pink',
    symbol: 'F',
  },
  {
    id: 3,
    number: '03',
    title: 'Простая форма',
    category: 'Упаковка',
    description: 'Минималистичная упаковка, в которой лаконичная графика сочетается с натуральными материалами.',
    color: 'project-card--green',
    symbol: 'P',
  },
  {
    id: 4,
    number: '04',
    title: 'Object 04',
    category: 'Предметный дизайн',
    description: 'Коллекция предметов для повседневной жизни с простыми линиями и продуманными деталями.',
    color: 'project-card--blue',
    symbol: '04',
  },
  {
    id: 5,
    number: '05',
    title: 'Новая среда',
    category: 'Веб-дизайн',
    description: 'Дизайн сайта для бренда: понятная структура, выразительная типографика и удобная навигация.',
    color: 'project-card--lavender',
    symbol: 'N',
  },
  {
    id: 6,
    number: '06',
    title: 'Линия',
    category: 'Полиграфия',
    description: 'Серия печатных материалов с общей визуальной концепцией и вниманием к композиции.',
    color: 'project-card--peach',
    symbol: 'L',
  },
];

const categories = [
  'Все проекты',
  'Интерьер',
  'Айдентика',
  'Упаковка',
  'Предметный дизайн',
  'Веб-дизайн',
  'Полиграфия',
];

const CollectionPage = () => {
  const [activeCategory, setActiveCategory] = useState('Все проекты');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'Все проекты'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="collection-page">
      <div className="collection-page__intro">
        <span className="collection-page__eyebrow">НАШИ РАБОТЫ · 2026</span>
        <h1>Избранные проекты</h1>
        <p>
          Каждая работа начинается с идеи. Здесь собраны проекты,
          в которых мы исследуем форму, материалы и детали.
        </p>
      </div>

      <div className="collection-page__filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`collection-page__filter ${
              activeCategory === category ? 'collection-page__filter--active' : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="collection-page__grid">
        {filteredProjects.map((project) => (
          <button
            className="project-card"
            type="button"
            key={project.id}
            onClick={() => setSelectedProject(project)}
          >
            <div className={`project-card__visual ${project.color}`}>
              <span className="project-card__symbol">{project.symbol}</span>
              <span className="project-card__number">{project.number}</span>
              <span className="project-card__open">↗</span>
            </div>

            <div className="project-card__info">
              <div>
                <h2>{project.title}</h2>
                <span>{project.category}</span>
              </div>
              <span className="project-card__arrow">↗</span>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div
          className="project-modal"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal__content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="project-modal__close"
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Закрыть окно"
            >
              ×
            </button>
            <span className="collection-page__eyebrow">
              ПРОЕКТ {selectedProject.number}
            </span>
            <h2>{selectedProject.title}</h2>
            <span className="project-modal__category">
              {selectedProject.category}
            </span>
            <p>{selectedProject.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CollectionPage;
