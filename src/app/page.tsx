import React from 'react';
import { CERTIFICATIONS } from '@/data/certifications';
import '@fontsource/overpass/400.css';
import '@fontsource/overpass/600.css';
import '@fontsource/overpass/700.css';
import '@fontsource/overpass/800.css';
import s from './portfolio.module.css';

const CV = '/cv/Mohammed_Safith_CV.pdf';
const EMAIL = 'safithmuslim@gmail.com';

const WORK = [
  ['Passenger information and announcements', "Ran factory and site acceptance tests for LRT3 and RTS Link against the client's issue lists."],
  ['Car park systems', 'Tested barriers, ticket and RFID readers, number plate cameras, payment machines and fee calculation.'],
  ['Server failover', 'Cut network connections on purpose, then checked that the standby server took over and raised its alarm.'],
  ['Bugs, from report to retest', 'Logged each one in Redmine with video or screenshots, worked with developers on the fix, then retested.'],
];

const STOPS = [
  { title: 'Bachelor of Information Technology (Honours)', where: 'City University Malaysia. May 2023 to June 2026.', text: 'Second Class Upper, CGPA 3.47 out of 4.00.' },
  { title: 'Web Developer Intern', where: 'Xgen Groups, Colombo. September to December 2022.', text: 'Tested APIs with Postman, documented them in Swagger, and renamed older endpoints to follow REST standards.' },
  { title: 'NVQ Level 4, Web Developer', where: 'Vocational Training Authority, Kinniya. 2021 to 2022.' },
];

const PROJECTS = [
  {
    name: 'To-Do List API, with automated tests',
    text: 'A REST API in Python and Flask. A PyTest suite covers its endpoints, and I also checked them by hand in Postman.',
    href: 'https://github.com/safith001/to-do-list',
    link: 'See the code and tests',
    rows: [['Create', 'POST'], ['Read', 'GET'], ['Update', 'PUT'], ['Delete', 'DELETE']],
  },
  {
    name: 'PeerConnect',
    text: 'My final year project: a place for students to message, share slides and help each other. Next.js and Firebase.',
    href: 'https://peer-connect-node.vercel.app/',
    link: 'Open the live site',
    rows: [['Messages', 'Firestore'], ['Sign in', 'Firebase'], ['Slides', 'Cloudinary'], ['Hosting', 'Vercel']],
  },
  {
    name: 'Flight Bot',
    text: 'Tracks flight prices and sends a Telegram alert when one drops. Python.',
    href: 'https://github.com/safith001/flight-bot',
    link: 'See the code',
    rows: [['Language', 'Python'], ['Prices', 'Scheduled'], ['Alerts', 'Telegram']],
  },
  {
    name: 'Daily Books',
    text: 'An offline reader for Tamil Islamic books on Android, with a reading streak.',
    href: 'https://github.com/safith001/-tamil-islamic-books',
    link: 'See the code',
    rows: [['App', 'Flutter'], ['Backend', 'Node.js'], ['Reading', 'Offline']],
  },
  {
    name: 'MedExpense',
    text: 'An expense tracker that works offline and syncs to Google Sheets. Flutter and SQLite.',
    href: 'https://github.com/safith001/expense-tracker',
    link: 'See the code',
    rows: [['App', 'Flutter'], ['Storage', 'SQLite'], ['Sync', 'Google Sheets']],
  },
];

