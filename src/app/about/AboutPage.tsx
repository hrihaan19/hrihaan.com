import Link from "next/link";
import Portrait from "@/components/Portrait";
import { ArrowLeft, ArrowRight } from "@/components/Arrows";
import { roles } from "@/lib/leadership";

const currentProjects = [
  {
    name: "RISE",
    href: "/work/rise",
    desc: "The Reform Initiative for School Environments, a student-led organization I co-founded that measures classroom air and turns what we find into school and state policy. I lead the data and policy side: the classroom sensor and its firmware, the Classroom Conditions Index, and our bill proposal for 2027.",
  },
  {
    name: "Hidden Currents",
    href: "/work/hidden-currents",
    desc: "My own research introducing the Peak-Stress Water Index, a metric that shows the real environmental cost of the water AI data centers use, measured across 48 facilities from 7 operators.",
  },
  {
    name: "Thirsty Compute Atlas",
    href: "/work/thirsty-compute-atlas",
    desc: "An open pipeline that estimates the water footprint of every US data center, broken down by state and by scope.",
  },
];

const coursework = [
  "AP Computer Science Applications",
  "AP Computer Science Principles",
  "AP Calculus BC",
  "AP Calculus AB",
  "AP Seminar",
  "AP English Language",
  "AP Chemistry",
];

const contacts = [
  { label: "email", href: "mailto:hribhu19@gmail.com", text: "hribhu19@gmail.com" },
  { label: "github", href: "https://github.com/hrihaan19", text: "github.com/hrihaan19" },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/hrihaan-bhutani-30214a2a4",
    text: "hrihaan-bhutani",
  },
];

export default function AboutPage() {
  return (
    <div className="longform">
      <section className="page-intro">
        <div>
          <h1>about me</h1>
          <p>co-founder of rise. researcher. former student board trustee.</p>
          <p className="quiet">senior at emerald high school in dublin, california. class of 2027.</p>
        </div>
        <Portrait large alt="Hrihaan in a black suit and sunglasses" />
      </section>

      <section className="section" aria-labelledby="introduction-heading">
        <h2 id="introduction-heading" style={{ marginTop: 0 }}>
          introduction
        </h2>
        <p>
          I&apos;m a senior at Emerald High School in Dublin, California, and I graduate in June
          2027. My work is about the environment and how it affects students and young people, both
          physically and socially.
        </p>
        <p>
          It started at my own school. Sophomore year, on a campus that was still under
          construction, our main academic building had a heavy smell like hot tar, one of my classes
          was moved to the cafeteria for a while, and classmates around me felt sick. Junior year I
          served as my district&apos;s only Student Board Trustee and worked on student stress and
          mental health. In June 2026 a friend and I realized the air was the one part of student
          wellbeing neither of us had worked on, so we started RISE.
        </p>
        <p>
          I also do my own research on how AI data centers strain local water supplies. The two have
          more in common than it looks: in both, the thing that matters most is the thing nobody is
          measuring.
        </p>

        <h2>what i build</h2>
        {currentProjects.map((p) => (
          <div key={p.name} className="entry">
            <h3>
              <Link href={p.href} className="link">
                {p.name}
              </Link>
            </h3>
            <p className="entry-body">{p.desc}</p>
          </div>
        ))}

        <h2>goals &amp; interests</h2>
        <p>
          Long term, I want to work on the environments young people grow up and learn in, and on
          how those environments affect them physically and socially. Classroom air, heat, and water
          are the physical side. Workload, stress, and mental health are the social side. I want to
          measure both honestly and turn what the data shows into policy that schools and
          governments actually adopt.
        </p>
        <p>
          Short term, I&apos;m focused on RISE: running our classroom pilot, which has launched in two
          rooms so far, writing up what we find for our school and district, and pushing our asks
          for 2027, including a proposed Classroom Conditions Transparency bill. On the Youth
          Advisory Committee, my focus this year is student mental health.
        </p>

        <h2>education</h2>
        <div className="entry">
          <h3>Emerald High School</h3>
          <p className="entry-sub">Dublin, CA · Expected June 2027</p>
          <p className="entry-body">SAT: 1520 · 800 Math</p>
          <ul className="dots" style={{ marginTop: 10 }}>
            {coursework.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="entry-body">
            Varsity Tennis · 4th Place, BVAL Men&apos;s Doubles (Spring 2025)
          </p>
        </div>

        <h2>leadership</h2>
        {roles.map((r) => (
          <div key={r.title} className="entry">
            <h3>{r.title}</h3>
            <p className="entry-sub">
              {r.org} · {r.period}
            </p>
            <p className="entry-body">{r.description}</p>
          </div>
        ))}

        <h2>contact</h2>
        <dl className="meta" style={{ marginTop: 0 }}>
          {contacts.map((c) => (
            <div key={c.label} style={{ display: "contents" }}>
              <dt>{c.label}</dt>
              <dd>
                <a
                  href={c.href}
                  className="link"
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {c.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <nav className="pager" aria-label="More pages">
          <Link href="/" className="backlink">
            <ArrowLeft />
            home
          </Link>
          <Link href="/resume" className="backlink backlink-next">
            view résumé
            <ArrowRight />
          </Link>
        </nav>
      </section>
    </div>
  );
}
