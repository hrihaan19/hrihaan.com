import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/Arrows";
import { projects } from "@/lib/projects";
import { roles } from "@/lib/leadership";
import { awards, features } from "@/lib/recognition";

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

const facts = [
  "varsity tennis. 4th place in bval men's doubles, spring 2025.",
  "1520 on the sat, with an 800 in math.",
  "from dublin, california. not the one in ireland.",
];

const GITHUB = "https://github.com/hrihaan19";
const LINKEDIN = "https://www.linkedin.com/in/hrihaan-bhutani-30214a2a4";
const EMAIL = "hribhu19@gmail.com";

// Text followed by the "leaves the site" arrow. The arrow is tied to the last word so it never
// wraps onto a line of its own.
function WithArrow({ text }: { text: string }) {
  const cut = text.lastIndexOf(" ") + 1;
  return (
    <>
      {text.slice(0, cut)}
      <span className="whitespace-nowrap">
        {text.slice(cut)}
        <ArrowUpRight className="go go-out" />
      </span>
    </>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      <Header home />
      <main id="main">
        <div className="stream">
          <div className="stream-line" aria-hidden="true" />

          <section className="hello" aria-labelledby="hello-heading">
            <h1 id="hello-heading">Hi, I&apos;m Hrihaan!</h1>
            <a href="#intro" className="cue">
              scroll
              <ArrowDown />
            </a>
          </section>

          <section id="intro" className="intro">
            <h2 className="statement">i work on how the environment affects students.</h2>
            <p>
              physically and socially: the air in a classroom, the heat, the workload, the stress.
              i measure what i can, then try to turn it into policy.
            </p>
            <p>
              i&apos;m a senior at <strong>emerald high school</strong>{" "}
              in dublin, california. i co-founded rise to measure classroom air, i research how ai
              data centers strain local water, and i spent a year as my district&apos;s only student
              trustee.
            </p>
            <p className="now">
              <span className="pulse" aria-hidden="true" />
              <span>
                currently building{" "}
                <Link href="/work/rise" className="link">
                  rise
                </Link>
                , with sensors live in two classrooms.
              </span>
            </p>
            <ul className="chips">
              <li>
                <a href={`mailto:${EMAIL}`} className="chip">
                  email
                </a>
              </li>
              <li>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="chip">
                  github
                </a>
              </li>
              <li>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="chip">
                  linkedin
                </a>
              </li>
            </ul>
          </section>

          <section id="work" className="reach" aria-labelledby="work-heading">
            <h2 id="work-heading" className="mark">
              work
            </h2>
            <ul className="stops">
              {featured.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="stop">
                    <div className="stop-top">
                      <h3 className="stop-title">
                        {p.title}
                        <ArrowRight className="go" />
                      </h3>
                      <span className="stop-aside lowercase">{p.statusLabel}</span>
                    </div>
                    <p className="stop-sub">{p.tagline}</p>
                    <p className="stop-body">{p.blurb}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="stops stops-minor">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="stop">
                    <span className="stop-name lowercase">{p.title}</span>
                    <span className="stop-desc">{p.tagline}</span>
                    <ArrowRight className="go" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="leadership" className="reach" aria-labelledby="leadership-heading">
            <h2 id="leadership-heading" className="mark">
              leadership
            </h2>
            <ul className="stops stops-roles">
              {roles.map((r) => (
                <li
                  key={r.title}
                  className={r.period.endsWith("present") ? "stop" : "stop stop-past"}
                >
                  <div className="stop-top">
                    <h3 className="stop-title">
                      {r.short}
                      <span className="stop-where">{r.where}</span>
                    </h3>
                    <span className="stop-aside">{r.years}</span>
                  </div>
                  <p className="stop-body">{r.blurb}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="awards" className="reach" aria-labelledby="awards-heading">
            <h2 id="awards-heading" className="mark">
              awards
            </h2>
            <ul className="stops stops-roles">
              {awards.map((a) => {
                const row = (
                  <>
                    <div className="stop-top">
                      <h3 className="stop-title">
                        {a.href ? <WithArrow text={a.title} /> : a.title}
                      </h3>
                      <span className="stop-aside">{a.date}</span>
                    </div>
                    <p className="stop-sub">{a.note}</p>
                  </>
                );
                return a.href ? (
                  <li key={a.title}>
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="stop">
                      {row}
                    </a>
                  </li>
                ) : (
                  <li key={a.title} className="stop">
                    {row}
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="featured" className="reach" aria-labelledby="featured-heading">
            <h2 id="featured-heading" className="mark">
              where i&apos;ve been featured
            </h2>
            <ul className="stops stops-minor">
              {features.map((f) => (
                <li key={f.href}>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stop stop-dated"
                  >
                    <span className="stop-name lowercase">
                      <WithArrow text={f.outlet} />
                    </span>{" "}
                    <span className="stop-desc">{f.about}</span>{" "}
                    <span className="stop-aside">{f.date}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="reach" aria-labelledby="also-heading">
            <h2 id="also-heading" className="mark">
              also
            </h2>
            <ul className="stops stops-minor">
              {facts.map((fact) => (
                <li key={fact} className="stop">
                  {fact}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="contact" className="mouth" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="mark mark-end">
            say hi
          </h2>
          <p>
            i&apos;m open to research collaborations, policy conversations, and anyone working on the
            environments students learn in.
          </p>
          <a href={`mailto:${EMAIL}`} className="link mouth-mail">
            {EMAIL}
          </a>
          <ul className="chips">
            <li>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="chip">
                github
              </a>
            </li>
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="chip">
                linkedin
              </a>
            </li>
            <li>
              <Link href="/resume" className="chip">
                résumé
              </Link>
            </li>
          </ul>
        </section>
      </main>
      <Footer indented />
    </div>
  );
}
