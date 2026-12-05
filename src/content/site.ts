/* ============================================================
   EDIT THIS FILE. Everything on the site comes from here.
   Lowercase is the house style — write it the way you want it
   to appear, and it will show up exactly like that.

   Experience and projects share one shape for the write-up:
     summary  — what the work was, in a sentence or two
     impact   — why it matters
     details  — the technical points worth knowing (one per line)
   Numbers here follow the master experience bank: keep every
   qualifier ("held-out", "on my test machine") attached.
   ============================================================ */

export const profile = {
  /* Also used for the animated particle mark in the hero. */
  name: "phiet tran",
  role: "software engineer",
  email: "tranphiet@ucla.edu",
  /* One line under the hero. */
  blurb: "cs + linguistics @ ucla",
  /* Shown in the hero status line. */
  focus: "ml infra · full-stack · embedded",
  socials: [
    { label: "github", href: "https://github.com/phiettran" },
    { label: "linkedin", href: "https://linkedin.com/in/phiet-tran" },
  ],
};

/* Optional scrolling strip under the hero. Leave empty to hide it. */
export const tickerItems: string[] = [];

/* A headline number: `value` is drawn large, `label` explains it. */
export type Stat = { value: string; label: string };

export type Experience = {
  org: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  impact: string;
  details: string[];
  stack: string[];
  stats?: Stat[];
};

/* Newest first. */
export const experience: Experience[] = [
  {
    org: "ucla di carlo lab",
    role: "undergraduate researcher",
    period: "sep 2026 – now",
    location: "los angeles",
    summary:
      "integrating a microscope into uLab, a lab-automation platform where an llm drafts experiment plans and deterministic code checks them before they run on a robot arm or its MuJoCo digital twin. my part is the microscope: camera, autofocus, stage motion and automated well scans, behind the platform's instrument sdk.",
    impact:
      "it turns plate imaging into a step an automated protocol can call, instead of a manual detour. status: running against the digital twin; not yet validated on physical hardware.",
    details: [
      "camera acquisition and exposure control through the opto imaging sdk; opencv/numpy focus scoring with focus sweeps, peak fitting and scoring on a background thread",
      "MeshStage adapter that translates g-code into commands over usb serial to a ble-mesh stage controller, with homing, motion-completion handling, status queries and stop",
      "multi-well scan selection with csv/json run records, plus simulated-controller and command-parser tests",
    ],
    stack: ["python", "opencv", "numpy", "usb serial", "g-code", "ble mesh"],
  },
  {
    org: "amazon · search ml infrastructure",
    role: "software development engineer intern",
    period: "jun – sep 2026",
    location: "palo alto",
    summary:
      "built a two-stage validation library that checks search-model outputs before they reach online experiments: fast deterministic schema and catalog checks first, then an llm-as-a-judge that scores whether each answer is grounded and faithful to the query.",
    impact:
      "it ran in production inside the team's offline evaluation workflow. scientists and ml engineers used its reports instead of spreadsheet spot checks, and a full run, including human review, takes about 40–60 minutes.",
    details: [
      "stage 1: pydantic and regex/json-schema checks catch formatting, truncation, schema and invalid-id errors before paying for a judge call (about 15–20% of outputs on early fine-tuning checkpoints)",
      "stage 2: amazon bedrock judge with groundedness and query-faithfulness rubrics, run by async python workers (asyncio + boto3) with retries and dynamodb hash caching for repeated evaluations",
      "per-query diagnostics written as parquet to s3 (pandas/pyarrow) and sliced with athena sql; operational metrics in cloudwatch; an automated pass/fail quality gate at the end",
      "calibrated against 500 human-labeled queries: about 90% pass/fail agreement",
    ],
    stack: ["python", "bedrock", "asyncio", "dynamodb", "s3", "athena", "pyarrow"],
    stats: [
      { value: "~10k", label: "queries per run" },
      { value: "~90%", label: "agreement w/ human labels" },
    ],
  },
  {
    org: "sonny (shop online new york)",
    role: "software engineer consultant",
    period: "feb – jun 2026",
    location: "los angeles",
    summary:
      "built bulk product import and bulk image upload for a live e-commerce admin platform, on a seven-person engineering team.",
    impact:
      "catalog managers create products in batches from a spreadsheet instead of entering them one at a time, and upload and order product photos in bulk.",
    details: [
      "csv/excel parsing that maps six product fields per row, with a review step before the batch import hits the java/spring boot rest api",
      "cloudinary-backed bulk uploads past the old four-image limit, with drag-and-drop ordering and primary-image selection in next.js/typescript",
    ],
    stack: ["next.js", "typescript", "spring boot", "cloudinary"],
  },
  {
    org: "datares @ ucla",
    role: "head of datalearn",
    period: "feb 2026 – now",
    location: "los angeles",
    summary:
      "run datalearn, datares's teaching program: i write the curriculum and assignments and lecture python, pandas/numpy, visualization and intro machine learning. i also lead consulting and research projects (see end overdose, ucla dentistry and the youtube study below).",
    impact:
      "100+ students attend each quarter, and the course is many members' first hands-on contact with a real data workflow.",
    details: [
      "colab notebooks covering preprocessing, feature engineering and model evaluation",
      "intro ml with scikit-learn and pytorch; final projects in teams of 3–5",
    ],
    stack: ["python", "pandas", "numpy", "scikit-learn", "pytorch"],
    stats: [{ value: "100+", label: "students per quarter" }],
  },
];

