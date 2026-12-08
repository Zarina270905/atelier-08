
import './AboutPage.css';

const principles = [
  {
    number: '01',
    title: 'Внимание к деталям',
    description: 'Продумываем каждый элемент, чтобы все части проекта сочетались между собой.',
  },
  {
    number: '02',
    title: 'Простота решений',
    description: 'Не перегружаем дизайн лишними элементами и оставляем только самое важное.',
  },
  {
    number: '03',
    title: 'Индивидуальный подход',
    description: 'Для каждого проекта ищем собственную идею и визуальное направление.',
  },
];

const stages = [
  {
    number: '01',
    title: 'Знакомство',
    description: 'Обсуждаем задачу, цели и пожелания, определяем основные направления работы.',
  },
  {
    number: '02',
    title: 'Исследование',
    description: 'Изучаем референсы, подбираем материалы, цвета и формируем концепцию.',
  },
  {
    number: '03',
    title: 'Разработка',
    description: 'Работаем над композицией, деталями и визуальным оформлением проекта.',
  },
  {
    number: '04',
    title: 'Результат',
    description: 'Собираем все элементы в единую систему и готовим итоговый вариант.',
  },
];

const AboutPage = () => {
  return (
    <section className="about-page">
      <div className="about-page__hero">
        <div className="about-page__hero-content">
          <span className="about-page__eyebrow">НЕМНОГО О НАС</span>
          <h1>
            Создаём дизайн,
            <br />
            в котором есть смысл
          </h1>
          <p>
            Atelier 08 — творческая студия, которая объединяет
            эстетику, функциональность и внимание к деталям.
            Мы верим, что хороший дизайн должен быть не только
            красивым, но и понятным.
          </p>
        </div>

        <div className="about-page__hero-art">
          <div className="about-page__art-circle"></div>
          <div className="about-page__art-square"></div>
          <div className="about-page__art-line"></div>
          <span>ATELIER<br />08</span>
        </div>
      </div>

      <div className="about-page__section">
        <div className="about-page__section-heading">
          <span className="about-page__eyebrow">НАШ ПОДХОД</span>
          <h2>Принципы, которыми мы руководствуемся</h2>
        </div>

        <div className="about-page__principles">
          {principles.map((principle) => (
            <article className="about-principle" key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="about-page__process">
        <div className="about-page__section-heading">
          <span className="about-page__eyebrow">КАК МЫ РАБОТАЕМ</span>
          <h2>От первой идеи до готового проекта</h2>
          <p>
            Каждый проект проходит несколько последовательных этапов.
            Это помогает сохранить общую концепцию и не упустить важные детали.
          </p>
        </div>

        <div className="about-page__stages">
          {stages.map((stage) => (
            <article className="about-stage" key={stage.number}>
              <span className="about-stage__number">{stage.number}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="about-page__quote">
        <span>ATELIER 08</span>
        <p>«Хороший дизайн начинается с простой идеи и внимания к тому, что действительно важно».</p>
      </div>
    </section>
  );
};

export default AboutPage;