function Stop({ last, children }: { last?: boolean; children: React.ReactNode }) {
  return (
    <div className={s.stop}>
      <div className={s.rail} aria-hidden="true">
        <div className={s.dot} />
        {!last && <div className={s.line} />}
      </div>
      <div className={s.stopBody}>{children}</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className={s.page} id="top">
      <header className={s.header}>
        <div className={`${s.wrap} ${s.bar}`}>
          <a href="#top" className={s.brand}>Mohammed Safith</a>
          <nav aria-label="Main" className={s.nav}>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={s.hero}>
          <div className={`${s.wrap} ${s.heroIn}`}>
            <div className={s.heroText}>
              <h1 className={s.h1}>Junior QA tester for rail, parking and web systems</h1>
              <p className={s.lead}>I am Mohammed Safith. I spent six months at Guildford Integrated Systems in Malaysia testing passenger information, public address and car park systems, on the test bench and on site.</p>
              <div className={s.actions}>
                <a href={CV} download className={s.primary}>Download CV</a>
                <a href="#contact" className={s.secondary}>Contact me</a>
              </div>
              <p className={s.note}>Based in Sri Lanka. Ready to relocate and start now.</p>
            </div>
            <img src="/images/profile.jpg" alt="Mohammed Safith" width={260} height={260} className={s.photo} />
          </div>
        </section>

        <section id="experience" className={`${s.wrap} ${s.section}`} style={{ paddingTop: 72, paddingBottom: 8 }}>
          <h2 className={s.h2}>My route so far</h2>
          <Stop>
            <h3 className={s.h3}>Project Engineer Intern, QA and system integration</h3>
            <p className={s.where}>Guildford Integrated Systems, Malaysia. January to July 2026.</p>
            <div className={s.cards}>
              {WORK.map(([title, text]) => (
                <div key={title} className={s.card}><h4>{title}</h4><p>{text}</p></div>
              ))}
            </div>
          </Stop>
          {STOPS.map((stop, i) => (
            <Stop key={stop.title} last={i === STOPS.length - 1}>
              <h3 className={s.h3}>{stop.title}</h3>
              <p className={s.where}>{stop.where}</p>
              {stop.text && <p>{stop.text}</p>}
            </Stop>
          ))}
        </section>

        <section id="projects" className={`${s.wrap} ${s.section}`}>
          <h2 className={s.h2}>Projects</h2>
          <div className={s.features}>
            {PROJECTS.map((p) => (
              <div key={p.name} className={s.feature}>
                <div className={s.featureText}>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <a href={p.href} className={s.primary}>{p.link}</a>
                </div>
                <ul className={s.methods}>
                  {p.rows.map(([label, value]) => (
                    <li key={label}><span>{label}</span><span>{value}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className={`${s.wrap} ${s.section}`}>
          <h2 className={s.h2}>What I can do</h2>
          <dl className={s.skills}>
            <div><dt>Testing</dt><dd>Manual, regression and smoke testing. Factory, site and user acceptance tests. API and failover testing.</dd></div>
            <div><dt>Tools</dt><dd>Postman, Swagger, PyTest, Redmine, Git and GitHub, Microsoft Excel.</dd></div>
            <div><dt>Code and data</dt><dd>Python, Java, JavaScript, PHP, SQL and MySQL.</dd></div>
          </dl>
        </section>

        <section id="certificates" className={`${s.wrap} ${s.section}`} style={{ paddingBottom: 72 }}>
          <h2 className={s.h2}>Certificates and community</h2>
          <ul className={s.certs}>
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}><strong>{c.title}</strong><span>{c.issuer}. {c.issueDate}.</span></li>
            ))}
          </ul>
        </section>

        <section id="contact" className={s.contact}>
          <div className={`${s.wrap} ${s.contactIn}`}>
            <div className={s.contactText}>
              <h2 className={s.h2}>Hiring a junior tester?</h2>
              <p>Email me about QA, software testing or system support roles. I can start now.</p>
            </div>
            <div className={s.actions}>
              <a href={`mailto:${EMAIL}`} className={s.primary}>Email me</a>
              <a href="https://wa.me/message/HNNO2LX3U4IDN1" className={s.ghost}>WhatsApp</a>
              <a href="https://www.linkedin.com/in/mohammed-sarook-mohammed-safith-23aa30247/" className={s.ghost}>LinkedIn</a>
              <a href="https://github.com/safith001" className={s.ghost}>GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.foot}>
        <div className={`${s.wrap} ${s.footIn}`}>
          <span>© 2026 Mohammed Sarook Mohammed Safith</span>
          <a href="/classic">View the classic design</a>
        </div>
      </footer>
    </div>
  );
}
