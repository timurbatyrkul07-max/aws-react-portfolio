import { useEffect, useState } from 'react'
import './App.css'

const translations = {
  ru: {
    htmlLang: 'ru',
    languageLabel: 'Язык',
    heroEyebrow: 'Junior Cloud Portfolio Project',
    heroTitle: 'Привет, я создаю AWS portfolio project и учусь деплоить React-сайт в облако.',
    heroLead:
      'Этот сайт станет моим учебным проектом: сначала локальная разработка, потом деплой в S3, затем CloudFront, домен и HTTPS.',
    planButton: 'Посмотреть план',
    contactButton: 'Контакты',
    aboutLabel: 'О проекте',
    aboutTitle: 'Что здесь происходит',
    aboutText:
      'Я учусь собирать современный frontend-проект и публиковать его в AWS как статический сайт. Цель этого портфолио не просто запустить страницу, а понять весь путь: build, storage, CDN, DNS и HTTPS.',
    stagesLabel: 'Этапы',
    stagesTitle: 'Из чего состоит этот portfolio project',
    skillsLabel: 'Навыки',
    skillsTitle: 'Что я использую в этом проекте',
    contactLabel: 'Контакты',
    contactTitle: 'Здесь позже можно добавить реальные ссылки',
    contactEmail: 'Email: yourname@example.com',
    contactGithub: 'GitHub: github.com/yourname',
    contactLinkedIn: 'LinkedIn: linkedin.com/in/yourname',
    projects: [
      {
        title: 'Frontend',
        description: 'React + Vite приложение с чистой структурой и быстрой сборкой.',
      },
      {
        title: 'Deployment',
        description: 'Готовая production-сборка, которую мы позже загрузим в Amazon S3.',
      },
      {
        title: 'Cloud Delivery',
        description: 'Следующим этапом подключим CloudFront, чтобы сайт открывался быстрее и профессиональнее.',
      },
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'AWS Basics'],
  },
  en: {
    htmlLang: 'en',
    languageLabel: 'Language',
    heroEyebrow: 'Junior Cloud Portfolio Project',
    heroTitle: 'Hi, I am building a React portfolio and learning how to deploy it to AWS.',
    heroLead:
      'This website is my learning project: first local development, then deployment to S3, then CloudFront, a custom domain, and HTTPS.',
    planButton: 'View the plan',
    contactButton: 'Contact',
    aboutLabel: 'About',
    aboutTitle: 'What is happening here',
    aboutText:
      'I am learning how to build a modern frontend project and publish it to AWS as a static website. The goal of this portfolio is not only to launch a page, but to understand the whole path: build, storage, CDN, DNS, and HTTPS.',
    stagesLabel: 'Stages',
    stagesTitle: 'What this portfolio project includes',
    skillsLabel: 'Skills',
    skillsTitle: 'What I use in this project',
    contactLabel: 'Contact',
    contactTitle: 'Real links can be added here later',
    contactEmail: 'Email: yourname@example.com',
    contactGithub: 'GitHub: github.com/yourname',
    contactLinkedIn: 'LinkedIn: linkedin.com/in/yourname',
    projects: [
      {
        title: 'Frontend',
        description: 'A React + Vite application with a clean structure and fast builds.',
      },
      {
        title: 'Deployment',
        description: 'A production build that we will later upload to Amazon S3.',
      },
      {
        title: 'Cloud Delivery',
        description: 'Next we will connect CloudFront so the site loads faster and feels more professional.',
      },
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'AWS Basics'],
  },
  tr: {
    htmlLang: 'tr',
    languageLabel: 'Dil',
    heroEyebrow: 'Junior Cloud Portfolio Project',
    heroTitle: "Merhaba, bir React portfolyosu oluşturuyorum ve bunu AWS'e deploy etmeyi öğreniyorum.",
    heroLead:
      "Bu site benim öğrenme projem olacak: önce yerel geliştirme, sonra S3'e deploy, ardından CloudFront, domain ve HTTPS.",
    planButton: 'Plani gor',
    contactButton: 'Iletisim',
    aboutLabel: 'Proje Hakkinda',
    aboutTitle: 'Burada neler oluyor',
    aboutText:
      "Modern bir frontend projesi olusturmayi ve onu AWS'te statik bir site olarak yayinlamayi ogreniyorum. Bu portfolyonun amaci sadece bir sayfa yayinlamak degil; build, storage, CDN, DNS ve HTTPS surecinin tamamini anlamak.",
    stagesLabel: 'Asamalar',
    stagesTitle: 'Bu portfolio project neler iceriyor',
    skillsLabel: 'Yetenekler',
    skillsTitle: 'Bu projede neler kullaniyorum',
    contactLabel: 'Iletisim',
    contactTitle: 'Buraya daha sonra gercek linkler eklenebilir',
    contactEmail: 'Email: yourname@example.com',
    contactGithub: 'GitHub: github.com/yourname',
    contactLinkedIn: 'LinkedIn: linkedin.com/in/yourname',
    projects: [
      {
        title: 'Frontend',
        description: 'Temiz yapiya ve hizli build surecine sahip bir React + Vite uygulamasi.',
      },
      {
        title: 'Deployment',
        description: "Daha sonra Amazon S3'e yukleyecegimiz production build ciktilari.",
      },
      {
        title: 'Cloud Delivery',
        description: 'Sonraki adimda siteyi daha hizli ve daha profesyonel gostermek icin CloudFront baglayacagiz.',
      },
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'AWS Basics'],
  },
}

const languageOptions = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'tr', label: 'TR' },
]

function App() {
  const [language, setLanguage] = useState('ru')
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
  }, [t.htmlLang])

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-top">
          <p className="eyebrow">{t.heroEyebrow}</p>
          <div className="language-switcher" aria-label={t.languageLabel}>
            {languageOptions.map((option) => (
              <button
                key={option.code}
                type="button"
                className={`lang-button ${language === option.code ? 'active' : ''}`}
                onClick={() => setLanguage(option.code)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <h1>{t.heroTitle}</h1>
        <p className="lead">{t.heroLead}</p>
        <div className="actions">
          <a href="#projects" className="button primary">
            {t.planButton}
          </a>
          <a href="#contact" className="button secondary">
            {t.contactButton}
          </a>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <p className="section-label">{t.aboutLabel}</p>
          <h2>{t.aboutTitle}</h2>
        </div>
        <div className="about-card">
          <p>{t.aboutText}</p>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="section-label">{t.stagesLabel}</p>
          <h2>{t.stagesTitle}</h2>
        </div>
        <div className="card-grid">
          {t.projects.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="section-label">{t.skillsLabel}</p>
          <h2>{t.skillsTitle}</h2>
        </div>
        <div className="skill-list">
          {t.skills.map((skill) => (
            <span className="skill-pill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <p className="section-label">{t.contactLabel}</p>
          <h2>{t.contactTitle}</h2>
        </div>
        <div className="contact-card">
          <p>{t.contactEmail}</p>
          <p>{t.contactGithub}</p>
          <p>{t.contactLinkedIn}</p>
        </div>
      </section>
    </main>
  )
}

export default App