export type Project = {
  slug: string;
  title: string;
  /* One line. Shown on the card. */
  blurb: string;
  year: string;
  role: string;
  tags: string[];
  summary: string;
  impact: string;
  details: string[];
  /* Up to two are shown on the card; all of them in the detail view. */
  stats?: Stat[];
  /* Card preview, 4:3 crop. Leave it off and the card draws a terminal
     panel from the stats instead. */
  cover?: string;
  /* Extra screenshots shown when the card is expanded. */
  shots?: string[];
  /* Optional. Omit the field entirely if a project has no links to show. */
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "fretlab",
    title: "fretlab",
    blurb: "guitar recording → playable tabs, in the browser",
    year: "2026",
    role: "solo",
    tags: ["javascript", "tensorflow.js", "web workers", "web audio", "node.js", "python"],
    cover: "/projects/fretlab-passage.png",
    shots: ["/projects/fretlab-passage.png", "/projects/fretlab-tab.png"],
    links: [{ label: "live demo", href: "https://ai-tabs-separation.vercel.app/" }],
    summary:
      "pick a passage from a recording, and fretlab transcribes the notes with spotify's basic pitch model, then works out which string and fret to play each one on. everything runs client-side; audio never leaves the browser.",
    impact:
      "pitch detection is only half the problem; the useful part for a guitarist is where to play the notes. i built a benchmark on guitarset to measure both halves honestly, then used it to improve them.",
    details: [
      "fingering: beam search (width 32) under playability constraints (one note per string, ≤ 5-fret span). i redesigned its cost model (3-fret hand window, position-dependent open-string and string-crossing costs) from error analysis and leave-one-guitarist-out cross-validation: string placement on held-out guitarists went 65.3% → 76.7% (solos 43.8% → 63.2%), given true pitches, vs 41.9% for a lowest-fret baseline",
      "note detection: traced spurious notes to harmonic ghosts and low-confidence onsets; a loudness-ratio ghost filter plus cross-validated thresholds cut extra notes 70% on held-out guitarists (precision 61% → 83%, f1 68% → 77%) on guitar-only recordings",
      "speed: moved inference to tf.js's webgl backend in a persistent web worker, using engine scopes to keep the tensor count flat; a 30 s clip went from 43.7 s to 2.1 s on my test machine with identical notes",
      "pre-registered train/test split by guitarist, and a ci gate that fails any change dropping fingering accuracy by more than 0.5 points",
    ],
    stats: [
      { value: "76.7%", label: "held-out string accuracy" },
      { value: "−70%", label: "extra notes" },
      { value: "43.7s → 2.1s", label: "per 30 s clip" },
    ],
  },
  {
    slug: "end-overdose-scheduler",
    title: "end overdose scheduler",
    blurb: "volunteer shift scheduling with simulated annealing",
    year: "2026",
    role: "project lead · team of 4",
    tags: ["javascript", "apps script", "google sheets", "node.js"],
    cover: "/projects/end-overdose-schedule.png",
    shots: ["/projects/end-overdose-schedule.png", "/projects/end-overdose-grid.png"],
    links: [{ label: "live demo", href: "https://end-overdose-scheduler.vercel.app/" }],
    summary:
      "a scheduling workspace and google sheets auto-fill that drafts volunteer schedules for end overdose's multi-day festival events (setup, booth coverage, cleanup). built through datares consulting, working with end overdose's coo on the rules.",
    impact:
      "drafting a schedule for 40–50 volunteers went from about 20 minutes to 1–2, while staff stay in control: preview, alternate drafts, undo, and any manual assignment is preserved.",
    details: [
      "solver: greedy start (most-constrained shift first) improved by simulated annealing with add/remove/replace/swap/chain moves; deterministic per seed",
      "hard rules are never broken (availability, can't-work conflicts, no overlaps, daily hour and shift caps); soft goals are weighted (minimum and ideal coverage, experienced volunteers, carpools together, even hours with late shifts weighted extra)",
      "overnight shifts count toward the festival day before them, so a 00:30 cleanup lands on the right day's limits",
      "rule-based parser turns free-text form answers into availability windows, matches carpool names to the roster, and flags anything ambiguous for staff",
      "suggests replacements for last-minute cancellations, showing added hours or carpool splits; 59 automated tests",
    ],
    stats: [
      { value: "20 → 1–2 min", label: "per schedule draft" },
      { value: "59", label: "automated tests" },
    ],
  },
  {
    slug: "dormi",
    title: "dormi",
    blurb: "iot sleep-environment monitor",
    year: "2026",
    role: "team of 6",
    tags: ["esp32", "c++", "react", "typescript", "express", "sqlite", "openai"],
    cover: "/projects/placeholder-02.jpg",
    shots: ["/projects/placeholder-01.jpg", "/projects/placeholder-02.jpg"],
    summary:
      "an esp32 sensor box and dashboard that track the bedroom conditions that affect sleep (co2, temperature, humidity, noise, light), score the environment, and suggest fixes. i owned the firmware, backend, auth, dashboard, scoring and ai recommendations; teammates built the hardware.",
    impact:
      "it turns invisible conditions, like co2 building up overnight in a closed dorm room, into a score and a concrete next step. tested end to end overnight: real readings reached the database, the dashboard and the recommendations.",
    details: [
      "esp32/c++ firmware posts readings every 60 s to an express/sqlite api with jwt auth",
      "environmental sleep score: starts at 100 and applies nonlinear penalties for co2, temperature, humidity and light, including temperature-humidity interaction",
      "react/typescript dashboard with 24-hour trends",
      "gpt-4o-mini recommendations built from up to seven nights of summaries plus the latest reading",
    ],
  },
  {
    slug: "youtube-analysis",
    title: "youtube data analysis",
    blurb: "scrolling, sleep and stress: read the article",
    year: "2025",
    role: "project lead · team of 4",
    tags: ["python", "pandas", "seaborn", "matplotlib"],
    cover: "/projects/project-3.jpg",
    shots: ["/projects/project-3-1.jpg", "/projects/project-3-2.jpg"],
    links: [
      {
        label: "article",
        href: "https://ucladatares.medium.com/what-the-data-says-about-scrolling-sleep-and-mental-health-689e828be4fd",
      },
    ],
    summary:
      "a datares study of youtube activity logged by a chrome extension, looking at how screen time relates to sleep quality and stress.",
    impact:
      "most of the raw data wasn't trustworthy, so the cleaning decided the result. i led the team from dataset processing through publication, and the findings reached 1,000+ readers.",
    details: [
      "pandas pipeline with engagement and watch-time validity filters: 100,000 records screened down to 1,166",
      "kde plots, correlation heatmaps and a 3d scatter in seaborn/matplotlib; correlational, not causal",
    ],
    stats: [{ value: "100k → 1,166", label: "validated records" }],
  },
  {
    slug: "ucla-dentistry",
    title: "oral health screening",
    blurb: "pediatric dental screening prototype · ucla dentistry",
    year: "2026",
    role: "datares consulting",
    tags: ["python", "streamlit", "opencv", "onnx"],
    summary:
      "i started a collaboration between datares and the ucla school of dentistry to prototype a screening tool community health workers could use: caregiver questionnaires, dental photo uploads and six screening measures in one streamlit app.",
    impact:
      "a screening is only as good as the photo it's based on, so the app rejects unusable images before anything else runs. this is a prototype; clinical accuracy hasn't been validated.",
    details: [
      "my piece: a variance-of-laplacian blur check, calibrated on 20 dental photos and blurred copies; it kept all 20 originals and flagged 19 of 20 heavily blurred copies",
      "team pipeline: orientation fix, resize and re-encode without exif data, resolution and lighting checks, then the team's yolo11s model via onnx runtime",
    ],
    stats: [{ value: "19/20", label: "heavy blur flagged, 0 good photos lost" }],
  },
  {
    slug: "studysearcher",
    title: "studysearcher",
    blurb: "full-stack app to find study buddies",
    year: "2025",
    role: "team of 4",
    tags: ["react", "node.js", "express", "postgresql", "socket.io"],
    cover: "/projects/studysearcher.mp4",
    shots: ["/projects/studysearcher.mp4"],
    summary:
      "a pern study-partner platform with profiles, matching by shared availability, real-time messaging and moderation.",
    impact:
      "finding someone in your class who is free when you are is surprisingly hard; matching on overlapping schedules makes it one click.",
    details: [
      "sql interval-overlap matching that pairs students by shared availability",
      "socket.io messaging with a conversation-open api that dedupes 1:1 chats and checks block lists",
      "transactional two-way blocking with cascading conversation deletion, covered by playwright e2e tests",
    ],
  },
  {
    slug: "blackhole",
    title: "black hole candidate analysis",
    blurb: "computational astrophysics research",
    year: "2024",
    role: "research intern · downing lab (asdrp)",
    tags: ["python", "numpy", "mcmc"],
    cover: "/projects/project-4.jpg",
    shots: ["/projects/project-4-2.jpg", "/projects/project-4.jpg"],
    links: [{ label: "related paper", href: "https://arxiv.org/abs/2412.06130" }],
    summary:
      "analyzed radial-velocity data for 11+ binary star systems that might hide a black hole companion.",
    impact:
      "a binary's orbit gives away a companion you can't see; fitting it carefully is how you tell a real black hole candidate from a false alarm.",
    details: [
      "python preprocessing and validation for noisy time-series observations",
      "bayesian mcmc orbit fitting (exofit) to validate orbital parameters for j0946 and v723 mon",
    ],
  },
];

