export interface Award {
  title: string;
  // Home page fields, written in the page's lowercase voice
  note: string;
  date: string;
  // The award program's or event's own page, when it has one
  href?: string;
}

export interface Feature {
  outlet: string;
  // Home page fields, written in the page's lowercase voice
  about: string;
  date: string;
  href: string;
}

// Newest first.
export const awards: Award[] = [
  {
    title: "DreamMakers & RiskTakers Award",
    note: "innovation tri-valley leadership group",
    date: "nov 2026",
    href: "https://innovationtrivalley.org/event/dreammakers-risktakers-awards-2026/",
  },
  {
    title: "California State Senate Certificate of Recognition",
    note: "presented by senator jerry mcnerney",
    date: "nov 2026",
  },
  {
    title: "City of Dublin Certificate of Recognition",
    note: "presented by the dublin city council",
    date: "nov 2026",
  },
  {
    title: "Third Place, OpenAI × Start2 × Zendesk Hackathon",
    note: "for wordless, a customer support tool for people with aphasia",
    date: "jul 2026",
    href: "https://luma.com/nqi1i1hs",
  },
];

// Newest first.
export const features: Feature[] = [
  {
    outlet: "Pleasanton Weekly",
    about: "the 2026 dreammakers honorees",
    date: "nov 2026",
    href: "https://www.pleasantonweekly.com/community/2026/11/27/tri-valley-students-recognized-for-innovation-leadership/",
  },
  {
    outlet: "Tri-Valley Weekly",
    about: "the 16th dreammakers awards",
    date: "nov 2026",
    href: "https://trivalleyweekly.com/news/innovation-tri-valley-leadership-group-honors-local-students-at-16th-annual-dreammakers-and-risktakers-event-in-pleasanton",
  },
  {
    outlet: "The Independent",
    about: "a preview of the awards",
    date: "nov 2026",
    href: "https://www.independentnews.com/community/innovation-tri-valley-is-set-to-honor-young-visionaries-at-annual-awards-ceremony/article_92dce273-be3e-4fe3-a8b5-c570ee85e009.html",
  },
  {
    outlet: "Dublin Unified",
    about: "instagram post on my trustee year",
    date: "jun 2026",
    href: "https://www.instagram.com/p/DZYylaoAYQL/",
  },
  {
    outlet: "The Mercury News",
    about: "equity grading in the bay area",
    date: "apr 2024",
    href: "https://www.mercurynews.com/2024/04/19/no-ds-and-fs-no-extra-credit-will-bay-area-schools-switch-to-equity-grading-help-or-harm-students/",
  },
];
