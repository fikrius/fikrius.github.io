"use client";

import { Loom } from "./Loom";
import { QueueDemo } from "./QueueDemo";
import { useLang } from "./useLang";
import { courses, profile, projects, shelf, toolkit } from "@/lib/content";
import { copy, type Lang } from "@/lib/copy";

type Photo = "portrait" | "press" | "badge" | "lecture" | "team" | "books" | "football";
type Props = { photos: Record<Photo, string>; cv: string };

const languages: { code: Lang; name: string }[] = [
  { code: "en", name: "English" },
  { code: "id", name: "Bahasa Indonesia" },
];

export function Journey({ photos, cv }: Props) {
  const [lang, setLang] = useLang();
  const t = copy[lang];

  const nav = [
    ["#study", "2016"],
    ["#freelance", "2019"],
    ["#k24klik", "2021"],
    ["#akhdani", "2026"],
    ["#reading", t.offWork],
    ["#contact", t.contactNav],
  ];

  const cvLink = (
    <a className="button" href={cv} download>
      {t.cv}
    </a>
  );

  return (
    <Loom>
      <header className="top">
        <a className="home" href="#top">
          {profile.name}
        </a>
        <nav aria-label={t.chapters}>
          {nav.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="lang" role="group" aria-label={t.language}>
          {languages.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              aria-label={l.name}
              aria-pressed={lang === l.code}
              onClick={() => lang !== l.code && setLang(l.code)}
            >
              {l.code.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section className="hero" id="top" data-cloth="hero">
          <h1>
            Fikri <br />
            Ahmadi
          </h1>
          <div className="plate portrait">
            <img src={photos.portrait} alt={t.portraitAlt} fetchPriority="high" />
          </div>
          <p className="lead">{t.lead}</p>
          <div className="offer">
            {cvLink}
            <p>{t.open}</p>
          </div>
          <p className="note">{t.note}</p>
        </section>

        <section className="chapter" id="study" data-cloth="study">
          <h2>
            <span className="year">2016</span>
            <span>{t.study.title}</span>
          </h2>
          <p className="when">{t.study.when}</p>
          <p>{t.study.body}</p>
        </section>

        <section className="chapter" id="press" data-cloth="press">
          <h2 className="word">{t.press.title}</h2>
          <p>
            {t.press.body} <a href={profile.press}>lpmprofesi.id</a>.
          </p>
          <div className="plate press">
            <img src={photos.press} alt={t.press.alt} loading="lazy" />
          </div>
        </section>

        <section className="chapter" id="freelance" data-cloth="freelance">
          <h2>
            <span className="year">2019</span>
            <span>{t.freelance.title}</span>
          </h2>
          <p className="when">{t.freelance.when}</p>
          <p>{t.freelance.body}</p>
          <ul>
            {t.freelance.list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="chapter" id="k24klik" data-cloth="k24">
          <h2>
            <span className="year">2021</span>
            <span>{t.k24.title}</span>
          </h2>
          <p className="when">{t.k24.when}</p>
          <p>{t.k24.body}</p>
          <div className="pass">
            <img src={photos.badge} width={780} height={1400} alt={t.k24.badgeAlt} loading="lazy" />
          </div>

          <h3>{t.k24.queueTitle}</h3>
          <p>{t.k24.queueBody}</p>
          <QueueDemo t={t.demo} />

          <h3>{t.k24.payTitle}</h3>
          <p>{t.k24.payBody}</p>

          <h3>{t.k24.safeTitle}</h3>
          <ul>
            {t.k24.safeList.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="chapter" id="lecture" data-cloth="lecture">
          <h2>
            <span className="year">2022</span>
            <span>{t.lecture.title}</span>
          </h2>
          <p>{t.lecture.body}</p>
          <p>
            <a className="button" href={profile.lecture} target="_blank" rel="noopener noreferrer">
              {t.lecture.watch}
            </a>
          </p>
          <div className="plate talk">
            <img src={photos.lecture} alt={t.lecture.alt} loading="lazy" />
          </div>
        </section>

        <section className="chapter" id="team" data-cloth="team">
          <h2 className="word">{t.team.title}</h2>
          <p>{t.team.body}</p>
          <div className="plate team">
            <img src={photos.team} alt={t.team.alt} loading="lazy" />
          </div>
        </section>

        <section className="chapter" id="akhdani" data-cloth="akhdani">
          <h2>
            <span className="year">2026</span>
            <span>{t.akhdani.title}</span>
          </h2>
          <p className="when">{t.akhdani.when}</p>
          <p>{t.akhdani.body}</p>
          <dl>
            {projects.map((p) => (
              <div key={p.name}>
                <dt>{p.name}</dt>
                <dd>{p.client}</dd>
              </div>
            ))}
          </dl>
          <p>{t.akhdani.more}</p>
        </section>

        <section className="chapter" id="toolkit" data-cloth="all">
          <h2>
            <span>{t.tools.title}</span>
          </h2>
          <dl>
            {toolkit.map((items, i) => (
              <div key={items}>
                <dt>{t.tools.areas[i]}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
          <h3>{t.tools.courses}</h3>
          <ul>
            {courses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="chapter" id="reading" data-cloth="reading">
          <h2 className="word">{t.reading.title}</h2>
          <p>{t.reading.body}</p>
          <img className="wide" src={photos.books} width={1600} height={960} alt={t.reading.alt} loading="lazy" />
          <dl className="shelf">
            {shelf.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.by.join(` ${t.reading.and} `)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="chapter" id="football" data-cloth="football">
          <h2 className="word">{t.football.title}</h2>
          <p>{t.football.body}</p>
          <div className="plate pitch">
            <img src={photos.football} alt={t.football.alt} loading="lazy" />
          </div>
        </section>

        <section className="chapter contact" id="contact" data-cloth="all">
          <h2>
            <span>{t.contact.title}</span>
          </h2>
          <p>{t.contact.open}</p>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p className="links">
            {cvLink}
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </p>
          <p className="when">{t.contact.speak}</p>
        </section>
      </main>
    </Loom>
  );
}