/* The label/value table. The part people actually remember. */
export const facts = [
  { label: "currently", value: "building ampedai" },
  { label: "favorite album", value: "Mk.gee - Two Star and the Dream Police" },
  { label: "", value: "i like working out" },
];

/* Rapid-fire list. Short and a little unhinged. */
export const trivia = [
  "learn head  and data consultant | datares @ ucla",
  "active member of theta tau professional engineering fraternity",
  "fashion and student trends (FAST) @ UCLA",
];

/* Photos scattered through the about pile. Drop images in /public/about/
   and list them here. Add or remove freely — the pile re-scatters itself.
   `caption` is optional; leave it off and no caption strip is drawn. */
export const photos: { src: string; alt: string; caption?: string }[] = [
  { src: "/about/photo-01.jpg", alt: "replace me", caption: "" },
  { src: "/about/photo-02.jpg", alt: "replace me" },
  { src: "/about/photo-03.jpg", alt: "replace me", caption: "" },
  { src: "/about/photo-04.jpg", alt: "replace me" },
];

/* Spotify "now playing" card in the about pile.

   `endpoint` is the public URL of the Cloudflare Worker in /worker —
   it holds the credentials, so this URL is safe to commit. Leave it as
   an empty string and the card simply doesn't render, which is what you
   want until the Worker is deployed. See worker/README.md. */
export const spotify = {
  /* `||` not `??`: an unset CI variable arrives as an empty string, and
     that must fall through to the literal below rather than override it. */
  endpoint:
    process.env.NEXT_PUBLIC_SPOTIFY_ENDPOINT ||
    "https://spotify-now-playing.phiettran.workers.dev",
  /* How often the browser re-checks, in seconds. */
  pollSeconds: 30,
};
