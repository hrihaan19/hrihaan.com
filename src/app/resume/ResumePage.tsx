import PrintButton from "./PrintButton";

/* ─── Data ───────────────────────────────────────────────── */

const education = {
  school: "Emerald High School",
  location: "Dublin, CA",
  degree: "High School Diploma",
  expected: "June 2027",
  gpa: null,
  scores: "SAT 1520 · 800 Math",
  coursework: [
    "AP Computer Science Applications",
    "AP Computer Science Principles",
    "AP Calculus BC",
    "AP Calculus AB",
    "AP Seminar",
    "AP English Language",
    "AP Chemistry",
  ],
};

const projects = [
  {
    title: "RISE: Reform Initiative for School Environments",
    role: "Co-founder, Director of Data and Policy",
    year: "2026–present",
    status: "Active",
    points: [
      "Co-founded a student-led organization that measures classroom air and turns the findings into school and state policy",
      "Designed the classroom sensor (ESP32), wrote its firmware, and created the Classroom Conditions Index, a 0–100 score built from CO2, fine particles, temperature, and humidity",
      "Lead policy research, bill tracking, and letters of support; drafting a proposed 2027 Classroom Conditions Transparency bill and a Healthy Classroom Conditions resolution for the school board",
      "Launched a classroom pilot, running in two rooms so far; room-level results will be published as an open dataset",
    ],
  },
  {
    title: "Hidden Currents: Peak-Stress Water Index",
    role: "Sole Author",
    year: "2026",
    status: "Preprint (v3)",
    points: [
      "Built PSWI, a metric that multiplies reported water efficiency by a peak-demand factor and local water stress (WRI Aqueduct 4.0) to show the real water impact of a data center",
      "Audited 48 hyperscale and colocation facilities across 7 operators; found a roughly 1,500× range, and a 267× difference between two Google sites with the same reported efficiency",
      "Tested robustness with peaking-factor sensitivity, bootstrapped rank shifts, and a version with the peaking factor removed; rankings held at ρ = 0.96",
      "Documented the disclosure gap: no audited operator publishes facility-level WUE or peak water data; open dataset and code at github.com/hrihaan19/pswi-data-center-audit",
    ],
  },
  {
    title: "Thirsty Compute Atlas",
    role: "Sole Author",
    year: "2026",
    status: "Open Dataset",
    points: [
      "Reproducible Python pipeline that estimates scope-1 and scope-2 water use for 1,474 US data centers by state, using IM3 Atlas facility data",
      "Full sensitivity analysis across power density, WUE, and EWIF coefficients; swap in new coefficients and re-run in minutes",
    ],
  },
  {
    title: "DeadlineOS",
    role: "Builder",
    year: "2026",
    status: "Shipped",
    points: [
      "AI student deadline scheduler that logs how long you put tasks off, so it surfaces the ones you're avoiding instead of just the ones that are due",
    ],
  },
  {
    title: "EHS Student Portal",
    role: "Builder",
    year: "2026",
    status: "Paused",
    points: [
      "Next.js and TypeScript app for Emerald High School students that pulls together info scattered across district sub-portals",
    ],
  },
  {
    title: "CNN × Alzheimer's Early Detection",
    role: "Researcher",
    year: "2024–25",
    status: "Completed",
    points: [
      "Research project on how CNNs can help diagnose Alzheimer's earlier from MRI scans; worked through model designs, clinical performance metrics, and ethical questions",
      "Done through Emerald High School",
    ],
  },
  {
    title: "Tri-Valley Prep",
    role: "Co-Founder",
    year: "2025",
    status: "Live",
    points: [
      "Student-run SAT tutoring service for Dublin, Pleasanton, San Ramon, and Danville; built the website, pricing, branding, and client base from scratch",
      "Tutors scored 1540 to 1570, including a perfect 800 on Math",
    ],
  },
];

