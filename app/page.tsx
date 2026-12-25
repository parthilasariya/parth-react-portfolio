import Image from "next/image";
import GuidedContact from "@/components/GuidedContact";
import ThemeToggle from "@/components/ThemeToggle";
import {
  awards,
  certifications,
  codeProjects,
  education,
  email,
  experience,
  site,
  skills,
  tickets,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap">
          <a className="site-name" href="#top">{site.name}</a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main">
        <section className="wrap hero" id="top">
          <div className="hero-text">
            <h1>I’m Parth, a <span className="nowrap">full-stack</span> web developer.</h1>
            <p>
              I turn complicated back-office processes into simple web apps with PHP, Laravel, Python
              and MySQL.
            </p>
            <p className="hero-next">Building toward AI engineering</p>
            <div className="hero-actions">
              <a className="button" href="#contact">Get in touch</a>
              <a href={site.linkedin}>LinkedIn</a>
              <a href={site.github}>GitHub</a>
            </div>
          </div>
          <div className="portrait">
            <Image src="/images/parth.webp" width={960} height={873} alt="Parth Ilasariya, smiling, in a brown sweater" priority />
          </div>
        </section>

        <section className="wrap section" id="work">
          <div className="section-head">
            <h2>Selected work</h2>
            <p className="built-at">Built at Rogers</p>
            <p>
              Tech support taught me to find the real problem before fixing it. That habit is useful
              when the code is older than the documentation.
            </p>
          </div>
          <div className="tickets">
            {tickets.map((ticket) => (
              <article className="ticket" key={ticket.title} data-status={ticket.status}>
                <p className="status">{ticket.status}</p>
                <div className="ticket-body">
                  <h3>{ticket.title}</h3>
                  <dl>
                    {ticket.rows.map((row) => (
                      <div key={row.term}>
                        <dt>{row.term}</dt>
                        <dd>{row.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="experience">
          <div className="section-head">
            <h2>Experience</h2>
          </div>
          {experience.map((job) => (
            <div className="job" key={job.company}>
              <h3>{job.company}</h3>
              <ol>
                {job.roles.map((role) => (
                  <li key={role.dates}>
                    <h4>{role.title}</h4>
                    <p className="meta">{role.dates}, {role.place}</p>
                    <ul>
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <section className="wrap section background" aria-label="Skills and education">
          <div>
            <h2>Skills</h2>
            {skills.map((skill) => (
              <div className="skill" key={skill.group}>
                <h3>{skill.group}</h3>
                <p>{skill.items.join(", ")}</p>
              </div>
            ))}
            <div className="skill">
              <h3>Certifications</h3>
              <ul>
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h2>Education</h2>
            {education.map((item) => (
              <div className="skill" key={item.school}>
                <h3>{item.school}</h3>
                <p>{item.award}</p>
                <p className="meta">{item.dates}</p>
              </div>
            ))}
            <div className="skill">
              <h3>Awards</h3>
              <ul>
                {awards.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap section" id="projects">
          <div className="section-head">
            <h2>Projects outside work</h2>
          </div>
          <ul className="code-projects">
            {codeProjects.map((project) => (
              <li key={project.name}>
                <h3><a href={project.href}>{project.name}</a></h3>
                <p>{project.detail}</p>
                <p className="meta">{project.stack}</p>
              </li>
            ))}
          </ul>
          <div className="design-projects">
            <figure>
              <Image src="/images/dropme.webp" width={960} height={742} alt="DropMe home page with a form to find a ride" />
              <figcaption>
                <h3><a href="https://github.com/parthilasariya/DropMe">DropMe</a></h3>
                <p>
                  My George Brown capstone: a prototype and proposal for city-to-city carpooling on a
                  blockchain.
                </p>
              </figcaption>
            </figure>
            <figure>
              <Image src="/images/arch.webp" width={960} height={639} alt="Arch Interior Design home page with a sofa and the words Design your dream house" />
              <figcaption>
                <h3>Arch Interior Design</h3>
                <p>A website design for an interior design store.</p>
              </figcaption>
            </figure>
            <figure>
              <Image src="/images/tinpets.webp" width={960} height={576} alt="TinPets landing page" />
              <figcaption>
                <h3><a href="https://parthilasariya.github.io/tinpets/">TinPets</a></h3>
                <p>A landing page for a platform where pets meet, in HTML and CSS.</p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div>
              <h2>Get in touch</h2>
              <p>
                This works like the guided workflows I build: each answer decides the next question.
                Two taps and your email is started.
              </p>
              <p>Prefer to write it yourself?</p>
              <a className="button email-button" href={`mailto:${email}`}>Email me</a>
            </div>
            <GuidedContact />
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <p>Designed and built by {site.name}</p>
        <p>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.github}>GitHub</a>
        </p>
      </footer>
    </>
  );
}
