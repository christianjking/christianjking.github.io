// ✏️ Edit this file to customize your whole site. No other file needs to change.
window.SITE = {
  name: "CHRISTIAN KING",
  // Home page opens with your name, photo and this one-liner (tagline).
  role: "Civil Engineering Student",
  tagline: "Design for the people. Build to last.",
  location: "Mississauga, Ontario",
  photo: "pfp.JPG", // profile photo shown on the home page, e.g. "images/profile.jpg" (square works best)
  photoPosition: "50% 25%", // which part of the photo shows in the circle: "horizontal vertical" (lower 2nd number shows more of the top)
  email: "christian.king@mail.utoronto.ca",
  resume: "CHRISTIAN_KING_Resume.pdf", // e.g. "resume.pdf" (put the file in this folder). Leave "" to hide.
  resumeStyle: "pdf", // "pdf" = Resume page shows your PDF with a download button; "page" = builds the resume as a web page from the data below
  links: [
    { label: "GitHub", url: "https://christianjking.github.io/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/christian-king-28j/" }
  ],

  // Look and feel. Fonts are any Google Fonts family names.
  theme: {
    accent: "#00195E",      // main accent color (links, buttons, highlights)
    glow: "#263DBD",        // second color for the "animated" background
    headingFont: "Encode Sans Expanded",
    bodyFont: "PT Sans"
  },

  // Home page background and motion. Everything switches off for visitors who ask their device to reduce motion.
  effects: {
    background: "video", // "video" | "gif" | "animated" (soft drifting color glow) | "none"
    video: "toronto_bg.mp4",              // for "video": e.g. "media/background.mp4" (muted, looping, 10-20 s, under ~10 MB)
    image: "",              // for "gif": e.g. "media/background.gif"
    poster: "",             // optional still image: shown while a video loads, and to reduce-motion visitors
    mediaOpacity: 0.45,     // 0 = hidden, 1 = full strength. Lower keeps your name readable
    intro: true,            // photo, name and one-liner fade up when the page opens
    reveal: true            // sections, cards and jobs fade in as you scroll
  },

  // Sections on the home page, in order: about (Introduction), projects, experience, skills, contact.
  // "experience" is removed for now; add it back to the list to show it again.
  sections: ["about", "projects", "contact"],

  introLead: "I aim to bridge my engineering skills with my desire to serve the community.", // large statement at the top of the Introduction

  about: [ // "Who I Am"
    "Currently enrolled in the Civil Engineering Program + PEY co-op at the University of Toronto with an interest in structural analysis and sustainable materials. I enjoy trying new things, learning new skills, and working alongside others. In my experience, I have given back to the community through fundraisers, coaching, and teaching; helping others is something I strongly value. I aspire to bridge my engineering skills and my desire to serve the community. Overall, I am a committed and passionate engineering undergraduate eager to make my mark on the world for the better."
  ],

  // Global introduction, part 2: the theme and how the entries fit together (the syllabus asks for this).
  // Replace these prompts with your own writing. Use [] to hide the section.
  themeTitle: "My Engineering Principle",
  themeText: [
    "'Design for the people. Build to last.' I believe this encompasses what a good engineer is at its core. We engineers are ultimately servants to the public; through every step of a design, we must keep the welfare of the public in mind. Matters of accessibility, safety, inclusivity, and affordability must be considered to ensure as many users can benefit. The construction is just as important. Maximizing lifespan and accounting for environmental impacts can allow us to build long-lasting structures and systems while protecting the planet.",
    "From building suspended footbridges for underserved communities to designing safe and economical structures; projects like these are what make a fulfilling career to me. To me, a good engineer ensures a project is safe and buildable; a great engineer never loses sight of the people it serves."
  ],

  // CIV382 entry rules: at least 5 entries, one of them your resume; at least 2 from 3rd-year courses; at most 1 from
  // 2nd year; at most 3 from civil-relevant work experience. Group work needs an attribution (use "team" below).
  // Each project is its own page: entries/<slug>.html (edit that file to write the entry and add photos).
  // Here you only set the facts shown in the Projects menu and at the top of the page.
  projects: [
    {
      slug: "aguas-calientes",           // must match the file name entries/aguas-calientes.html
      title: "Aguas Calientes Suspended Footbridge Construction",
      type: "Project",                   // e.g. "Course project", "Work experience"
      year: "2026",
      role: "Design Lead",
      course: "",                        // course code and name, if it came from a course
      team: "24",                 // group work attribution
      logo: "images/logos/eia.png",       // organization logo shown at the top of the project page
      logoAlt: "Engineers in Action logo",
      status: "Complete",
      blurb: "Design lead on a 65.5 m suspended footbridge serving more than 200 people.", // one line in the menu: say what it is and how it fits your theme
      stack: ["AutoCAD", "Excel", "Auto Level", "Concrete"],
      metrics: [{ label: "Span", value: "65.5 m" }, { label: "Population serviced", value: "200+ people" }],
      image: "eia.JPG",                  // thumbnail in the menu and cover photo on the project page
      imageCaption: "Construction break along the bridge",                  // optional caption under the cover photo
      shows: [],                         // optional bullets: "What this entry shows"
      links: []
    },
    {
      slug: "quebec-city-office",
      title: "Quebec City Office Building Design",
      type: "Project", year: "2026", role: "Structural Designer", course: "Steel & Timber", team: "4", status: "Complete",
      logo: "images/logos/uoft.png", logoAlt: "University of Toronto logo",
      blurb: "Structural design of an office building in Quebec City, modelled in ETABS.",
      stack: ["ETABS", "AutoCAD", "Excel"], metrics: [{ label: "Max Utilization Ratio", value: "96%" }],
      image: "images/quebec-city/ETABS_Model.png", imageCaption: "3D view of Office Structure in ETABS", shows: [], links: []
    },
    {
      slug: "small-tower",
      title: "Small Tower Construction",
      type: "Project", year: "2026", role: "Model Maker", course: "", team: "", status: "Complete",
      blurb: "Model maker on a small tower project, using Revit, AutoCAD and Excel.",
      stack: ["Revit", "AutoCAD", "Excel"], metrics: [],
      image: "", imageCaption: "", shows: [], links: []
    },
    {
      slug: "resume",                     // the resume entry is built automatically from education, experience, projects and skills
      title: "Resume",
      type: "Resume", year: "2026", role: "", course: "", team: "", status: "",
      blurb: "Education, experience, projects and skills in one place.",
      stack: [], metrics: [], image: "", imageCaption: "", shows: [], links: []
    },
    { slug: "entry-05", inProgress: true } // placeholder for your fifth entry: replace it with a real project (and add entries/<slug>.html)
  ],

  education: [
    { school: "University of Toronto", program: "Civil Engineering + PEY Co-op", period: "" } // add dates in period, e.g. "2024 – 2029"
  ],

  experience: [
    {
      role: "Structural Engineering Student",
      org: "Harbourside Engineering Group",
      period: "Incoming May 2027",
      points: [
        "12-month co-op placement."
      ]
    },
    {
      role: "STEM Instructor",
      org: "University of Toronto",
      period: "May 2025 – Aug 2025",
      points: ["Designed and delivered robotics-focused STEM programs for Grades 3–4 and 7–8, including writing course proposals and lesson plans via Word, activity prototyping, and classroom instruction working in a team of 2–3 people.", 
               "Successfully handled conflicts amongst students and made accommodations for students with learning exceptionalities.",
               "Overall, programmed and delivered 3 different courses over 2 months, instructing over 120 different students."
              ]
    }
  ],

  skills: [
    { group: "Design", items: ["AutoCAD", "Revit", "Rhino3D"] },
    { group: "Analysis", items: ["SAP2000", "MATLAB", "ETABS", "ArcGIS"] },
    { group: "Software", items: ["Word", "Excel", "PowerPoint", "Python"] },
    { group: "Workplace", items: ["Communication", "Teamwork", "Leadership"] }
  ],

  footer: "Built with plain HTML. Hosted on GitHub Pages."
};
