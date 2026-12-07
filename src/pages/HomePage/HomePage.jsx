import React, { useState } from 'react';
import Hero from '../../components/Hero/Hero';
import Cards from '../../components/Cards/Cards';
import StageModal from '../../components/StageModal/StageModal';
import './HomePage.css';

const STAGES_DATA = [
  {
    id: 1,
    number: '01',
    title: 'Идея',
    description: 'Формируем концепцию и визуальный стиль проекта.',
  },
  {
    id: 2,
    number: '02',
    title: 'Подход',
    description: 'Проектируем понятный и эстетичный интерфейс.',
  },
  {
    id: 3,
    number: '03',
    title: 'Результат',
    description: 'Запускаем готовый продукт с вниманием к деталям.',
  },
];

const HomePage = ({ onOpenContact }) => {
  const [selectedStage, setSelectedStage] = useState(null);

  return (
    <div className="home-page">
      <Hero onLearnMore={onOpenContact} />
      <Cards stages={STAGES_DATA} onSelectStage={setSelectedStage} />
      <StageModal
        stage={selectedStage}
        onClose={() => setSelectedStage(null)}
      />
    </div>
  );
};

export default HomePage;