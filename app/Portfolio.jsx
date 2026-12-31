// Composant serveur : aucun JavaScript propre à la page, tout est rendu à la construction.
import { content, profile } from './data/content'

const External = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
    {children}
  </a>
)

/* eslint-disable @next/next/no-img-element */
function Shot({ src, alt, url, eager }) {
  return (
    <figure className="frame">
      <figcaption aria-hidden="true">
        <i /><i /><i />
        <span>{url}</span>
      </figcaption>
      <img src={src} alt={alt} width="1200" height="750" loading={eager ? 'eager' : 'lazy'} />
    </figure>
  )
}

// Pas de capture d'un outil interne : un schéma de ce qui a été construit.
function Diagram({ labels }) {
  return (
    <figure className="diagram" aria-label={labels.join(', ')}>
      {labels.map((label) => <span key={label}>{label}</span>)}
    </figure>
  )
}

function Heading({ id, title }) {
  return (
    <div className="heading">
      <h2 id={`${id}-title`}>{title}</h2>
    </div>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="wrap" aria-labelledby={`${id}-title`}>
      <Heading id={id} title={title} />
      {children}
    </section>
  )
}

function Timeline({ title, items }) {
  return (
    <div>
      {title && <h3 className="column-title">{title}</h3>}
      <ol className="timeline">
        {items.map((item) => (
          <li key={item.title + item.org}>
            <p className="period">{item.period}</p>
            <h4>{item.title}</h4>
            <p className="org">{item.org}</p>
            {item.text && <p>{item.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

const host = (href) => new URL(href).host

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
  const diagram = locale === 'fr'
    ? ['Application mobile', 'API Node.js', 'PostgreSQL', 'Carte GPS', 'Alertes push']
    : ['Mobile app', 'Node.js API', 'PostgreSQL', 'GPS map', 'Push alerts']

  return (
    <div className="shell" lang={t.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#content">{t.skip}</a>

      <header className="topbar">
        <div className="wrap">
          <a className="brand" href="#top"><span>FH</span> {profile.name}</a>
          <nav aria-label="Sections">
            {['work', 'more', 'experience', 'skills', 'contact'].map((id) => (
              <a key={id} href={`#${id}`}>{t.nav[id]}</a>
            ))}
          </nav>
          <a className="lang" href={t.switchHref} hrefLang={locale === 'en' ? 'fr' : 'en'}>{locale === 'en' ? 'FR' : 'EN'}</a>
          <a className="button small" href={profile.cv} download>CV</a>
        </div>
      </header>

      <main id="content">
        <div className="hero" id="top">
          <div className="wrap">
            <div>
              <p className="badge"><i />{t.hero.badge}</p>
              <h1>
                <span className="who">{profile.name} · {t.role}</span>
                {t.hero.title[0]} {t.hero.title[1]} <em>{t.hero.title[2]}</em>
              </h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="cta">
                <a className="button" href="#work">{t.hero.primary}</a>
                <a className="button ghost" href={profile.cv} download>{t.cv}</a>
              </div>
              <ul className="social">
                <li><External href={profile.github}>GitHub</External></li>
                <li><External href={profile.linkedin}>LinkedIn</External></li>
                <li><a href={`mailto:${profile.email}`}>{t.email}</a></li>
              </ul>
            </div>
            <div className="portrait">
              <img src={profile.photo} alt={profile.name} width="320" height="320" />
              <p>{t.location}</p>
            </div>
          </div>
          <ul className="facts wrap">
            {t.hero.facts.map(([value, label]) => (
              <li key={label}><strong>{value}</strong><span>{label}</span></li>
            ))}
          </ul>
        </div>

        <Section id="about" title={t.nav.about}>
          <div className="about">
            <p className="headline">{t.headline}</p>
            <div>{t.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </Section>

        <Section id="work" title={t.nav.work}>
          {t.featured.map((project, index) => (
            <article className="case" key={project.name} style={{ '--tint': project.accent }}>
              <div className="case-top">
                <div className="case-intro">
                  <p className="count">0{index + 1}</p>
                  <h3>{project.name}</h3>
                  <p className="meta">{project.role}</p>
                  <p className="summary">{project.summary}</p>
                  {project.note && <p className="note">{project.note}</p>}
                  <ul className="stack">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  {project.href && (
                    <External className="visit" href={project.href}>{t.labels.visit} {host(project.href)} <span aria-hidden="true">↗</span></External>
                  )}
                </div>
                <div className="case-visual">
                  {project.image
                    ? <Shot src={project.image} alt={project.name} url={host(project.href)} eager={index === 0} />
                    : <Diagram labels={diagram} />}
                </div>
              </div>
              <dl>
                <div><dt>{t.labels.problem}</dt><dd>{project.problem}</dd></div>
                <div><dt>{t.labels.built}</dt><dd>{project.built}</dd></div>
                <div>
                  <dt>{t.labels.decisions}</dt>
                  <dd><ul>{project.decisions.map((d) => <li key={d}>{d}</li>)}</ul></dd>
                </div>
              </dl>
            </article>
          ))}
        </Section>

        <Section id="more" title={t.nav.more}>
          <ul className="grid">
            {t.more.map((project) => (
              <li key={project.name}>
                <External href={project.href}>
                  {project.image
                    ? <img className="thumb" src={project.image} alt="" width="1200" height="750" loading="lazy" />
                    : <span className="thumb cover" aria-hidden="true">{project.name === 'Kalam' ? 'كلام' : 'Canal+'}</span>}
                  <p className="meta">{project.kind}</p>
                  <h3>{project.name} <span aria-hidden="true">↗</span></h3>
                  <p>{project.text}</p>
                  <p className="meta">{project.stack}</p>
                </External>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title={t.nav.experience}>
          <div className="columns">
            <Timeline items={t.experience} />
            <Timeline title={t.educationTitle} items={t.education} />
          </div>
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

        <section id="contact" className="wrap" aria-labelledby="contact-title">
          <div className="contact">
            <h2 id="contact-title">{t.hero.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="cta">
              <a className="button" href={`mailto:${profile.email}`}>{profile.email}</a>
              <External className="button ghost" href={profile.whatsapp}>WhatsApp</External>
            </div>
            <p className="meta">{profile.phones.join(' · ')}</p>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <p>© {new Date().getFullYear()} {profile.name} · <a href="/cv/">{t.tools}</a></p>
      </footer>
    </div>
  )
}
