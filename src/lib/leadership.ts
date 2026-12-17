export interface Role {
  title: string;
  org: string;
  period: string;
  description: string;
  // Home page fields
  short: string;
  where: string;
  years: string;
  blurb: string;
}

export const roles: Role[] = [
  {
    title: "Student Board Trustee",
    org: "Dublin Unified School District",
    period: "Jun 2025 – Jun 2026",
    description:
      "The district's only student trustee, elected by students to represent about 13,000 of them, and the first from Emerald High. It wasn't a ceremonial seat. I was in the budget discussions, the curriculum decisions, and the parts where the administration has to answer for things. I voted in favor of limiting how many AP courses students can take across the district's high schools, a policy meant to ease academic stress.",
    short: "student board trustee",
    where: "dublin unified school district",
    years: "'25 – '26",
    blurb:
      "the district's only student trustee and the first from emerald high, elected to represent about 13,000 students. i voted to limit how many ap courses students can take, to ease academic stress.",
  },
  {
    title: "Youth Advisory Committee Member",
    org: "City of Dublin, CA",
    period: "Jun 2025 – present",
    description:
      "Appointed by the Mayor in 2025 and now in my second term. I advise the City of Dublin on issues that affect young residents, and this year my focus is student mental health.",
    short: "youth advisory committee",
    where: "city of dublin",
    years: "'25 – now",
    blurb:
      "appointed by the mayor in 2025 and now in my second term. this year my focus is student mental health.",
  },
  {
    title: "VP of Chapter Management, President's Council",
    org: "DECA Inc.",
    period: "Sep 2025 – 2026",
    description:
      "Appointed to the national DECA President's Council. I ran chapter management for Emerald High's chapter, which covered how it was structured, its membership, and our strategy for competitions.",
    short: "vp, chapter management",
    where: "deca",
    years: "'25 – '26",
    blurb:
      "on deca's president's council, i ran chapter management for emerald high: structure, membership, and competition strategy.",
  },
  {
    title: "Founder & President, CS Club",
    org: "Emerald High School",
    period: "Aug 2025 – present",
    description:
      "I started the school's CS club from nothing. I built the program, recruited the members, and run it. The whole point is building real projects instead of only prepping for competitions.",
    short: "founder, cs club",
    where: "emerald high",
    years: "'25 – now",
    blurb:
      "started the school's cs club from nothing and run it as president. the point is building real projects, not just prepping for competitions.",
  },
  {
    title: "Chapter President",
    org: "DECA at Emerald High",
    period: "Aug 2024 – Jun 2025",
    description:
      "Led the EHS DECA chapter through its competitive season. I ran operations, coached members for DECA competitions, and grew how many people took part.",
    short: "chapter president",
    where: "deca at emerald high",
    years: "'24 – '25",
    blurb:
      "led the chapter through its competitive season, coached members, and grew how many people took part.",
  },
  {
    title: "Lead High School Intern, Mayoral Campaign",
    org: "Dublin Mayor Student Internship",
    period: "Aug 2024 – Aug 2025",
    description:
      "Lead high school intern on the winning mayoral campaign. I worked directly on public policy, outreach strategy, and talking with constituents. It was the real work, not getting coffee.",
    short: "lead high school intern",
    where: "mayoral campaign",
    years: "'24 – '25",
    blurb:
      "lead intern on the winning dublin mayoral campaign: policy, outreach, and talking with constituents. real work, not getting coffee.",
  },
  {
    title: "TUPE Peer Educator",
    org: "Tobacco Use Prevention Education",
    period: "Aug 2023 – Jun 2025",
    description:
      "Peer educator for tobacco prevention at EHS. Two years of showing up, talking to students honestly, and trying to make public health actually feel relevant to them.",
    short: "tupe peer educator",
    where: "emerald high",
    years: "'23 – '25",
    blurb:
      "two years of showing up and talking to students honestly about tobacco.",
  },
];
