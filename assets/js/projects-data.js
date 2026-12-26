/* ==========================================================================
   PORTFOLIO CENTRAL CONTENT & STATISTICS CONFIG
   --------------------------------------------------------------------------
   Edit this single file to:
     1. Update your personal film view count or commercial production totals.
     2. Add new personal AI cinematic videos (copy one object in cinematicProjects).
     3. Update titles, descriptions, tools, or GitHub links.
   ========================================================================== */

window.RIGEL_CONFIG = {
  /* ---- Key Statistics (kept separate: Personal vs. Professional) ---- */
  stats: {
    featuredViews: { value: 121, suffix: "K+", label: "Views" },        // Personal project: Seven Sins
    adsProduced:   { value: 80,  suffix: "+",  label: "Video Ads" },    // Professional output: Peritus
    carousels:     { value: 19,  suffix: "",   label: "Carousels" }     // Professional output: Peritus
  },

  /* ---- Featured Personal Film (Personal Achievement — NOT Peritus) ---- */
  featuredFilm: {
    id: "seven-sins",
    title: "There Were Seven Sins. I Became The Eighth.",
    subtitle: "AI Cinematic Video · Original Creative Concept",
    category: "Dark Psychological Cinema",
    videoSrc: "photo/vedio/THERE WERE SEVEN SINS.I BECAME THE EIGHTH.mp4",
    poster: "photo/vedio/posters/sins_poster.jpg",
    aspectRatio: "9 / 16",
    duration: "0:59",
    resolution: "1080 × 1920",
    viewsText: "121K+",
    description:
      "An original dark cinematic AI short exploring a mysterious concept inspired by the seven deadly sins and an unexpected eighth identity. Opening on a solitary figure on a late-night subway beneath a blood-red \"SEVEN SINS\" title overlay, the piece unfolds into a tense, moody visual narrative.",
    concept:
      "Conceived as a vertical-first psychological narrative designed to hold viewer tension from the opening subway frame through its final reveal—balancing minimal dialogue cues, grounded realism, and atmospheric pacing.",
    tools: ["Flow Omni 1.1 Flash", "CapCut"],
    techniques: [
      "AI Video Generation",
      "Creative Direction",
      "Cinematic Editing",
      "Short-Form Storytelling",
      "Mood & Color Pacing"
    ],
    note: "Personal creative project — independent of Peritus Legal Solutions."
  },

  /* ---- Additional Personal Cinematic Films ----
     HOW TO ADD A NEW FILM:
     Copy any object below, paste it at the top or bottom of this array,
     and update id, title, videoSrc, poster, aspectRatio, duration, description,
     concept, tools, and techniques. The gallery updates automatically! */
  cinematicProjects: [
    {
      id: "keep-smiling",
      title: "Keep smiling. They're watching.",
      subtitle: "AI Psychological Short · Original Concept",
      category: "Psychological Drama",
      videoSrc: "photo/vedio/Keep smiling. They're watching V1.mp4",
      poster: "photo/vedio/posters/keep_smiling_poster.jpg",
      aspectRatio: "16 / 9",
      duration: "0:45",
      resolution: "1920 × 1080",
      year: "Personal Film",
      summary:
        "A young man rehearses a forced smile for a phone camera on a rainy night, confronts his reflection in a fogged mirror, and slowly unravels beneath the quiet gaze of an unseen audience.",
      concept:
        "An intimate exploration of performative happiness, surveillance anxiety, and emotional exhaustion—built around warm-to-cold lighting shifts and mirror framing.",
      tools: ["AI Video Generation", "CapCut"],
      techniques: [
        "Visual Storytelling",
        "Creative Direction",
        "Lighting Contrast",
        "Character Continuity",
        "Cinematic Editing"
      ],
      note: "Personal film (file: V1)."
    },
    {
      id: "the-fallen-angel",
      title: "The Fallen Angel",
      subtitle: "AI Painterly Cinematic · Mythological Study",
      category: "Mythological Cinema",
      videoSrc: "photo/vedio/result.mp4",
      poster: "photo/vedio/posters/result_poster.jpg",
      aspectRatio: "2.33 / 1",
      duration: "1:00",
      resolution: "2516 × 1080",
      year: "Personal Film",
      summary:
        "An ultrawide painterly AI cinematic moving from quiet anguish to defiance—a winged figure draped in crimson rises against gathering storm clouds, ending on a lone burning feather over embers.",
      concept:
        "Inspired by classical oil-painting chiaroscuro and dramatic mythological framing, translating brushwork texture and crimson-vs-storm contrast into ultrawide motion.",
      tools: ["AI Video Generation", "CapCut"],
      techniques: [
        "Ultrawide Composition",
        "Art Direction",
        "Painterly AI Imagery",
        "Visual Pacing",
        "Dramatic Lighting"
      ],
      note: "Personal film (provisional title for result.mp4)."
    },
    {
      id: "one-among-the-faceless",
      title: "One Among the Faceless",
      subtitle: "AI Cinematic Short · Surreal Visual Concept",
      category: "Surreal Concept",
      videoSrc: "photo/vedio/vedio1.mp4",
      poster: "photo/vedio/posters/vedio1_poster.jpg",
      aspectRatio: "16 / 9",
      duration: "0:28",
      resolution: "1280 × 720",
      year: "Personal Film",
      summary:
        "A solitary figure in a dark suit stands at the center of a vast crowd of faceless, white-robed figures—a visual meditation on identity, individuality, and the quiet pressure to conform.",
      concept:
        "Built on stark tonal contrast between one sharp dark silhouette and a sea of muted ivory figures to communicate isolation without needing spoken narration.",
      tools: ["AI Video Generation", "CapCut"],
      techniques: [
        "Visual Storytelling",
        "Surreal Composition",
        "Contrast Framing",
        "Editorial Pacing"
      ],
      note: "Personal film."
    },
    {
      id: "the-last-crusade",
      title: "The Last Crusade",
      subtitle: "AI Epic Cinematic · Dark Fantasy",
      category: "Dark Fantasy",
      videoSrc: "photo/vedio/vedio2.mp4",
      poster: "photo/vedio/posters/vedio2_poster.jpg",
      aspectRatio: "1 / 1",
      duration: "0:29",
      resolution: "960 × 960",
      year: "Personal Film",
      summary:
        "A young commander in a white crusader cloak leads a vast armored army across a storm-lit battlefield beneath crimson banners, iron helmets, and the weight of imminent conflict.",
      concept:
        "Focused on scale, atmospheric weather, and grounded medieval costume texture—composed cleanly in a square cinematic frame for editorial pacing.",
      tools: ["AI Video Generation", "CapCut"],
      techniques: [
        "Dark Fantasy Direction",
        "Epic Scene Staging",
        "AI Video Generation",
        "Atmospheric Pacing"
      ],
      note: "Personal film."
    }
  ],

  /* ---- Software Development Project Details (for Details Modal) ---- */
  softwareProjects: {
    "edusystem-alpha": {
      title: "EduSystem Alpha",
      subtitle: "Full-Stack School Management Platform (PFE)",
      category: "Web Application · Final-Year Project",
      description:
        "A full-stack school management platform built with MVC architecture to manage students, teachers, grades, absences, and timetables—completed as my final-year project (PFE) at École Racine.",
      highlights: [
        "MVC architecture with secure authentication (bcrypt + role-based access control across user profiles).",
        "8-table relational MySQL database engineered for structured academic workflows.",
        "Autonomous DB Optimizer module inspecting SQL performance and detecting anti-patterns, with approval-gated recommendations.",
        "Dual LLM backend integration (Ollama + Groq) for intelligent assistance.",
        "Validated across 58 test cases."
      ],
      tech: ["Python", "Flask", "MySQL", "Jinja2", "Groq / Ollama", "Bootstrap"],
      githubUrl: null
    },
    "beat-forge": {
      title: "BEAT FORGE",
      subtitle: "Local AI Music Generator",
      category: "AI Engineering · Backend API",
      description:
        "A real-time AI music generation API optimized for local GPU execution with CUDA, pairing structured prompt control with automated multi-candidate scoring and audio rendering.",
      highlights: [
        "Real-time music generation API powered by FastAPI, PyTorch, and CUDA acceleration.",
        "Structured prompt intelligence with controllable musical generation parameters.",
        "Multi-candidate generation pipeline with heuristic quality scoring.",
        "Long-form audio rendering featuring smooth crossfades and mastering.",
        "Web interface powered by Next.js."
      ],
      tech: ["FastAPI", "PyTorch", "CUDA", "MusicGen", "Next.js"],
      githubUrl: null
    },
    "rigel-extension": {
      title: "RIGEL — New Tab Extension",
      subtitle: "Custom Chrome New Tab Experience",
      category: "Browser Extension · Manifest V3",
      description:
        "A Chrome new tab extension replacing the default page with an atmospheric space interface—combining visual craft with fast, practical daily search and browsing tools.",
      highlights: [
        "Animated starfield rendered with the HTML5 Canvas API.",
        "Intelligent URL vs. search query detection directly from the prompt bar.",
        "Real-time clock, dynamic greetings, and adaptive background theming.",
        "Clean frosted glass surface styling built with vanilla CSS3 and persistent LocalStorage settings.",
        "Compliant with Chrome Manifest V3."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Canvas API", "LocalStorage"],
      githubUrl: null
    },
    "instagram-automation": {
      title: "Instagram Automation Tool",
      subtitle: "Python Desktop Application",
      category: "Desktop Automation · Python",
      description:
        "A desktop application for managing Instagram subscriptions through Selenium WebDriver, built with a clean dark UI, responsive multithreading, and modular Python code.",
      highlights: [
        "Automated subscription management workflows via Selenium WebDriver with session handling.",
        "Modern dark desktop interface crafted with CustomTkinter.",
        "Multithreaded execution keeping the UI responsive during background tasks.",
        "Structured session logging with activity summaries.",
        "Modular codebase separated into main.py, ui.py, and bot.py."
      ],
      tech: ["Python", "Selenium", "CustomTkinter", "Multithreading"],
      githubUrl: null
    },
    "portfolio-website": {
      title: "Professional Portfolio",
      subtitle: "Personal Creative & Technical Website",
      category: "Frontend Web Development",
      description:
        "This website—a custom responsive portfolio showcasing AI video direction, commercial production capabilities, professional experience, visual exploration, and software engineering projects.",
      highlights: [
        "Zero build step—clean static HTML5, CSS3 custom properties, and vanilla JavaScript.",
        "Data-driven cinematic gallery configuration for adding new films effortlessly.",
        "Accessible interactive modals, photography lightbox, and animated production counters.",
        "Responsive layout crafted for desktop, laptop, tablet, and mobile viewports.",
        "Reduced-motion support and keyboard-friendly interactions."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      githubUrl: "https://github.com/Rigel-anouar/Portfolio"
    }
  }
};
