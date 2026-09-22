import { ArrowDownToLine, ArrowRight, ArrowUpRight, GitCommitHorizontal, MapPin } from "lucide-react";
import { CountUp, SkillExplorer } from "./CareerControls";
import { commits, notes, roles } from "./content";
import styles from "./Career.module.css";

export function About() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className={styles.aboutGrid}>
          <figure className={styles.portraitBlock}>
            <div className={styles.portraitFrame}>
              <img src="/portrait.webp" width={600} height={800} loading="lazy" decoding="async" alt="Portrait of Ikhlas Qassimi" />
            </div>
            <figcaption><span>Ikhlas Qassimi</span><span><MapPin size={13} aria-hidden="true" />Casablanca, Morocco</span></figcaption>
          </figure>
          <div className={styles.aboutText}>
            <p className={styles.kicker}>About</p>
            <h2 className={styles.heading} id="about-title">How I work<span>.</span></h2>
            <p className={styles.introText}>At Oracle, I build the backend services behind agricultural forecasting and crop-health analysis.</p>
            <p className={styles.bodyText}>I like problems where a technical choice has a measurable consequence. In an AI workflow, I start by asking which decisions need a model’s judgment and which steps I can make predictable in code.</p>
            <p className={styles.bodyText}>I’m based in Casablanca and open to UK opportunities in backend engineering and applied AI.</p>
            <a href="/ikhlas-qassimi-resume.pdf" download className={styles.resumeLink}><ArrowDownToLine size={16} aria-hidden="true" />Download résumé <span>PDF</span></a>
          </div>
        </div>
        <dl className={styles.outcomes} aria-label="Selected outcomes at Oracle">
          <div>
            <dt>Inference cost</dt>
            <dd><strong>≈<CountUp value={35} />%</strong><p>Lower inference costs after moving repetitive agent steps into deterministic workflows.</p></dd>
          </div>
          <div>
            <dt>Regional data ingestion</dt>
            <dd><strong>24<span className={styles.unit}>h</span> <ArrowRight aria-label="to" /> ≈<CountUp value={10} /><span className={styles.unit}>min</span></strong><p>Load time for regional agricultural data in an automated ingestion experiment.</p></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className={styles.section} aria-labelledby="expertise-title">
      <div className="wrap">
        <h2 id="expertise-title" className={styles.heading}>Technical expertise<span>.</span></h2>
        <SkillExplorer />
      </div>
    </section>
  );
}

// Add a certification only after its title, issuer, and credential URL have been supplied.
const certifications: { title: string; issuer: string; href: string }[] = [];

export function Experience() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className="wrap">
        <div className={styles.experienceHead}>
          <h2 className={styles.heading} id="experience-title">Experience<span>.</span></h2>
          <div className={styles.employer}><span aria-hidden="true" className={styles.oracleLogo} />Oracle</div>
        </div>
        <ol className={styles.timeline}>
          {roles.map(role => <li key={role.title}>
            <div className={styles.date}>{role.dates}</div>
            <div className={styles.role}>
              <h3>{role.title}</h3><p>{role.description}</p><div className={styles.methods}>{role.tools}</div>
            </div>
          </li>)}
        </ol>
        <div className={styles.education}>
          <h3>Education</h3>
          <div>
            <div className={styles.degree}><div><h4>Master’s in Software Engineering</h4><p>Université Mohammed Premier</p></div><span className={styles.years}>2022–2024</span></div>
            <div className={styles.degree}><div><h4>Bachelor’s in Mathematics and Computer Science</h4><p>Université Mohammed Premier</p></div><span className={styles.years}>2019–2022</span></div>
            <div className={styles.credentials}>
              <h4>Certifications</h4>
              {certifications.length ? <ul>{certifications.map(c => <li key={c.href}><a href={c.href}>{c.title} · {c.issuer}</a></li>)}</ul> : <p>No credentials listed.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Notes() {
  return (
    <section id="writing" className={styles.section} aria-labelledby="writing-title">
      <div className="wrap">
        <h2 className={styles.heading} id="writing-title">Engineering notes<span>.</span></h2>
        <div className={styles.notesGrid}>
          {notes.map(note => <a className={styles.note} href={note.href} key={note.source}>
            <div className={styles.noteMeta}><span>{note.source}</span><ArrowUpRight size={19} aria-hidden="true" /></div>
            <h3>{note.title}</h3><p>{note.summary}</p>
          </a>)}
        </div>
        <div className={styles.activity}>
          <div><h3>Public contributions</h3><p>Selected GitHub commits · 1 Dec 2026</p></div>
          <ul>{commits.map(commit => <li key={commit.sha}><a href={commit.href}>
            <GitCommitHorizontal size={19} aria-hidden="true" /><span>{commit.title}</span><code>{commit.sha}</code>
          </a></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
