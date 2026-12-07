import { useSearchParams } from "react-router-dom";
import cvPl from "../data/cv.json";
import cvEnOverrides from "../data/cv.en.json";
import mojezdjecie from "../img/mojezdjecie.png";
import classes from "../styles/Portfolio.module.scss";

// Wersja ENG to polskie dane z podmienionymi polami z cv.en.json.
const CV = {
  pl: cvPl,
  en: { ...cvPl, ...cvEnOverrides },
};

const LABELS = {
  pl: {
    photoAlt: "Zdjęcie profilowe",
    personal: "Dane personalne",
    experience: "Doświadczenie",
    strengths: "Atuty",
    software: "Programy",
    objective: "Cel zawodowy",
    education: "Wykształcenie",
    skills: "Umiejętności",
    languages: "Znajomość języków",
    trainings: "Szkolenia",
    interests: "Zainteresowania",
    language: "Język CV",
    downloadPdf: "Pobierz CV (PDF)",
  },
  en: {
    photoAlt: "Profile photo",
    personal: "Personal details",
    experience: "Work experience",
    strengths: "Key strengths",
    software: "Software",
    objective: "Career objective",
    education: "Education",
    skills: "Skills & licences",
    languages: "Languages",
    trainings: "Training",
    interests: "Interests",
    language: "CV language",
    downloadPdf: "Download CV (PDF)",
  },
};

function Dots({ value, max = 5 }) {
  return (
    <span className={classes.dots}>
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={i < value ? classes.dotFilled : classes.dotEmpty}
        />
      ))}
    </span>
  );
}

function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const lang = searchParams.get("lang") === "en" ? "en" : "pl";
  const cv = CV[lang];
  const t = LABELS[lang];

  const setLang = (next) => {
    setSearchParams(next === "en" ? { lang: "en" } : {}, { replace: true });
  };

  // Okno druku przeglądarki ("Zapisz jako PDF"); tytuł strony staje się nazwą pliku.
  const downloadPdf = () => {
    const previousTitle = document.title;
    document.title = `CV_${cvPl.imie}_${cvPl.nazwisko}_${lang.toUpperCase()}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    window.addEventListener(
      "afterprint",
      () => {
        document.title = previousTitle;
      },
      { once: true },
    );
    window.print();
  };

  return (
    <div className={classes.page} lang={lang}>
      <div className={`no-print ${classes.toolbar}`}>
        <div
          className={classes.langSwitch}
          role="group"
          aria-label={t.language}
        >
          {["pl", "en"].map((code) => (
            <button
              key={code}
              type="button"
              className={classes.langButton}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code === "pl" ? "PL" : "ENG"}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`button-primary ${classes.pdfButton}`}
          onClick={downloadPdf}
        >
          {t.downloadPdf}
        </button>
      </div>

      <div className={classes.container}>
        <aside className={classes.sidebar}>
          <img src={mojezdjecie} alt={t.photoAlt} className={classes.photo} />

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.personal}</h2>
            <ul className={classes.plainList}>
              <li>
                <a href={`tel:${cv.telefon.replace(/\s/g, "")}`}>{cv.telefon}</a>
              </li>
              <li>
                <a href={`mailto:${cv.email}`}>{cv.email}</a>
              </li>
              <li>{cv.lokalizacja}</li>
              {cv.linki.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.etykieta}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.experience}</h2>
            {cv.doswiadczenie.map((exp) => (
              <div key={exp.id} className={classes.entry}>
                <p className={classes.entryDate}>{exp.okres}</p>
                <p className={classes.entryTitle}>{exp.firma}</p>
                <p className={classes.entrySub}>{exp.stanowisko}</p>
                {exp.wartosc && (
                  <p className={classes.entryValue}>{exp.wartosc}</p>
                )}
              </div>
            ))}
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.strengths}</h2>
            <ul className={classes.checkList}>
              {cv.atuty.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.languages}</h2>
            {cv.jezyki.map((j, i) => (
              <div key={i}>
                <div className={classes.rating}>
                  <span>
                    {j.jezyk} <em>({j.poziom})</em>
                  </span>
                  <Dots value={j.poziomLiczba} />
                </div>
                {j.uwaga && <p className={classes.note}>{j.uwaga}</p>}
              </div>
            ))}
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.software}</h2>
            {cv.programy.map((p, i) => (
              <div key={i} className={classes.rating}>
                <span>{p.nazwa}</span>
                <Dots value={p.poziom} />
              </div>
            ))}
          </section>
        </aside>

        <main className={classes.main}>
          <header className={`hero ${classes.hero}`}>
            <h1 className={classes.name}>
              {cv.imie} {cv.nazwisko}
            </h1>
            <p className={classes.headline}>{cv.naglowek}</p>
            <h3 className={classes.heroSubtitle}>{t.objective}</h3>
            <p className={classes.heroText}>{cv.opis}</p>
          </header>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.education}</h2>
            {cv.edukacja.map((e, i) => (
              <div key={i} className={classes.entry}>
                <p className={classes.entryDate}>{e.okres}</p>
                <p className={classes.entryTitle}>{e.uczelnia}</p>
                <p className={classes.entrySub}>{e.wydzial}</p>
                <p className={classes.entrySub}>{e.kierunek}</p>
              </div>
            ))}
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.skills}</h2>
            <ul className={classes.checkList}>
              {cv.uprawnienia.map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
            <p className={classes.note}>{cv.inneUmiejetnosci}</p>
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.trainings}</h2>
            {cv.szkolenia.map((s, i) => (
              <div key={i} className={classes.entry}>
                <p className={classes.entryDate}>{s.okres}</p>
                <p className={classes.entryTitle}>{s.nazwa}</p>
                <p className={classes.entrySub}>{s.organizator}</p>
              </div>
            ))}
          </section>

          <section className={classes.section}>
            <h2 className={classes.sectionTitle}>{t.interests}</h2>
            <ul className={classes.checkList}>
              {cv.hobby.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>

      <p className={classes.consent}>{cv.zgoda}</p>
    </div>
  );
}
export default Portfolio;
