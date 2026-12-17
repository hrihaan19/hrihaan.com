export type ProjectStatus =
  | "shipped"
  | "building"
  | "research"
  | "paused";

export interface ProjectSection {
  heading: string;
  body: string;
}

export interface ProjectDoc {
  label: string;
  href?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  role: string;
  status: ProjectStatus;
  statusLabel: string;
  year: string;
  featured: boolean;
  url?: string;
  github?: string;
  // Home page fields
  tagline: string;
  blurb?: string;
  // Case study fields
  course?: string;
  image?: string;
  objective?: string;
  responsibilities?: string[];
  whatILearned?: string[];
  sections?: ProjectSection[];
  documentation?: ProjectDoc[];
}

export const projects: Project[] = [
  {
    slug: "rise",
    title: "RISE",
    tagline: "measuring classroom air and turning it into policy",
    blurb:
      "the reform initiative for school environments, a student-led organization i co-founded in june 2026. i run data and policy: the classroom air sensor and its firmware, the 0 to 100 classroom conditions index, and our bill proposal for 2027. the pilot is live in two classrooms so far.",
    subtitle:
      "The Reform Initiative for School Environments, a student-led organization I co-founded that measures classroom air and turns what we find into school and state policy.",
    description:
      "Classrooms have a fresh-air standard, but almost nobody checks whether rooms actually meet it. RISE puts a low-cost sensor in a classroom that reads CO2, fine particles, temperature, and humidity, then turns those readings into one score from 0 to 100 called the Classroom Conditions Index. That data is the evidence behind our policy work: letters of support for bills, a resolution for our school board, and a proposed bill for 2027. I co-founded RISE in June 2026 and lead its data and policy side. Our pilot has launched in two classrooms so far.",
    stack: ["ESP32", "Arduino (C++)", "Air quality sensors", "Data analysis", "Policy research"],
    role: "Co-founder, Director of Data and Policy",
    status: "building",
    statusLabel: "Pilot running",
    year: "2026–present",
    featured: true,
    url: "https://www.greenourairtogether.org",
    course: "Independent Project",
    objective:
      "Find out what conditions students are actually learning in, starting with classroom air, and use that evidence to get schools and the state to check those conditions and fix them.",
    responsibilities: [
      "Designing the classroom sensor and writing its firmware",
      "Creating the Classroom Conditions Index, the 0 to 100 score each room gets",
      "Building the data pipeline, the dashboard, and the analysis for our classroom pilot",
      "Leading policy research, bill tracking, and letters of support for bills",
      "Writing our proposed bill for 2027, which would add classroom heat and air to the inspections and report cards schools already do",
    ],
    documentation: [{ label: "RISE website", href: "https://www.greenourairtogether.org" }],
    sections: [
      {
        heading: "Context",
        body: "RISE started with something my co-founder and I noticed at our own school. Sophomore year, Emerald High had just opened and most of the campus was still under construction. The main academic building had a heavy smell, like hot tar. One of our classes, AP Seminar, was moved to the cafeteria for a while, and classmates around us felt sick. At the time we assumed it was a problem specific to our school and that students couldn't do anything about it. Junior year we both worked on our classmates' stress and mental health, me as Student Board Trustee and on the city's Youth Advisory Committee. In June 2026 we realized the air problem from sophomore year was the one wellbeing issue neither of us had worked on, so we started RISE.",
      },
      {
        heading: "Approach",
        body: "We do two things at once. The first is measurement: a low-cost sensor in each pilot classroom that reads the room and turns it into one score, with one colored light and one short message so a teacher knows when to act. It never interrupts a lesson. The second is policy, which is our main work: letters of support for bills, a Healthy Classroom Conditions resolution for our school board, comments to the state office that writes the school inspection form, and a proposed bill for 2027. The room data is the evidence behind each of those, and we never publish a number we haven't measured.",
      },
      {
        heading: "Status",
        body: "Our pilot has launched in two classrooms so far. A sensor in each room records through the school day, and each room gets a Classroom Conditions Index score. Once the pilot wraps up we'll write a two-page brief for our school and district, and the room-level data will be published as an open dataset with no student information. Students in other states can apply to lead a State Team or start a chapter at their school.",
      },
    ],
  },
  {
    slug: "hidden-currents",
    title: "Hidden Currents",
    tagline: "a water-stress index for ai data centers",
    blurb:
      "the industry's standard metric counts a liter of water in the nevada desert the same as a liter in finland. mine doesn't. across 48 facilities from 7 operators the index spans about 1,500x, and two google sites with the same reported efficiency differ 267x purely because of where they are.",
    subtitle:
      "A water index I built that measures how much AI data centers strain local water supplies, scored across 48 facilities around the world.",
    description:
      "The metric the industry uses (WUE) counts a liter of water in the Nevada desert the same as a liter in Finland, which never made sense to me. My index, PSWI, fixes that by multiplying a facility's reported water efficiency by a peak-demand factor and by how stressed the local water supply actually is, using data from WRI Aqueduct. I ran it on 48 facilities from 7 operators and found roughly a 1,500x range between the lowest and highest scores. Two Google sites with the same reported efficiency differ 267x purely because of where they are. The paper ends with the case for disclosure: none of the operators I audited publishes facility-level water efficiency or peak water data.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "SciPy", "LaTeX"],
    role: "Sole Author",
    status: "research",
    statusLabel: "Preprint",
    year: "2026",
    featured: true,
    github: "https://github.com/hrihaan19/pswi-data-center-audit",
    course: "Independent Research",
    objective:
      "Build and test a new metric, the Peak-Stress Water Index (PSWI), that measures the water impact of AI data centers while actually accounting for how scarce water is where each one sits, then run it across the biggest operators to see who carries the real environmental risk.",
    responsibilities: [
      "Read through the existing water metrics (WUE, WPUe, EWIF) and figured out why they all miss the same thing: where the water actually comes from",
      "Collected the public water data for 48 hyperscale and colocation facilities across 7 operators, using only values the operators publish or that can be derived from their published totals",
      "Wrote the PSWI calculation pipeline in Python with Pandas and NumPy",
      "Assigned each facility a baseline water stress value from WRI Aqueduct 4.0",
      "Ran the robustness checks: peaking-factor sensitivity, bootstrapped rank shifts, a variance decomposition, and a version with the peaking factor removed",
      "Rebuilt the dataset for version 3 after finding that an earlier version used facility-level values the operators never published, and logged all 52 changes",
      "Wrote the full paper, including the case for disclosure policy",
      "Put the whole dataset and all of my code on GitHub so anyone can check it",
    ],
    whatILearned: [
      "How to combine location-based scarcity data with each facility's own numbers to build a metric that shows what a single number like WUE hides",
      "How to test whether a ranking actually holds up. Bootstrapping showed that the company-level shifts were within the noise, so the paper now calls them illustrative instead of a finding",
      "How big the gap is between what companies put in their sustainability reports and what they quietly leave out",
      "How to build a policy argument inside a research paper so it works for both science reviewers and the people who actually write regulations",
      "How to stress-test my own conclusions against my own assumptions and be honest about the result. Version 3 exists because an earlier dataset didn't hold up to that test",
    ],
    documentation: [
      { label: "GitHub Repository & Dataset", href: "https://github.com/hrihaan19/pswi-data-center-audit" },
    ],
    sections: [
      {
        heading: "Context",
        body: "AI data centers use tens of billions of gallons of water a year just for cooling, and that number keeps going up as AI gets bigger. The problem is that the industry reports it with WUE, a metric that counts a liter of water in the Nevada desert the same as a liter in Finland. Because WUE ignores location, a company can show an 'improving' efficiency number while it keeps building in places that are already running out of water. I kept seeing this contradiction in the sustainability reports of a few major operators, so I started this project to actually measure it.",
      },
      {
        heading: "Approach",
        body: "I collected the public water data for 48 facilities and gave each one a baseline water stress value from WRI Aqueduct 4.0. PSWI multiplies a facility's reported water efficiency (WUE) by a peaking factor for its climate and by that local stress value. No operator publishes facility-level WUE, so within one company the differences come entirely from location. To check that the results weren't just a product of my assumptions, I varied the peaking factors, bootstrapped the rankings, and re-ran everything with the peaking factor removed. The facility and company rankings barely moved (ρ = 0.96).",
      },
      {
        heading: "Key Findings",
        body: "Across the 48 facilities, PSWI spans roughly 1,500x, from Microsoft's Dublin site to Google's in Henderson, Nevada. All Google facilities carry the same fleet-wide WUE, yet Henderson and Hamina, Finland differ 267-fold, purely because of where they are. In an idealized scenario, moving 10% of the workload from the highest-scoring third of sites to the lowest cuts the total by 35% (95% interval 21 to 46%), which is an upper bound and not a forecast. The paper's policy point is the disclosure gap: none of the operators I audited publishes facility-level WUE or peak or monthly water data.",
      },
    ],
  },
  {
    slug: "thirsty-compute-atlas",
    title: "Thirsty Compute Atlas",
    tagline: "the water footprint of every u.s. data center, by state",
    subtitle:
      "An open pipeline that estimates the water footprint of every US data center, broken down by state and by scope.",
    description:
      "It takes 1,474 facility locations from the IM3 Atlas and combines them with published water-intensity numbers to estimate how much water US data centers use, state by state. It keeps scope-1 cooling water separate from scope-2 water that comes from the power grid. There's a full sensitivity analysis built in, so if better coefficients come out you just swap them in, re-run it, and get new numbers. The pipeline itself is the point.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
    role: "Sole Author",
    status: "research",
    statusLabel: "Open Dataset",
    year: "2026",
    featured: false,
    github: "https://github.com/hrihaan19/thirsty-compute-atlas",
    course: "Independent Research",
  },
  {
    slug: "deadlineos",
    title: "DeadlineOS",
    tagline: "an ai scheduler that tracks what you keep putting off",
    subtitle:
      "An AI deadline scheduler that tracks how long you put things off and shows you what actually needs to move.",
    description:
      "Students don't need another calendar. They need something that can tell the difference between a task they're avoiding and one they've basically already figured out in their head. DeadlineOS tracks the gap between when a task gets assigned and when you actually touch it, finds your procrastination patterns, and reorders your priorities based on that.",
    stack: ["JavaScript", "Node.js", "AI"],
    role: "Builder",
    status: "shipped",
    statusLabel: "Shipped",
    year: "2026",
    featured: false,
    github: "https://github.com/hrihaan19/deadlineos",
  },
  {
    slug: "ehs-portal",
    title: "EHS Portal",
    tagline: "everything emerald high students need, in one place",
    subtitle:
      "A student app for Emerald High, built by a student who actually goes there.",
    description:
      "A student portal for Emerald High School in Dublin, CA, built with TypeScript and Next.js. It puts the information students actually need in one place, instead of making them dig through three different district sub-portals.",
    stack: ["TypeScript", "Next.js", "Tailwind"],
    role: "Builder",
    status: "paused",
    statusLabel: "Paused",
    year: "2026",
    featured: false,
    github: "https://github.com/hrihaan19/ehs-student-portal1",
  },
  {
    slug: "triValley-prep",
    title: "Tri-Valley Prep",
    tagline: "student-run sat tutoring",
    blurb:
      "1-on-1 sat prep across dublin, pleasanton, san ramon, and danville, taught by students who just took the test. i co-founded it and built the site, the pricing, and the brand.",
    subtitle:
      "A student-run SAT tutoring service aiming for 1500+, serving Dublin, Pleasanton, San Ramon, and Danville.",
    description:
      "I co-founded it from scratch: the website, the pricing, the branding, and finding clients. Sessions are 1-on-1 over Google Meet. The tutors scored between 1540 and 1570, including a perfect 800 on Math. The pitch is simple: get help from someone who just did this.",
    stack: ["Next.js", "Tailwind"],
    role: "Co-Founder",
    status: "shipped",
    statusLabel: "Live",
    year: "2025",
    featured: true,
    course: "Independent Venture",
    image: "/project-tri-valley-prep.svg",
    objective:
      "Co-found a student-run SAT tutoring service that connects Tri-Valley students with tutors who recently scored 1500+, so good, relatable test prep is actually available across Dublin, Pleasanton, San Ramon, and Danville.",
    responsibilities: [
      "Co-founded the whole thing from scratch: figured out how it would work, set the pricing, and built it around tutors who had just taken the test themselves",
      "Built the website and the branding in Next.js and Tailwind",
      "Found and onboarded clients across four Tri-Valley cities",
      "Ran 1-on-1 SAT sessions over Google Meet, working with students on both Math and Reading/Writing",
      "Kept track of scheduling and progress for repeat students while carrying a full school schedule myself",
    ],
    whatILearned: [
      "How to start a service business from end to end: the branding, the pricing, the website, and the hardest part by far, finding and keeping the first real clients",
      "How to turn my own recent SAT experience into a way of teaching that actually works for students a year or two behind me, instead of just explaining how I did it",
      "How much client communication and just being reliable matters. Families are trusting you with something they care about, and showing up consistently is basically the whole product",
      "Why a specific, believable pitch like 'learn from someone who just scored 1540+' works way better than a generic one",
    ],
    sections: [
      {
        heading: "Context",
        body: "SAT prep in the Tri-Valley is mostly expensive corporate test-prep centers taught by adults who took the test decades ago. My co-founder and I had just scored between 1540 and 1570, including a perfect 800 on Math, and we realized the most relatable and up-to-date help could come from students who had just done it themselves. Tri-Valley Prep is that idea turned into a real service.",
      },
      {
        heading: "Approach",
        body: "We built the brand, the pricing, and the website ourselves, then went out and found clients across Dublin, Pleasanton, San Ramon, and Danville. Tutoring happens 1-on-1 over Google Meet so we can cover all four cities without renting a space. The pitch is simple and specific on purpose: get help from someone who just sat in your seat and scored 1500+.",
      },
      {
        heading: "Outcome",
        body: "Tri-Valley Prep is live and working with students across all four cities. Past the tutoring itself, it's been the most complete lesson I've had in running something real. Every part of it, from the landing page to the relationships with repeat clients, is something we built and keep running ourselves.",
      },
    ],
  },
  {
    slug: "cnn-alzheimers",
    title: "CNN × Alzheimer's",
    tagline: "research on catching alzheimer's earlier from mri scans",
    subtitle:
      "A look at how convolutional neural networks could help catch Alzheimer's disease earlier using MRI scans.",
    description:
      "A research project on how CNNs, a type of deep learning model, can read MRI scans to help diagnose Alzheimer's earlier. I worked through the existing model designs, the performance metrics people use for clinical AI, and the ethical questions that come with using AI in medical diagnosis. Done through Emerald High School in 2024–25.",
    stack: ["Python", "TensorFlow", "CNN", "Medical Imaging"],
    role: "Researcher",
    status: "research",
    statusLabel: "Completed",
    year: "2024–25",
    featured: false,
  },
  {
    slug: "lifeLens",
    title: "LifeLens",
    tagline: "an ai career counselor, built at cognihacks 2025",
    subtitle:
      "An AI career counselor that gives teens a no-pressure space to think about who they might become.",
    description:
      "I built this for CogniHacks 2025. A FastAPI backend uses GPT to run a chatbot that helps you talk through career ideas. The frontend is HTML, CSS, and JS, and it saves your chat history right in the browser.",
    stack: ["FastAPI", "Python", "OpenAI GPT", "HTML", "CSS", "JavaScript"],
    role: "Builder",
    status: "shipped",
    statusLabel: "Hackathon Submission",
    year: "2025",
    featured: false,
    github: "https://github.com/hrihaan19/LifeLens-CogniHacks-2025-",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
