
import { useState } from 'react';
import './MaterialsPage.css';

const materials = [
  {
    id: 1,
    number: '01',
    title: 'Дерево',
    subtitle: 'Тепло природных фактур',
    description: 'Дерево добавляет пространству тепло и естественность. Разнообразие оттенков и текстур позволяет использовать его как в интерьере, так и в предметном дизайне.',
    symbol: 'W',
    color: 'material-card--wood',
  },
  {
    id: 2,
    number: '02',
    title: 'Камень',
    subtitle: 'Естественная выразительность',
    description: 'Камень отличается прочностью и уникальным рисунком. Он помогает создавать выразительные поверхности и становится самостоятельным элементом композиции.',
    symbol: 'S',
    color: 'material-card--stone',
  },
  {
    id: 3,
    number: '03',
    title: 'Стекло',
    subtitle: 'Лёгкость и прозрачность',
    description: 'Стекло работает со светом и отражениями. Благодаря прозрачности оно позволяет визуально облегчать пространство и создавать интересные сочетания фактур.',
    symbol: 'G',
    color: 'material-card--glass',
  },
  {
    id: 4,
    number: '04',
    title: 'Металл',
    subtitle: 'Точность каждой детали',
    description: 'Металл придаёт объектам чёткость и современный характер. Матовая, полированная или текстурированная поверхность меняет восприятие готового изделия.',
    symbol: 'M',
    color: 'material-card--metal',
  },
  {
    id: 5,
    number: '05',
    title: 'Текстиль',
    subtitle: 'Мягкость и тактильность',
    description: 'Текстиль помогает добавить глубину и уют. Различные виды плетения, плотность и цвет позволяют создавать многослойные композиции.',
    symbol: 'T',
    color: 'material-card--textile',
  },
  {
    id: 6,
    number: '06',
    title: 'Бумага',
    subtitle: 'Минимализм в деталях',
    description: 'Бумага остаётся важным материалом для графического дизайна и упаковки. Её плотность, фактура и способ обработки влияют на впечатление от готового продукта.',
    symbol: 'P',
    color: 'material-card--paper',
  },
];

const MaterialsPage = () => {
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  return (
    <section className="materials-page">
      <div className="materials-page__intro">
        <span className="materials-page__eyebrow">МАТЕРИАЛЫ · ФАКТУРЫ · ФОРМЫ</span>
        <h1>Красота в деталях</h1>
        <p>
          Материал задаёт характер проекта. Мы изучаем его свойства,
          фактуру и цвет, чтобы каждая деталь работала на общую идею.
        </p>
      </div>

      <div className="materials-page__grid">
        {materials.map((material) => (
          <button
            className="material-card"
            type="button"
            key={material.id}
            onClick={() => setSelectedMaterial(material)}
          >
            <div className={`material-card__visual ${material.color}`}>
              <span className="material-card__symbol">{material.symbol}</span>
              <span className="material-card__number">{material.number}</span>
              <span className="material-card__plus">+</span>
            </div>

            <div className="material-card__info">
              <h2>{material.title}</h2>
              <p>{material.subtitle}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedMaterial && (
        <div
          className="material-modal"
          onClick={() => setSelectedMaterial(null)}
        >
          <div
            className="material-modal__content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="material-modal__close"
              type="button"
              onClick={() => setSelectedMaterial(null)}
              aria-label="Закрыть окно"
            >
              ×
            </button>

            <span className="materials-page__eyebrow">
              МАТЕРИАЛ {selectedMaterial.number}
            </span>
            <h2>{selectedMaterial.title}</h2>
            <span className="material-modal__subtitle">
              {selectedMaterial.subtitle}
            </span>
            <p>{selectedMaterial.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default MaterialsPage;
