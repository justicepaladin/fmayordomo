import { Fragment } from 'react';
import ArgentinaFlag from './ArgentinaFlag';
import { ExternalIcon, LinkedInIcon, PipelineIcon, ServerIcon, ShieldIcon } from './Icons';
import { PROFILE, ROLES } from '../data/profile';
import './Portfolio.css';

const ROLE_ICONS = {
  security: ShieldIcon,
  devsecops: PipelineIcon,
  sysadmin: ServerIcon,
};

function Portfolio() {
  return (
    <div className="portfolio">
      <div className="portfolio__stripe" aria-hidden="true" />

      <main className="portfolio__main">
        <header className="hero">
          <p className="hero__origin">
            <ArgentinaFlag className="hero__flag" />
            <span>{PROFILE.location}</span>
          </p>

          <h1 className="hero__name">
            <span className="hero__title">{PROFILE.title}</span> {PROFILE.name}
          </h1>

          <p className="hero__headline">
            {PROFILE.headline.map((role, i) => (
              <Fragment key={role}>
                {i > 0 && (
                  <span className="hero__separator" aria-hidden="true">
                    |
                  </span>
                )}
                <span className="hero__role">{role}</span>
              </Fragment>
            ))}
          </p>

          <p className="hero__summary">{PROFILE.summary}</p>

          <a
            className="linkedin-button"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon className="linkedin-button__logo" />
            <span>Conectemos en LinkedIn</span>
            <ExternalIcon className="linkedin-button__arrow" />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </a>
        </header>

        <section className="roles" aria-labelledby="roles-heading">
          <h2 id="roles-heading" className="roles__heading">
            Roles y habilidades
          </h2>

          <div className="roles__grid">
            {ROLES.map((role) => {
              const Icon = ROLE_ICONS[role.id];
              return (
                <article key={role.id} className="role-card">
                  <div className="role-card__icon">
                    <Icon />
                  </div>
                  <h3 className="role-card__title">{role.title}</h3>
                  <p className="role-card__focus">{role.focus}</p>
                  <p className="role-card__description">{role.description}</p>
                  <ul className="role-card__skills" aria-label={`Skills de ${role.title}`}>
                    {role.skills.map((skill) => (
                      <li key={skill} className="skill">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="portfolio__footer">
        © {new Date().getFullYear()} {PROFILE.name}
      </footer>
    </div>
  );
}

export default Portfolio;
