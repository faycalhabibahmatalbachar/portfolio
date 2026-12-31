// Composant serveur : aucun JavaScript propre à la page, tout est rendu à la construction.
import { content, profile } from './data/content'

const External = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
    {children}
  </a>
)

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.title + item.org}>
          <p className="period">{item.period}</p>
          <div>
            <h3>{item.title}</h3>
            <p className="org">{item.org}</p>
            {item.text && <p>{item.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Portfolio({ locale }) {
  const t = content[locale]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: profile.url,
    jobTitle: t.role,
    address: { '@type': 'PostalAddress', addressLocality: "N'Djamena", addressCountry: 'TD' },
    sameAs: [profile.github, profile.linkedin],
  }

  return (
    <div className="shell" lang={t.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#content">{t.skip}</a>

      <header className="side">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="photo" src={profile.photo} alt={profile.name} width="96" height="96" />
          <h1>{profile.name}</h1>
          <p className="role">{t.role}</p>
          <p className="where">{t.location}</p>
          <nav aria-label="Sections">
            <ul>
              {Object.entries(t.nav).map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="actions">
          <a className="button" href={profile.cv} download>{t.cv}</a>
          <ul className="links">
            <li><External href={profile.github}>GitHub</External></li>
            <li><External href={profile.linkedin}>LinkedIn</External></li>
            <li><a href={`mailto:${profile.email}`}>{t.email}</a></li>
            <li><a href={t.switchHref} hrefLang={locale === 'en' ? 'fr' : 'en'}>{t.switchLabel}</a></li>
          </ul>
        </div>
      </header>

      <main id="content">
        <Section id="about" title={t.nav.about}>
          <p className="headline">{t.headline}</p>
          {t.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Section>

        <Section id="work" title={t.nav.work}>
          {t.featured.map((project) => (
            <article className="case" key={project.name}>
              <div className="case-head">
                <h3>{project.href ? <External href={project.href}>{project.name} <span aria-hidden="true">↗</span></External> : project.name}</h3>
                <p className="meta">{project.role}</p>
              </div>
              <p className="summary">{project.summary}</p>
              <dl>
                <dt>{t.labels.problem}</dt>
                <dd>{project.problem}</dd>
                <dt>{t.labels.built}</dt>
                <dd>{project.built}</dd>
                <dt>{t.labels.decisions}</dt>
                <dd>
                  <ul>{project.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
                </dd>
              </dl>
              {project.note && <p className="note">{project.note}</p>}
              <ul className="stack">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
          ))}
        </Section>

        <Section id="more" title={t.nav.more}>
          <ul className="grid">
            {t.more.map((project) => (
              <li key={project.name}>
                <p className="meta">{project.kind}</p>
                <h3><External href={project.href}>{project.name} <span aria-hidden="true">↗</span></External></h3>
                <p>{project.text}</p>
                <p className="meta">{project.stack}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title={t.nav.experience}>
          <Timeline items={t.experience} />
          <h2 className="sub">{t.educationTitle}</h2>
          <Timeline items={t.education} />
        </Section>

        <Section id="skills" title={t.nav.skills}>
          <dl className="skills">
            {t.skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title={t.nav.contact}>
          <p className="headline">{t.contactText}</p>
          <p className="contact-links">
            <a className="button" href={`mailto:${profile.email}`}>{profile.email}</a>
            <External className="button ghost" href={profile.whatsapp}>WhatsApp</External>
          </p>
          <p className="meta">{profile.phones.join(' · ')}</p>
        </Section>

        <footer>
          <p>© {new Date().getFullYear()} {profile.name} · <a href="/cv/">{t.tools}</a></p>
        </footer>
      </main>
    </div>
  )
}