const leadership = [
  {
    title: "Student Board Trustee",
    org: "Dublin Unified School District",
    period: "Jun 2025 – Jun 2026",
    points: [
      "The district's only student trustee, elected by students to represent about 13,000 of them in budget, curriculum, and policy decisions; first from Emerald High",
      "Voted to limit how many AP courses students can take across the district's high schools, a policy meant to ease academic stress",
    ],
  },
  {
    title: "VP of Chapter Management, President's Council",
    org: "DECA Inc.",
    period: "Sep 2025 – 2026",
    points: [
      "Nationally appointed to DECA President's Council; oversaw chapter management, membership, and competitive strategy for EHS DECA",
    ],
  },
  {
    title: "Founder & President, CS Club",
    org: "Emerald High School",
    period: "Aug 2025 – present",
    points: ["Founded and runs the school's CS club, focused on building real projects"],
  },
  {
    title: "Youth Advisory Committee",
    org: "City of Dublin, CA",
    period: "Jun 2025 – present",
    points: [
      "Appointed by the Mayor in 2025, now in a second term; advises city government on issues affecting young residents, with a focus this year on student mental health",
    ],
  },
  {
    title: "Chapter President",
    org: "DECA at Emerald High",
    period: "Aug 2024 – Jun 2025",
    points: ["Led chapter operations and competitive season; expanded chapter participation"],
  },
  {
    title: "Lead High School Intern, Mayoral Campaign",
    org: "Dublin Mayor Student Internship",
    period: "Aug 2024 – Aug 2025",
    points: ["Lead intern on the winning Dublin mayoral campaign; worked on policy, outreach, and constituent engagement"],
  },
  {
    title: "TUPE Peer Educator",
    org: "Tobacco Use Prevention Education",
    period: "Aug 2023 – Jun 2025",
    points: ["Two-year tobacco prevention peer educator at EHS"],
  },
];

const skills = {
  "Languages": ["Python", "TypeScript", "JavaScript", "Java"],
  "Frameworks": ["Next.js", "React Native", "Expo", "FastAPI", "Node.js"],
  "Tools & Data": ["Pandas", "NumPy", "Matplotlib", "SciPy", "Supabase", "PostgreSQL", "Git"],
  "AI / APIs": ["Claude API", "OpenAI API", "Framer Motion", "Lenis"],
  "Other": ["LaTeX", "Monte Carlo simulation", "Sensitivity analysis", "Technical writing"],
};

const athletics = "Varsity Tennis, Emerald High School · 4th Place, BVAL Men's Doubles (Spring 2025)";

/* ─── Page ───────────────────────────────────────────────── */

function Entry({ title, sub, points }: { title: string; sub: string; points: string[] }) {
  return (
    <div className="cv-entry">
      <h3>{title}</h3>
      <p className="cv-entry-sub">{sub}</p>
      <ul className="dots">
        {points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ResumePage() {
  return (
    <div className="cv">
      <header className="cv-head">
        <div className="cv-top">
          <h1>Hrihaan Bhutani</h1>
          <PrintButton />
        </div>
        <p className="cv-contact">
          <span>Dublin, CA</span>
          <span>Class of 2027</span>
          <a href="mailto:hribhu19@gmail.com" className="link">
            hribhu19@gmail.com
          </a>
          <a
            href="https://github.com/hrihaan19"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            github.com/hrihaan19
          </a>
          <a href="https://hrihaan.dev" className="link">
            hrihaan.dev
          </a>
        </p>
      </header>

      <section className="cv-section">
        <h2>Education</h2>
        <Entry
          title={education.school}
          sub={`${education.location} · Expected ${education.expected}`}
          points={[education.scores, `Coursework: ${education.coursework.join(", ")}`]}
        />
      </section>

      <section className="cv-section">
        <h2>Projects &amp; Research</h2>
        {projects.map((p) => (
          <Entry
            key={p.title}
            title={p.title}
            sub={`${p.role} · ${p.status} · ${p.year}`}
            points={p.points}
          />
        ))}
      </section>

      <section className="cv-section">
        <h2>Leadership &amp; Service</h2>
        {leadership.map((r) => (
          <Entry key={r.title} title={r.title} sub={`${r.org} · ${r.period}`} points={r.points} />
        ))}
      </section>

      <section className="cv-section">
        <h2>Skills</h2>
        <dl className="cv-skills">
          {Object.entries(skills).map(([cat, items]) => (
            <div key={cat} style={{ display: "contents" }}>
              <dt>{cat}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-section">
        <h2>Athletics</h2>
        <p className="cv-note">{athletics}</p>
      </section>
    </div>
  );
}
