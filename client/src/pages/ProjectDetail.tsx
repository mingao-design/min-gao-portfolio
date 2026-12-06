/** 展览档案室设计提醒：案例页以 MG 脊柱、文件状态、感官研究和非对称 Plate 构成连续的项目阅览路径。 */
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useRoute } from "wouter";
import { originalPages, projects } from "@/data/portfolio";
import { projectResearch } from "@/data/projectResearch";
import { useLanguage } from "@/contexts/LanguageContext";

const copy = {
  fr: {
    back: "Retour à l’index",
    context: "Contexte",
    approach: "Démarche",
    outcome: "Proposition",
    original: "Pages originales",
    monograph: "Planche monographique",
    posters: "Affiches originales",
    sequenceKicker: "Matières & détails",
    sequenceTitle: "Hiérarchie d’assemblage",
    specsTitle: "Indice constructif",
    next: "Projet suivant",
    role: "Rôle",
    place: "Lieu",
    year: "Année",
  },
  en: {
    back: "Back to index",
    context: "Context",
    approach: "Approach",
    outcome: "Proposal",
    original: "Original pages",
    monograph: "Monograph plate",
    posters: "Original posters",
    sequenceKicker: "Materials & details",
    sequenceTitle: "Detail hierarchy",
    specsTitle: "Constructive index",
    next: "Next project",
    role: "Role",
    place: "Place",
    year: "Year",
  },
};

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const { language } = useLanguage();
  const t = copy[language];
  const project = projects.find((item) => item.slug === params?.slug);
  if (!project)
    return (
      <main className="not-found">
        <h1>404</h1>
        <Link href="/projects">{t.back}</Link>
      </main>
    );

  const local = project[language];
  const totalCount = String(projects.length).padStart(2, "0");
  const current = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(current + 1) % projects.length];
  const evidence =
    project.evidence ??
    project.pages.map((page) => ({
      src: originalPages[page - 1],
      label: `PAGE ${String(page).padStart(2, "0")} / 27`,
    }));
  const research = projectResearch[project.slug]?.[language];
  const curated = project.curatedDetails;
  const liveSite =
    project.slug === "co-memoration"
      ? "https://mingao-design.github.io/-les-Tanneries-d-Amilly/"
      : null;

  return (
    <main
      className={`project-detail${project.posterProject ? " project-detail--poster" : ""}${project.coverPhoto ? " project-detail--photo" : ""}${curated ? " project-detail--curated" : ""}${liveSite ? " project-detail--live" : ""}`}
    >
      <aside className="project-spine" aria-hidden="true">
        <i />
        <span>
          {project.category.toUpperCase()} / {project.id}
        </span>
        <em>MIN GAO</em>
        <b>2024—2026</b>
      </aside>

      <section className="detail-intro">
        <Link href="/projects" className="back-link">
          <ArrowLeft size={15} />
          {t.back}
        </Link>
        <div className="detail-title">
          <div className="detail-code">
            <span>
              {project.id} / {project.category.toUpperCase()}
            </span>
            <i className="mg-seal" aria-hidden="true" />
          </div>
          <div className="project-classification">
            <span>
              FILE / {project.id}—{totalCount}
            </span>
            <span>STATUS / ARCHIVED</span>
            <span>AUTHOR / MIN GAO</span>
          </div>
          <h1>{local.title}</h1>
          <p>{local.subtitle}</p>
        </div>
        <div className="detail-facts">
          <div>
            <span>{t.role}</span>
            <strong>{local.role}</strong>
          </div>
          <div>
            <span>{t.place}</span>
            <strong>{local.location}</strong>
          </div>
          <div>
            <span>{t.year}</span>
            <strong>{local.year}</strong>
          </div>
        </div>
      </section>

      <figure className="detail-cover">
        <span className="cover-plate-label">PLATE / {project.id}—01</span>
        <img
          src={project.image}
          alt={`${local.title} — ${local.subtitle}`}
        />
        <figcaption>
          <i />
          {local.summary}
        </figcaption>
      </figure>

      <section className="case-study">
        <div className="case-rail">
          <span>MG / {project.id}</span>
          <i />
        </div>
        <div className="case-copy">
          <article>
            <span>01</span>
            <h2>{t.context}</h2>
            <p>{local.context}</p>
          </article>
          <article>
            <span>02</span>
            <h2>{t.approach}</h2>
            <p>{local.approach}</p>
          </article>
          <article>
            <span>03</span>
            <h2>{t.outcome}</h2>
            <p>{local.outcome}</p>
          </article>
        </div>
      </section>

      {curated && (
        <section className="curated-hierarchy">
          <div className="section-title-row">
            <div>
              <p className="kicker">
                <i />
                {t.sequenceKicker}
              </p>
              <h2>{t.sequenceTitle}</h2>
            </div>
            <span>02 / HIÉRARCHIE &amp; MATIÈRES</span>
          </div>

          <div className="curated-stage">
            <figure className={`curated-plate curated-plate--primary${curated.primary.contain ? " curated-plate--contain" : ""}`}>
              <div className="curated-frame">
                <img src={curated.primary.src} alt={curated.primary.code} />
              </div>
              <figcaption>
                <span>01 · {curated.primary.code}</span>
                <p>
                  {language === "fr"
                    ? curated.primary.captionFr
                    : curated.primary.captionEn}
                </p>
              </figcaption>
            </figure>

            <div className="curated-side">
              <figure className={`curated-plate curated-plate--secondary${curated.secondary.contain ? " curated-plate--contain" : ""}`}>
                <div className="curated-frame">
                  <img src={curated.secondary.src} alt={curated.secondary.code} />
                </div>
                <figcaption>
                  <span>02 · {curated.secondary.code}</span>
                  <p>
                    {language === "fr"
                      ? curated.secondary.captionFr
                      : curated.secondary.captionEn}
                  </p>
                </figcaption>
              </figure>

              <div className="curated-specs">
                <span className="curated-specs-head">{t.specsTitle}</span>
                <dl>
                  {(language === "fr" ? curated.specsFr : curated.specsEn).map(
                    (row) => (
                      <div key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    )
                  )}
                </dl>
              </div>
            </div>
          </div>
        </section>
      )}

      {liveSite && (
        <section className="live-project">
          <div className="section-title-row">
            <div>
              <p className="kicker">
                <i />
                {language === "fr" ? "Expérience en ligne" : "Live experience"}
              </p>
              <h2>
                {language === "fr"
                  ? "Livre d’or — Co-Mémoration"
                  : "Guestbook — Co-Memoration"}
              </h2>
            </div>
            <span>INTERACTIVE SITE / EMBEDDED</span>
          </div>
          <div className="live-project-frame">
            <iframe
              src={liveSite}
              title={
                language === "fr"
                  ? "Site interactif Co-Mémoration"
                  : "Co-Memoration interactive website"
              }
              loading="lazy"
            />
          </div>
        </section>
      )}

      {research && (
        <section className="project-research">
          <div className="project-research-head">
            <span>{research.label}</span>
            <p>{research.question}</p>
            <small>{research.note}</small>
          </div>
          <div className="project-research-methods">
            {research.methods.map((method) => (
              <article key={method.id}>
                <span>{method.id}</span>
                <h2>{method.title}</h2>
                <p>{method.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="original-pages">
        <div className="section-title-row">
          <div>
            <p className="kicker">
              <i />
              {project.posterProject
                ? t.posters
                : curated
                  ? t.monograph
                  : t.original}
            </p>
            <h2>{local.title}</h2>
          </div>
          <span>
            {project.posterProject
              ? "03 / POSTERS"
              : curated
                ? "PLANCHE A4 · ÉDITION IVOIRE"
                : project.pages.map((page) => String(page).padStart(2, "0")).join(" · ")}
          </span>
        </div>
        <div
          className={`page-evidence page-evidence--${evidence.length}${project.posterProject ? " poster-evidence" : ""}${curated ? " monograph-evidence" : ""}`}
        >
          {evidence.map((plate, index) => (
            <figure className="evidence-plate" key={plate.src}>
              <img
                src={plate.src}
                alt={`${local.title}, ${plate.label}`}
                loading="eager"
                decoding="async"
              />
              <figcaption>
                <span>PLATE {String(index + 1).padStart(2, "0")}</span>
                <span>{plate.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="next-project">
        <div className="next-archive-meta">
          <i className="mg-seal" aria-hidden="true" />
          <span>
            CATALOGUE BACK / FILE {next.id}—{totalCount}
          </span>
          <small>STATUS / OPEN · MIN GAO ARCHIVE</small>
        </div>
        <Link href={`/projects/${next.slug}`}>
          <strong>{next[language].title}</strong>
          <ArrowUpRight size={24} />
        </Link>
      </section>
    </main>
  );
}
