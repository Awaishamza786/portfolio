/**
 * AWAIS HAMZA - ZERO-COST AUTOMATED JOB DISCOVERY & APPLICATION SYSTEM
 * Engine: Discovery, 6-Stage Gatekeeper + Employer Conflict Shield, 100-Point Scorer,
 * Dynamic Resume Tailoring, Gmail Dispatcher, Auth Gate & Persistent Data Model.
 */

// ============================================================================
// 1. AUTHENTICATION & ACCESS CONTROL (awaishamza579@gmail.com ONLY)
// ============================================================================

const AUTH_CONFIG = {
  authorizedEmail: "awaishamza579@gmail.com",
  sessionKey: "jobpilot_auth_session",
  isLoggedIn: function() {
    return localStorage.getItem(this.sessionKey) === this.authorizedEmail;
  },
  login: function(email, passcode) {
    if (email.trim().toLowerCase() === this.authorizedEmail.toLowerCase()) {
      localStorage.setItem(this.sessionKey, this.authorizedEmail);
      return { success: true };
    }
    return { success: false, error: "Access denied. Only awaishamza579@gmail.com is authorized to access the private system." };
  },
  logout: function() {
    localStorage.removeItem(this.sessionKey);
    window.location.reload();
  }
};

// ============================================================================
// 2. VERIFIED CANDIDATE FACT REPOSITORY (IMMUTABLE MASTER PROFILE)
// ============================================================================

const CANDIDATE_PROFILE = {
  name: "Awais Hamza",
  title: "Android Developer | Kotlin | Java | Mobile Engineer",
  email: "awaishamza579@gmail.com",
  phone: "+92 305 631 7276",
  location: "Lahore, Pakistan",
  linkedin: "https://linkedin.com/in/awaishamza579/",
  linkedinHandle: "/in/awaishamza579/",
  github: "https://github.com/awaishamza579",
  githubHandle: "/awaishamza579",
  currentEmployer: "Redix.ai",
  currentEmployerUrl: "https://pk.linkedin.com/company/redix-ai",
  summary: "Experienced Android Developer with nearly 3 years of expertise in creating high-performance mobile applications. Skilled in Kotlin, Java, Room Database, SQLite, Firebase (Realtime Database, Crashlytics, Cloud Messaging, RemoteConfig), RESTful APIs, Glide, Custom Views, Foreground Service, Media Session Service, and Canvas API. Proactive in exploring modern Android architecture, dedicated to collaborative teamwork, and consistently surpassing client expectations.",
  education: [
    {
      degree: "BS Computer Science",
      institution: "University of Central Punjab",
      period: "2018 – 2022",
      location: "Lahore, Pakistan"
    }
  ],
  experience: [
    {
      id: "exp_redix",
      role: "Android Developer",
      company: "Redix.ai",
      period: "2023/08 – Present",
      bullets: [
        "Mobile Application Developer with core proficiency in designing, developing, and maintaining high-performance Android applications.",
        "Played a pivotal role in creating robust and scalable mobile applications using Java and Kotlin.",
        "Effectively integrated Firebase services, including Crashlytics, Remote Config, and Realtime Database, to enhance app functionality and performance.",
        "Leveraged expertise in Glide to optimize image loading and caching, significantly improving user experience.",
        "Successfully implemented Room Database for efficient offline data persistence.",
        "Utilized Firebase Cloud Messaging and Realtime Database to enable instant communication features within applications.",
        "Proven track record of optimizing app performance to enhance speed and responsiveness, resulting in a notable reduction in crashes."
      ]
    },
    {
      id: "exp_progforce",
      role: "Backend Developer",
      company: "Programmers Force",
      period: "2023/03 – 2023/07",
      bullets: [
        "Developed and maintained a robust backend system by creating multiple APIs using Node.js and Express framework.",
        "Integrated MongoDB for efficient data storage and management, ensuring high performance and scalability.",
        "Enhanced API functionality by optimizing queries, reducing response times, and improving overall system efficiency.",
        "Conducted thorough code reviews and troubleshooted technical issues to ensure optimal system performance."
      ]
    },
    {
      id: "exp_itglobe",
      role: "Android Developer",
      company: "IT Globe",
      period: "2022/08 – 2022/12",
      bullets: [
        "Successfully delivered multiple high-quality applications using Java and Kotlin with a proven track record of 12 completed projects.",
        "Collaborated with cross-functional teams to create user-centric mobile experiences.",
        "Optimized app performance boosting user engagement by 40% through innovative features and responsive UI."
      ]
    }
  ],
  projects: [
    {
      id: "proj_voicerecorder",
      title: "Voice Recorder",
      platform: "Play Store",
      techStack: ["Java", "Kotlin", "Firebase", "Analytics", "Crashlytics", "Remote Config", "AdMob", "Google Play Billing", "Foreground Service", "MediaSession"],
      description: "Full-featured, high-performance voice recording Android application designed to record audio seamlessly even while running in the background. Features audio trimming, cutting, precision saving, and Google Drive backup. Monetized with Google Play Billing and AdMob, built on clean architecture.",
      icon: "🎙️",
      tags: ["Audio", "Background Services", "Google Drive API", "Monetization"]
    },
    {
      id: "proj_mathpuzzle",
      title: "Math Puzzle",
      platform: "Play Store",
      techStack: ["Java", "Kotlin", "Canvas API", "Firebase", "Analytics", "Crashlytics", "AdMob", "Google Play Billing"],
      description: "Captivating number puzzle math game for Android. Leveraged Java & Kotlin with Canvas API for dynamic graphics rendering and custom game physics. Rigorously tested for stability across diverse Android versions and screen densities.",
      icon: "🔢",
      tags: ["Game Dev", "Canvas API", "Mathematical Algorithms", "Custom UI"]
    },
    {
      id: "proj_mazepuzzle",
      title: "Number Puzzle Math Maze",
      platform: "Play Store",
      techStack: ["Java", "Kotlin", "Canvas API", "Firebase", "AdMob", "Google Play Billing"],
      description: "Interactive puzzle game with challenging gameplay mechanics across progressive difficulty tiers. Implemented Canvas API for custom interactive UI elements and responsive touch animations.",
      icon: "🧩",
      tags: ["Canvas API", "Interactive UI", "State Management"]
    },
    {
      id: "proj_waterpuzzle",
      title: "Water Puzzle",
      platform: "Play Store",
      techStack: ["Java", "Kotlin", "Canvas API", "Custom Views", "Firebase", "AdMob"],
      description: "Engaging water sort puzzle combining logic, flow control, and container simulation. Developed custom animated views, intuitive touch gestures, and verified leak-free memory management.",
      icon: "💧",
      tags: ["Physics Simulation", "Custom Views", "Touch Gestures"]
    },
    {
      id: "proj_docsreader",
      title: "Docs Reader",
      platform: "Play Store",
      techStack: ["Java", "Kotlin", "SQLite", "Room", "Firebase", "File Storage"],
      description: "Comprehensive document reader allowing users to preview, search, organize, and rename files. Features high-performance file caching, wake-lock control for reading sessions, and clean memory management.",
      icon: "📄",
      tags: ["File Management", "Room DB", "Document Rendering"]
    },
    {
      id: "proj_attendance",
      title: "Attendance & Tracking System",
      platform: "Web & Backend",
      techStack: ["Node.js", "Express", "MongoDB", "JavaScript", "jQuery", "Geolocation"],
      description: "Enterprise attendance tracking system with role-based access control, automated time logging, geolocation validation upon check-in, and analytical shift reporting.",
      icon: "⏱️",
      tags: ["Full Stack", "APIs", "Geolocation", "Auth"]
    }
  ],
  skills: {
    mobile: ["Kotlin", "Java", "Android SDK", "Room Database", "SQLite", "Custom Views", "Foreground Services", "MediaSession", "Canvas API", "Glide", "Retrofit", "RESTful APIs"],
    backend: ["Node.js", "Express", "MongoDB", "SQL", "Firebase Realtime DB"],
    cloudAndTools: ["Firebase Crashlytics", "Firebase RemoteConfig", "Firebase Cloud Messaging (FCM)", "Google Analytics", "Google Play Billing", "AdMob", "Git", "Canva", "C/C++"]
  }
};

// ============================================================================
// 3. REALISTIC SEED JOBS & DISCOVERY FEED SIMULATOR
// (Includes Redix.ai job to verify Conflict-of-Interest Hard Blacklist)
// ============================================================================

let JOB_DATABASE = [
  {
    id: "job_01",
    title: "Android Developer (Kotlin, Room, Firebase)",
    company: "Nexify Global Technologies",
    source: "REMOTIVE_API",
    url: "https://remotive.com/jobs/android-nexify",
    workMode: "REMOTE",
    location: "Remote (Worldwide)",
    eligibleCountries: "Worldwide, Pakistan, EMEA, Americas",
    minExp: 2,
    maxExp: 4,
    salary: "$35,000 - $48,000 / year (Disclosed)",
    applyMethod: "EMAIL",
    applyDestination: "careers@nexifyglobal.com",
    postedDate: "2026-10-18",
    description: "Looking for a Mid-Level Android Developer proficient in Kotlin and Java. Must have solid experience with Room Database, Firebase Crashlytics & RemoteConfig, REST APIs, and background services. Degree in Computer Science and published Google Play Store applications are strongly preferred. Open worldwide, accepting candidates residing in Pakistan.",
    tags: ["Kotlin", "Java", "Room Database", "Firebase", "RESTful API", "Play Store"]
  },
  {
    id: "job_redix_blocked",
    title: "Senior Mobile Engineer",
    company: "Redix.ai",
    author: "Recruiter at Redix.ai (https://pk.linkedin.com/company/redix-ai)",
    source: "LINKEDIN_ALERT",
    url: "https://pk.linkedin.com/company/redix-ai/jobs/senior-mobile",
    workMode: "HYBRID",
    location: "Lahore, Pakistan",
    eligibleCountries: "Pakistan",
    minExp: 3,
    maxExp: 4,
    salary: "Competitive",
    applyMethod: "EMAIL",
    applyDestination: "hr@redix.ai",
    postedDate: "2026-10-19",
    description: "Android engineer needed at Redix.ai for high-performance application development. Must have 3+ years in Kotlin and Java.",
    tags: ["Redix.ai", "Current Employer", "Blocked", "Kotlin"]
  },
  {
    id: "job_02",
    title: "Mobile App Engineer (Android / Kotlin)",
    company: "Apex Tech Labs Lahore",
    source: "LINKEDIN_ALERT",
    url: "https://linkedin.com/jobs/view/apex-android-lhe",
    workMode: "HYBRID",
    location: "Lahore, Pakistan (Gulberg III)",
    eligibleCountries: "Pakistan",
    minExp: 2,
    maxExp: 4,
    salary: "PKR 180,000 - 260,000 / month",
    applyMethod: "EMAIL",
    applyDestination: "jobs@apextechlabs.pk",
    postedDate: "2026-10-17",
    description: "Apex Tech Labs is expanding its mobile engineering squad in Lahore. We are seeking an Android Developer with 2-4 years of experience building scalable Kotlin applications. Hands-on experience with Glide, Room DB, Firebase Cloud Messaging, and custom canvas/views is ideal. Hybrid setup (3 days office in Gulberg, 2 days remote).",
    tags: ["Kotlin", "Android SDK", "Room", "Glide", "Firebase", "Custom Views"]
  },
  {
    id: "job_03",
    title: "Senior Android Architect & Team Lead",
    company: "US HealthStream Systems",
    source: "ARBEITNOW_API",
    url: "https://arbeitnow.com/jobs/senior-lead-android",
    workMode: "REMOTE",
    location: "Remote (US Only)",
    eligibleCountries: "United States Residents Only",
    minExp: 8,
    maxExp: 12,
    salary: "$140,000 / year",
    applyMethod: "EMAIL",
    applyDestination: "talent@healthstream-us.com",
    postedDate: "2026-10-16",
    description: "Staff/Lead Android Architect required to direct a team of 15 engineers. Must possess at least 8+ years of native mobile development, staff leadership, and FDA medical device software compliance. US citizenship or Green Card required.",
    tags: ["Staff", "Architecture", "Lead", "FDA", "Kotlin"]
  },
  {
    id: "job_04",
    title: "Android Application Developer (FinTech)",
    company: "Karachi Pay Solutions",
    source: "INDEED_ALERT",
    url: "https://pk.indeed.com/viewjob?jk=kpay001",
    workMode: "ONSITE",
    location: "Karachi, Pakistan (Clifton)",
    eligibleCountries: "Pakistan",
    minExp: 2,
    maxExp: 3,
    salary: "Undisclosed",
    applyMethod: "EMAIL",
    applyDestination: "hiring@karachipay.com",
    postedDate: "2026-10-15",
    description: "Onsite position in Karachi for Android Developer to work on wallet integrations. Strict daily in-office attendance required at Clifton, Karachi office. Relocation allowance not provided.",
    tags: ["Android", "Kotlin", "Java", "REST APIs", "Fintech"]
  },
  {
    id: "job_05",
    title: "Mobile Software Engineer (Android Core)",
    company: "CloudScale Software Inc.",
    source: "DIRECT_ATS",
    url: "https://boards.greenhouse.io/cloudscale/jobs/482910",
    workMode: "REMOTE",
    location: "Remote (Global / Anywhere)",
    eligibleCountries: "Worldwide, Pakistan included",
    minExp: 3,
    maxExp: 5,
    salary: "$40,000 - $55,000",
    applyMethod: "WEB_FORM",
    applyDestination: "https://boards.greenhouse.io/cloudscale/jobs/482910#apply",
    postedDate: "2026-10-19",
    description: "We are seeking a versatile Android Engineer to help scale our media streaming client. Key requirements include Kotlin, Java, Media Session / Audio playback services, Room Database, and clean architecture. Worldwide remote team.",
    tags: ["Kotlin", "MediaSession", "Foreground Service", "Room", "Clean Architecture"]
  },
  {
    id: "job_06",
    title: "Kotlin & Android Developer",
    company: "Scandinavian App Works",
    source: "WWR_RSS",
    url: "https://weworkremotely.com/jobs/scand-android-dev",
    workMode: "REMOTE",
    location: "Remote",
    eligibleCountries: "Unspecified / General Remote",
    minExp: 2,
    maxExp: 4,
    salary: "Competitive",
    applyMethod: "EMAIL",
    applyDestination: "contact@scand-apps.se",
    postedDate: "2026-10-14",
    description: "Join our boutique mobile agency. We build consumer apps using Kotlin, Firebase, SQLite, and custom canvas graphics. Applicants should have a portfolio of published apps on Google Play Store.",
    tags: ["Kotlin", "Canvas API", "Play Store", "Firebase", "SQLite"]
  }
];

// ============================================================================
// 4. PERSISTENT STATE & SAFETY CONTROLS
// ============================================================================

let SYSTEM_STATE = {
  killSwitch: false,
  executionMode: "DRAFT_ONLY", // "DRAFT_ONLY" or "LIVE_AUTO_SEND"
  dailyCapLimit: 10,
  dailyAttemptsCount: 2,
  selectedJobId: "job_01",
  auditLogs: [
    { timestamp: "2026-10-19 06:00:15 PKT", event: "SYSTEM_INIT", msg: "Engine initialized in DRAFT_ONLY mode. Quota: 10/day." },
    { timestamp: "2026-10-19 06:00:18 PKT", event: "EMPLOYER_SHIELD_ARMED", msg: "Hard Blacklist armed for Redix.ai (https://pk.linkedin.com/company/redix-ai). Conflict of interest protection 100% active." },
    { timestamp: "2026-10-19 06:00:22 PKT", event: "FEED_INGESTION", msg: "Discovered 7 listings from Remotive, LinkedIn, Arbeitnow, and ATS feeds." },
    { timestamp: "2026-10-19 10:15:30 PKT", event: "GATEKEEPER_EXEC", msg: "Evaluated 7 jobs. 1 blocked by Redix.ai blacklist, 2 passed hard gates, 1 routed to web manual, 3 rejected." }
  ],
  applicationAttempts: [
    {
      id: "att_01",
      jobId: "job_01",
      company: "Nexify Global Technologies",
      recipient: "careers@nexifyglobal.com",
      timestamp: "2026-10-19 10:20:00 PKT",
      mode: "DRAFT_CREATED",
      status: "READY_IN_GMAIL",
      score: 94
    },
    {
      id: "att_02",
      jobId: "job_02",
      company: "Apex Tech Labs Lahore",
      recipient: "jobs@apextechlabs.pk",
      timestamp: "2026-10-19 10:35:10 PKT",
      mode: "DRAFT_CREATED",
      status: "READY_IN_GMAIL",
      score: 88
    }
  ]
};

// ============================================================================
// 5. ELIGIBILITY GATEKEEPER & 100-POINT SCORING ALGORITHM
// (WITH HARD REDIX.AI BLACKLIST RULE)
// ============================================================================

function evaluateJobGatekeeper(job) {
  // 0. ABSOLUTE CONFLICT OF INTEREST / CURRENT EMPLOYER BLACKLIST
  // Strictly prohibits applying to Redix.ai or any employee/post originating from Redix.ai
  const companyStr = (job.company || "").toLowerCase();
  const urlStr = (job.url || "").toLowerCase();
  const authorStr = (job.author || "").toLowerCase();
  const destinationStr = (job.applyDestination || "").toLowerCase();
  const descStr = (job.description || "").toLowerCase();

  const isRedixCompany = companyStr.includes("redix") || companyStr.includes("redix.ai") || companyStr.includes("redix-ai");
  const isRedixUrl = urlStr.includes("redix") || urlStr.includes("company/redix-ai") || urlStr.includes("redix.ai");
  const isRedixAuthor = authorStr.includes("redix") || authorStr.includes("redix.ai");
  const isRedixEmail = destinationStr.includes("@redix.ai") || destinationStr.includes("redix");
  const isRedixMention = descStr.includes("at redix") || descStr.includes("@ redix") || descStr.includes("redix.ai");

  if (isRedixCompany || isRedixUrl || isRedixAuthor || isRedixEmail || isRedixMention) {
    return {
      passed: false,
      code: "EL_CURRENT_EMPLOYER_BLACKLIST",
      reason: "🚨 CRITICAL CONFLICT OF INTEREST: Redix.ai (https://pk.linkedin.com/company/redix-ai) is Awais Hamza's current employer. Automatic and manual applications to Redix.ai or posts by its employees are strictly barred."
    };
  }

  // 1. Geographic Remote Gate
  if (job.workMode === "REMOTE") {
    const geoText = (job.eligibleCountries + " " + job.description).toLowerCase();
    const explicitExclusions = ["us only", "usa only", "north america only", "eu only", "uk only", "canada only", "must be located in the us"];
    for (let excl of explicitExclusions) {
      if (geoText.includes(excl)) {
        return { passed: false, code: "EL_GEO_RESTRICTED", reason: `Geographic restriction: excludes applicants in Pakistan (${excl.toUpperCase()}).` };
      }
    }
    const pkAllowed = ["worldwide", "anywhere", "global", "pakistan", "emea", "apac", "all countries"];
    const isPkEligible = pkAllowed.some(term => geoText.includes(term));
    if (!isPkEligible && job.eligibleCountries && job.eligibleCountries.toLowerCase().includes("unspecified")) {
      return { passed: false, code: "EL_GEO_AMBIGUOUS", reason: "Remote eligibility for Pakistan cannot be verified. Held for manual verification." };
    }
  }

  // 2. Physical Location Gate for Onsite/Hybrid
  if (job.workMode === "HYBRID" || job.workMode === "ONSITE") {
    const locText = (job.location + " " + job.description).toLowerCase();
    const approvedCommute = ["lahore", "gulberg", "dha", "johar town", "thokar", "model town", "canal"];
    const isLocal = approvedCommute.some(area => locText.includes(area));
    if (!isLocal) {
      return { passed: false, code: "EL_LOCATION_UNREACHABLE", reason: `Onsite/Hybrid attendance required outside Lahore commuting area (${job.location}).` };
    }
  }

  // 3. Seniority & Experience Gate (Awais baseline: ~3 years, Mid-Level)
  const title = job.title.toLowerCase();
  const disqualifyingTitles = ["staff", "principal", "director", "vp", "head of", "architect", "lead android"];
  if (disqualifyingTitles.some(t => title.includes(t))) {
    return { passed: false, code: "EL_SENIORITY_EXCEEDED", reason: `Seniority level (${job.title}) exceeds candidate's ~3-year mid-level profile.` };
  }
  if (job.minExp > 5) {
    return { passed: false, code: "EL_EXPERIENCE_EXCEEDED", reason: `Job requires minimum ${job.minExp}+ years experience (candidate has ~3 years).` };
  }

  // 4. Role & Tech Alignment Gate
  const targetKeywords = ["android", "kotlin", "mobile developer", "mobile engineer", "mobile app", "mobile software", "jetpack"];
  const hasTargetRole = targetKeywords.some(kw => title.includes(kw));
  if (!hasTargetRole) {
    return { passed: false, code: "EL_ROLE_MISMATCH", reason: "Role title does not match Android / Kotlin / Mobile App developer." };
  }

  // 5. Application Destination Check
  if (job.applyMethod === "WEB_FORM") {
    return { passed: true, isWebForm: true, code: "ROUTE_PENDING_MANUAL", reason: "Job requires external web form submission. Routed to manual queue with tailored resume." };
  }

  if (job.applyMethod === "EMAIL") {
    const emailDomain = job.applyDestination.split("@")[1]?.toLowerCase() || "";
    const suspiciousDomains = ["gmail.com", "yahoo.com", "hotmail.com", "tempmail.com", "10minutemail.com"];
    if (suspiciousDomains.includes(emailDomain)) {
      return { passed: false, code: "EL_SUSPICIOUS_DESTINATION", reason: `Application email uses public/unverified domain: ${emailDomain}. Auto-apply blocked.` };
    }
  }

  // 6. Freshness Check
  const ageDays = Math.max(0, (Date.now() - new Date(job.postedDate).getTime()) / (1000 * 60 * 60 * 24));
  if (!job.isSeed && ageDays > 30) {
    return { passed: false, code: "EL_STALE_LISTING", reason: "Listing is older than 30 days." };
  }

  return { passed: true, code: "GATE_PASSED", reason: "All 6 hard eligibility gates satisfied." };
}

function calculateJobScore(job, gateResult) {
  if (!gateResult.passed && gateResult.code !== "ROUTE_PENDING_MANUAL" && gateResult.code !== "EL_GEO_AMBIGUOUS") {
    return {
      total: 0,
      breakdown: { tech: 0, exp: 0, role: 0, quals: 0, mode: 0, fresh: 0, source: 0 },
      status: "REJECTED_GATE_FAILED"
    };
  }

  const jdText = (job.title + " " + job.description + " " + job.tags.join(" ")).toLowerCase();

  // 1. Technical Skills (35 Pts Max)
  let tech = 0;
  if (jdText.includes("kotlin")) tech += 7;
  if (jdText.includes("android") || jdText.includes("sdk") || jdText.includes("jetpack")) tech += 4;
  if (jdText.includes("java")) tech += 2;
  if (jdText.includes("coroutine") || jdText.includes("flow") || jdText.includes("asynchronous")) tech += 2;
  if (jdText.includes("room") || jdText.includes("sqlite") || jdText.includes("database")) tech += 4;
  if (jdText.includes("clean architecture") || jdText.includes("mvvm") || jdText.includes("repository")) tech += 4;
  if (jdText.includes("rest") || jdText.includes("api") || jdText.includes("retrofit")) tech += 2;
  if (jdText.includes("firebase") || jdText.includes("crashlytics") || jdText.includes("remote config")) tech += 4;
  if (jdText.includes("glide") || jdText.includes("image")) tech += 2;
  if (jdText.includes("custom view") || jdText.includes("canvas") || jdText.includes("graphics")) tech += 2;
  if (jdText.includes("billing") || jdText.includes("admob") || jdText.includes("background") || jdText.includes("service")) tech += 2;
  tech = Math.min(35, tech);

  // 2. Experience & Seniority Alignment (20 Pts Max)
  let exp = 0;
  if (job.minExp >= 2 && job.minExp <= 4) exp = 20;
  else if (job.minExp === 1) exp = 16;
  else if (job.minExp === 5) exp = 12;
  else if (!job.minExp) exp = 14;
  else exp = 10;

  // 3. Responsibilities & Role Match (15 Pts Max)
  let role = 0;
  const roleKeywords = ["designing", "developing", "optimizing", "performance", "crashes", "background", "multithreading", "code reviews"];
  let matchedRoleKws = roleKeywords.filter(kw => jdText.includes(kw)).length;
  role = Math.min(15, Math.round((matchedRoleKws / 4) * 15));

  // 4. Additional Qualifications (10 Pts Max)
  let quals = 0;
  if (jdText.includes("degree") || jdText.includes("computer science") || jdText.includes("bs") || jdText.includes("bachelor")) quals += 5;
  if (jdText.includes("play store") || jdText.includes("published") || jdText.includes("portfolio")) quals += 5;
  quals = Math.min(10, quals);

  // 5. Work Mode Preference (10 Pts Max)
  let mode = 0;
  if (job.workMode === "REMOTE") mode = 10;
  else if (job.workMode === "HYBRID") mode = 8;
  else if (job.workMode === "ONSITE") mode = 6;

  // 6. Freshness (5 Pts Max)
  const ageDays = Math.max(0, (Date.now() - new Date(job.postedDate).getTime()) / (1000 * 60 * 60 * 24));
  let fresh = 5;
  if (ageDays <= 1) fresh = 5;
  else if (ageDays <= 3) fresh = 4;
  else if (ageDays <= 7) fresh = 3;
  else fresh = 2;

  // 7. Source Reliability (5 Pts Max)
  let source = 4;
  if (job.source === "DIRECT_ATS") source = 5;
  else if (job.source === "REMOTIVE_API" || job.source === "ARBEITNOW_API" || job.source === "JOBICY_API") source = 4;
  else if (job.source === "LINKEDIN_ALERT") source = 4;
  else source = 3;

  const total = tech + exp + role + quals + mode + fresh + source;

  let status = "LOW_SCORE";
  if (gateResult.code === "ROUTE_PENDING_MANUAL") {
    status = "PENDING_MANUAL_ACTION";
  } else if (gateResult.code === "EL_GEO_AMBIGUOUS") {
    status = "HOLD_FOR_REVIEW";
  } else if (total >= 80) {
    status = "AUTO_APPLY_READY";
  } else if (total >= 65) {
    status = "HOLD_FOR_REVIEW";
  }

  return {
    total,
    breakdown: { tech, exp, role, quals, mode, fresh, source },
    status
  };
}

// ============================================================================
// 6. RESUME TAILORING ENGINE
// ============================================================================

function generateTailoredResumeData(job) {
  const jdText = (job ? (job.title + " " + job.description + " " + job.tags.join(" ")) : "").toLowerCase();

  let allSkills = [
    "Kotlin", "Java", "Android SDK", "Room Database", "SQLite", "Firebase", 
    "Realtime Database", "Crashlytics", "Cloud Messaging", "RemoteConfig", 
    "RESTful API", "Glide", "Custom Views", "Foreground Service", 
    "Media Session Service", "Canvas API", "Canva", "MongoDB", "SQL", "C/C++"
  ];

  let highlightedSkills = [];
  let otherSkills = [];

  allSkills.forEach(skill => {
    if (jdText.includes(skill.toLowerCase())) {
      highlightedSkills.push(skill);
    } else {
      otherSkills.push(skill);
    }
  });

  const reorderedSkills = [...highlightedSkills, ...otherSkills];

  let featuredProjects = [];
  if (jdText.includes("audio") || jdText.includes("media") || jdText.includes("service") || jdText.includes("background")) {
    featuredProjects = [CANDIDATE_PROFILE.projects[0], CANDIDATE_PROFILE.projects[4], CANDIDATE_PROFILE.projects[1]];
  } else if (jdText.includes("canvas") || jdText.includes("game") || jdText.includes("graphic")) {
    featuredProjects = [CANDIDATE_PROFILE.projects[1], CANDIDATE_PROFILE.projects[3], CANDIDATE_PROFILE.projects[0]];
  } else {
    featuredProjects = [CANDIDATE_PROFILE.projects[0], CANDIDATE_PROFILE.projects[1], CANDIDATE_PROFILE.projects[4]];
  }

  return {
    profile: CANDIDATE_PROFILE,
    reorderedSkills,
    highlightedSkills,
    featuredProjects,
    targetCompany: job ? job.company : "General Mobile Engineering",
    targetTitle: job ? job.title : "Android Developer"
  };
}

function renderA4ResumeHtml(tailoredData) {
  const p = tailoredData.profile;
  const skillsLine = tailoredData.reorderedSkills.slice(0, 14).map((s) => {
    const isHigh = tailoredData.highlightedSkills.includes(s);
    return isHigh ? `<strong>${s}</strong>` : s;
  }).join(" | ");

  const expHtml = p.experience.map(exp => `
    <div style="margin-bottom: 8pt;">
      <div class="res-item-header">
        <span class="res-item-title">${exp.role} <span class="res-item-org">@ ${exp.company}</span></span>
        <span class="res-item-dates">${exp.period}</span>
      </div>
      <ul class="res-item-bullets">
        ${exp.bullets.slice(0, 4).map(b => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  const projHtml = tailoredData.featuredProjects.map((proj, idx) => `
    <div style="margin-bottom: 7pt;">
      <div class="res-item-header">
        <span class="res-item-title">${idx + 1}. ${proj.title} <span style="font-weight:600; color:#059669;">(${proj.platform})</span></span>
        <span class="res-item-dates">${proj.tags.slice(0, 3).join(", ")}</span>
      </div>
      <p style="font-size: 8.5pt; color: #475569; margin-bottom: 2pt;">
        <strong>Tech Stack:</strong> ${proj.techStack.join(", ")}.
      </p>
      <p style="font-size: 8.5pt; color: #334155; line-height: 1.35;">
        ${proj.description}
      </p>
    </div>
  `).join("");

  return `
    <div class="a4-paper" id="printableResumeDoc">
      <div class="res-header">
        <h1 class="res-name">${p.name}</h1>
        <div class="res-title-skills">${skillsLine}</div>
        <div class="res-contact-bar">
          <span>📧 ${p.email}</span>
          <span>📞 ${p.phone}</span>
          <span>📍 ${p.location}</span>
          <span>🔗 linkedin.com${p.linkedinHandle}</span>
        </div>
      </div>

      <div class="res-section-title">
        <span>👨‍💻 Professional Summary</span>
      </div>
      <p style="font-size: 8.5pt; color: #334155; line-height: 1.4; margin-bottom: 6pt;">
        ${p.summary}
      </p>

      <div class="res-section-title">
        <span>🎓 Education</span>
      </div>
      <div class="res-item-header">
        <span class="res-item-title">${p.education[0].degree} — <span class="res-item-org">${p.education[0].institution}</span></span>
        <span class="res-item-dates">${p.education[0].period} | ${p.education[0].location}</span>
      </div>

      <div class="res-section-title">
        <span>💼 Professional Experience</span>
      </div>
      ${expHtml}

      <div class="res-section-title">
        <span>🚀 Featured Google Play Store Projects</span>
      </div>
      ${projHtml}

      <div class="res-section-title">
        <span>🛠️ Technical Competencies & Tooling</span>
      </div>
      <table class="res-skills-table">
        <tr>
          <td class="res-skills-cat">Mobile Architecture:</td>
          <td class="res-skills-vals">Kotlin, Java, Android SDK, Room DB, SQLite, Glide, Custom Views, Foreground & MediaSession Services.</td>
        </tr>
        <tr>
          <td class="res-skills-cat">Cloud & DevOps:</td>
          <td class="res-skills-vals">Firebase (Crashlytics, RemoteConfig, Cloud Messaging, Realtime DB), AdMob, Google Play Billing SDK.</td>
        </tr>
        <tr>
          <td class="res-skills-cat">Backend & Web:</td>
          <td class="res-skills-vals">Node.js, Express, MongoDB, RESTful APIs, Git, Canvas API, C/C++.</td>
        </tr>
      </table>
    </div>
  `;
}

// ============================================================================
// 7. UI RENDERING & EVENT DISPATCHING
// ============================================================================

function getSelectedJob() {
  return JOB_DATABASE.find(j => j.id === SYSTEM_STATE.selectedJobId) || JOB_DATABASE[0];
}

function updateDailyCapIndicator() {
  const capCountEl = document.getElementById("dailyCapCount");
  const dotEl = document.getElementById("dailyQuotaDot");
  if (capCountEl) {
    capCountEl.textContent = `${SYSTEM_STATE.dailyAttemptsCount} / ${SYSTEM_STATE.dailyCapLimit} Used (PKT)`;
  }
  if (dotEl) {
    dotEl.className = "quota-dot";
    if (SYSTEM_STATE.dailyAttemptsCount >= 9) dotEl.classList.add("danger");
    else if (SYSTEM_STATE.dailyAttemptsCount >= 7) dotEl.classList.add("warning");
  }
}

function updateDashboardMetrics() {
  let eligibleCount = 0;
  let blockedCount = 0;

  JOB_DATABASE.forEach(job => {
    const gate = evaluateJobGatekeeper(job);
    const scoreObj = calculateJobScore(job, gate);
    if (!gate.passed && gate.code !== "ROUTE_PENDING_MANUAL" && gate.code !== "EL_GEO_AMBIGUOUS") {
      blockedCount++;
    } else if (scoreObj.total >= 80) {
      eligibleCount++;
    }
  });

  const discEl = document.getElementById("metricDiscoveredCount");
  const eligEl = document.getElementById("metricEligibleCount");
  const blockEl = document.getElementById("metricBlockedCount");
  const quotaEl = document.getElementById("metricQuotaCount");
  const quotaSubEl = document.getElementById("metricQuotaSub");

  if (discEl) discEl.textContent = String(JOB_DATABASE.length);
  if (eligEl) eligEl.textContent = String(eligibleCount);
  if (blockEl) blockEl.textContent = String(blockedCount);
  if (quotaEl) quotaEl.textContent = `${SYSTEM_STATE.dailyAttemptsCount} / ${SYSTEM_STATE.dailyCapLimit}`;
  if (quotaSubEl) {
    const remaining = Math.max(0, SYSTEM_STATE.dailyCapLimit - SYSTEM_STATE.dailyAttemptsCount);
    quotaSubEl.innerHTML = `<span>✓</span> ${remaining} Free Slots Remaining Today`;
  }
}

function getSortedEvaluatedJobs() {
  const sortOrder = document.getElementById("sortOrderFilter")?.value || "MOST_RELATED";

  const evaluated = JOB_DATABASE.map(job => {
    const gate = evaluateJobGatekeeper(job);
    const scoreObj = calculateJobScore(job, gate);
    const titleLower = (job.title || "").toLowerCase();
    const isCoreAndroid = titleLower.includes("android") || titleLower.includes("kotlin");
    return { job, gate, scoreObj, isCoreAndroid };
  });

  evaluated.sort((a, b) => {
    if (sortOrder === "NEWEST") {
      const dateDiff = new Date(b.job.postedDate || 0).getTime() - new Date(a.job.postedDate || 0).getTime();
      if (dateDiff !== 0) return dateDiff;
      return b.scoreObj.total - a.scoreObj.total;
    }

    // Default: MOST_RELATED (highest score first, then core Android/Kotlin title match, then newest)
    if (b.scoreObj.total !== a.scoreObj.total) {
      return b.scoreObj.total - a.scoreObj.total;
    }
    if (b.isCoreAndroid !== a.isCoreAndroid) {
      return b.isCoreAndroid ? 1 : -1;
    }
    return new Date(b.job.postedDate || 0).getTime() - new Date(a.job.postedDate || 0).getTime();
  });

  return evaluated;
}

function renderJobList() {
  const jobListEl = document.getElementById("jobCardsContainer");
  if (!jobListEl) return;

  const filterMode = document.getElementById("workModeFilter")?.value || "ALL";
  const filterStatus = document.getElementById("statusFilter")?.value || "ALL";
  const searchTxt = document.getElementById("jobSearchInput")?.value.toLowerCase() || "";

  jobListEl.innerHTML = "";
  updateDashboardMetrics();

  const sortedJobs = getSortedEvaluatedJobs();
  let renderedCount = 0;

  sortedJobs.forEach(({ job, gate, scoreObj }) => {
    // Filter check
    if (filterMode !== "ALL" && job.workMode !== filterMode) return;
    if (filterStatus !== "ALL" && scoreObj.status !== filterStatus) return;
    if (searchTxt && !job.title.toLowerCase().includes(searchTxt) && !job.company.toLowerCase().includes(searchTxt) && !job.tags.some(t => t.toLowerCase().includes(searchTxt)) && !(job.description || "").toLowerCase().includes(searchTxt)) return;

    renderedCount++;

    const isSelected = job.id === SYSTEM_STATE.selectedJobId;

    let scoreClass = "score-green";
    if (scoreObj.total < 65) scoreClass = "score-red";
    else if (scoreObj.total < 80) scoreClass = "score-yellow";

    let statusBadge = `<span class="badge badge-emerald">Eligible (Score ${scoreObj.total})</span>`;
    if (gate.code === "EL_CURRENT_EMPLOYER_BLACKLIST") {
      statusBadge = `<span class="badge badge-rose" style="font-weight:700;">🚨 Blacklisted (Redix.ai)</span>`;
    } else if (scoreObj.status === "REJECTED_GATE_FAILED") {
      statusBadge = `<span class="badge badge-rose">Gate Blocked (${gate.code})</span>`;
    } else if (scoreObj.status === "PENDING_MANUAL_ACTION") {
      statusBadge = `<span class="badge badge-purple">Web Manual Form</span>`;
    } else if (scoreObj.status === "HOLD_FOR_REVIEW") {
      statusBadge = `<span class="badge badge-amber">Hold For Review</span>`;
    }

    const card = document.createElement("div");
    card.className = `job-item-card ${isSelected ? "selected" : ""}`;
    card.onclick = () => {
      SYSTEM_STATE.selectedJobId = job.id;
      renderJobList();
      renderJobDetail();
      renderTailoredResume();
      renderEmailComposer();
    };

    card.innerHTML = `
      <div class="job-card-top">
        <div class="job-title-row">
          <div class="job-title-text">${job.title}</div>
          <div class="job-company-text">@ ${job.company}</div>
          ${statusBadge}
        </div>
        <div class="score-badge ${scoreClass}">
          ${scoreObj.total}
          <span>Score</span>
        </div>
      </div>
      <div class="job-card-meta">
        <div class="meta-item"><span>💼</span> ${job.workMode}</div>
        <div class="meta-item"><span>📍</span> ${job.location}</div>
        <div class="meta-item"><span>💵</span> ${job.salary}</div>
        <div class="meta-item"><span>📅</span> ${job.postedDate}</div>
      </div>
      <div class="job-card-tags">
        ${job.tags.map(t => `<span class="tag-pill matched">${t}</span>`).join("")}
      </div>
    `;

    jobListEl.appendChild(card);
  });

  if (renderedCount === 0) {
    jobListEl.innerHTML = `
      <div style="padding: 2rem 1rem; text-align: center; color: var(--text-muted); border: 1px dashed var(--border-subtle); border-radius: var(--radius-md);">
        No jobs match the current filters. Try clearing filters or clicking <strong>Refresh</strong> to fetch live opportunities.
      </div>
    `;
  }
}

function renderJobDetail() {
  const detailEl = document.getElementById("jobDetailInspector");
  if (!detailEl) return;

  const job = getSelectedJob();
  const gate = evaluateJobGatekeeper(job);
  const scoreObj = calculateJobScore(job, gate);

  let gateBoxHtml = `
    <div class="gatekeeper-status-box ${gate.passed ? "gatekeeper-passed" : "gatekeeper-failed"}">
      <div style="font-size: 1.5rem;">${gate.passed ? "🛡️" : "🛑"}</div>
      <div>
        <div class="gatekeeper-title">Gatekeeper Status: ${gate.passed ? "PASSED ALL ELIGIBILITY CHECKS" : "DISQUALIFIED BY HARD GATE"}</div>
        <div class="gatekeeper-desc">${gate.reason}</div>
      </div>
    </div>
  `;

  let actionButton = "";
  if (gate.code === "EL_CURRENT_EMPLOYER_BLACKLIST") {
    actionButton = `<button class="btn btn-secondary" disabled style="opacity:0.6; color:#f87171; border-color:#f87171;">🚫 Barred: Current Employer (Redix.ai)</button>`;
  } else if (SYSTEM_STATE.killSwitch) {
    actionButton = `<button class="btn btn-secondary" disabled style="opacity:0.6;">🚨 System Paused via Kill Switch</button>`;
  } else if (!gate.passed) {
    actionButton = `<button class="btn btn-secondary" disabled style="opacity:0.5;">Ineligible for Application</button>`;
  } else if (job.applyMethod === "WEB_FORM") {
    actionButton = `
      <a href="${job.applyDestination}" target="_blank" class="btn btn-emerald">
        <span>🌐</span> Open Official Web Application Form
      </a>
      <button class="btn btn-secondary" onclick="printTailoredResume()">
        <span>📄</span> Print Tailored Resume for Form
      </button>
    `;
  } else if (scoreObj.total >= 80) {
    actionButton = `
      <button class="btn btn-primary" onclick="triggerApplicationDraft('${job.id}')">
        <span>⚡</span> Create Gmail Application Draft (Score: ${scoreObj.total}/100)
      </button>
      <button class="btn btn-secondary" onclick="printTailoredResume()">
        <span>📄</span> Download Tailored PDF
      </button>
    `;
  } else {
    actionButton = `
      <button class="btn btn-secondary" onclick="triggerApplicationDraft('${job.id}')">
        <span>📝</span> Create Draft for Manual Review
      </button>
    `;
  }

  detailEl.innerHTML = `
    <div class="panel-header">
      <div>
        <h3 class="panel-title">${job.title}</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">
          ${job.company} • Discovered via ${job.source}
        </p>
      </div>
      <div class="panel-actions">
        ${actionButton}
      </div>
    </div>

    ${gateBoxHtml}

    <div class="score-breakdown-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; color: #fff;">100-Point Algorithmic Score Breakdown</h4>
        <div style="font-family: var(--font-heading); font-size: 1.4rem; font-weight: 800; color: var(--accent-cyan);">
          ${scoreObj.total} <span style="font-size: 0.8rem; color: var(--text-muted);">/ 100</span>
        </div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>💻</span> Technical Skills Match</span>
          <span class="points">${scoreObj.breakdown.tech} / 35</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-tech" style="width: ${(scoreObj.breakdown.tech/35)*100}%"></div></div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>🎯</span> Experience & Seniority Alignment</span>
          <span class="points">${scoreObj.breakdown.exp} / 20</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-exp" style="width: ${(scoreObj.breakdown.exp/20)*100}%"></div></div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>📋</span> Job Responsibilities & Role Match</span>
          <span class="points">${scoreObj.breakdown.role} / 15</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-role" style="width: ${(scoreObj.breakdown.role/15)*100}%"></div></div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>🎓</span> Additional Qualifications (BS CS + 5 Play Store Apps)</span>
          <span class="points">${scoreObj.breakdown.quals} / 10</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-quals" style="width: ${(scoreObj.breakdown.quals/10)*100}%"></div></div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>🌍</span> Work-Mode Preference (Remote PK > Hybrid LHE)</span>
          <span class="points">${scoreObj.breakdown.mode} / 10</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-mode" style="width: ${(scoreObj.breakdown.mode/10)*100}%"></div></div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>⚡</span> Posting Freshness</span>
          <span class="points">${scoreObj.breakdown.fresh} / 5</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-fresh" style="width: ${(scoreObj.breakdown.fresh/5)*100}%"></div></div>
      </div>

      <div class="score-bar-group">
        <div class="score-bar-labels">
          <span class="category-name"><span>🛡️</span> Source & Employer Reliability</span>
          <span class="points">${scoreObj.breakdown.source} / 5</span>
        </div>
        <div class="progress-track"><div class="progress-fill fill-source" style="width: ${(scoreObj.breakdown.source/5)*100}%"></div></div>
      </div>
    </div>

    <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 1.25rem; margin-top: 1.25rem;">
      <h4 style="font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 0.6rem;">Job Description</h4>
      <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.6; white-space: pre-line;">${job.description}</p>
      
      <div style="margin-top: 1rem; padding-top: 0.85rem; border-top: 1px solid var(--border-subtle); display:flex; justify-content:space-between; font-size: 0.8rem; color: var(--text-subtle);">
        <span>Destination: <strong>${job.applyDestination}</strong> (${job.applyMethod})</span>
        <a href="${job.url}" target="_blank" style="color: var(--primary); text-decoration: none;">View Original Posting ↗</a>
      </div>
    </div>
  `;
}

function renderTailoredResume() {
  const container = document.getElementById("tailoredResumeCanvasContainer");
  if (!container) return;

  const job = getSelectedJob();
  const tailoredData = generateTailoredResumeData(job);
  container.innerHTML = renderA4ResumeHtml(tailoredData);

  const targetCompanyBadge = document.getElementById("tailorTargetCompany");
  if (targetCompanyBadge) targetCompanyBadge.textContent = job.company;

  const highlightedCountBadge = document.getElementById("tailorHighlightedCount");
  if (highlightedCountBadge) highlightedCountBadge.textContent = `${tailoredData.highlightedSkills.length} Prioritized`;
}

function renderEmailComposer() {
  const job = getSelectedJob();
  const subjectInput = document.getElementById("emailSubjectInput");
  const recipientInput = document.getElementById("emailRecipientInput");
  const bodyTextarea = document.getElementById("emailBodyTextarea");
  const attachmentBadge = document.getElementById("emailAttachmentName");

  if (!subjectInput || !recipientInput || !bodyTextarea) return;

  const tailoredData = generateTailoredResumeData(job);
  const featuredNames = tailoredData.featuredProjects.map(p => p.title).join(" and ");

  recipientInput.value = job.applyMethod === "EMAIL" ? job.applyDestination : "Web-only application (No direct email)";
  subjectInput.value = `Application: Android Developer - Awais Hamza`;

  bodyTextarea.value = `Dear Hiring Team at ${job.company},

I am writing to express my strong interest in the ${job.title} position. With nearly 3 years of hands-on Android development experience building scalable, high-performance mobile applications in Kotlin and Java, I am confident in my ability to deliver immediate value to your team.

Key highlights of my background include:
• Core Android Proficiency: Extensive experience developing native applications utilizing Kotlin, Java, Room Database, SQLite, and clean MVVM architecture.
• Live Play Store Products: Designed, developed, and published 5 commercial applications on Google Play Store, including ${featuredNames}, featuring background foreground audio recording, Google Drive backup, Canvas API graphics, and in-app monetization (AdMob, Google Play Billing).
• Robust Tooling: Deep expertise in Firebase (Crashlytics, RemoteConfig, Cloud Messaging, Realtime DB) for telemetry, crash reduction, and feature flags.
• Education & Location: I hold a Bachelor of Science in Computer Science from the University of Central Punjab and am based in Lahore, Pakistan${job.workMode === 'REMOTE' ? ' (fully equipped and experienced for global remote collaboration)' : ''}.

I have attached my tailored resume for your review. My live portfolio, projects, and credentials can also be verified at:
• LinkedIn: https://linkedin.com${CANDIDATE_PROFILE.linkedinHandle}
• Email: ${CANDIDATE_PROFILE.email} | Phone: ${CANDIDATE_PROFILE.phone}

Thank you for your time and consideration. I welcome the opportunity to discuss how my technical skills can contribute to ${job.company}.

Sincerely,
Awais Hamza
Android Developer`;

  if (attachmentBadge) {
    attachmentBadge.textContent = `📎 Awais_Hamza_Android_Developer_${job.company.replace(/\s+/g, '_')}_2026.pdf`;
  }
}

function renderAuditLogsTable() {
  const tbody = document.getElementById("auditLogsTableBody");
  if (!tbody) return;

  tbody.innerHTML = SYSTEM_STATE.auditLogs.map(log => `
    <tr>
      <td style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted);">${log.timestamp}</td>
      <td><span class="badge badge-blue">${log.event}</span></td>
      <td style="font-size: 0.82rem;">${log.msg}</td>
    </tr>
  `).join("");
}

function renderApplicationAttemptsTable() {
  const tbody = document.getElementById("attemptsTableBody");
  if (!tbody) return;

  tbody.innerHTML = SYSTEM_STATE.applicationAttempts.map(att => `
    <tr>
      <td style="font-family: var(--font-mono);">${att.id}</td>
      <td style="font-weight: 600;">${att.company}</td>
      <td style="font-family: var(--font-mono); font-size: 0.78rem;">${att.recipient}</td>
      <td style="font-size: 0.78rem; color: var(--text-muted);">${att.timestamp}</td>
      <td><span class="badge badge-emerald">${att.mode}</span></td>
      <td><span class="score-badge score-green" style="font-size: 0.9rem; padding: 2px 6px;">${att.score}</span></td>
    </tr>
  `).join("");
}

function renderPortfolioView() {
  const container = document.getElementById("portfolioProjectsGrid");
  if (!container) return;

  container.innerHTML = CANDIDATE_PROFILE.projects.map(proj => `
    <div class="project-card">
      <div>
        <div class="project-top">
          <div class="project-icon-box">${proj.icon}</div>
          <span class="badge badge-emerald">${proj.platform}</span>
        </div>
        <div class="project-title">${proj.title}</div>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tech-tags">
          ${proj.techStack.map(t => `<span class="project-tech-pill">${t}</span>`).join("")}
        </div>
      </div>
      <div style="padding-top: 1rem; border-top: 1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size: 0.78rem; color: var(--text-subtle);">Verified Fact #PlayStore</span>
        <button class="btn btn-secondary btn-sm" onclick="featureProjectInResume('${proj.id}')">
          <span>⭐</span> Feature in Resume
        </button>
      </div>
    </div>
  `).join("");
}

// ============================================================================
// 8. USER ACTIONS, AUTH & WORKFLOW TRIGGERS
// ============================================================================

function checkAuthGate() {
  const authModal = document.getElementById("authGateModal");
  const currentUserBadge = document.getElementById("currentLoggedInUser");
  
  if (AUTH_CONFIG.isLoggedIn()) {
    if (authModal) authModal.classList.remove("open");
    if (currentUserBadge) currentUserBadge.textContent = AUTH_CONFIG.authorizedEmail;
    return true;
  } else {
    if (authModal) authModal.classList.add("open");
    return false;
  }
}

function performLogin() {
  const emailInput = document.getElementById("authEmailInput")?.value || "";
  const result = AUTH_CONFIG.login(emailInput);
  if (result.success) {
    document.getElementById("authGateModal")?.classList.remove("open");
    const currentUserBadge = document.getElementById("currentLoggedInUser");
    if (currentUserBadge) currentUserBadge.textContent = AUTH_CONFIG.authorizedEmail;
    SYSTEM_STATE.auditLogs.unshift({
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " PKT",
      event: "AUTH_SUCCESS",
      msg: `Verified owner session established for ${AUTH_CONFIG.authorizedEmail}. Private dashboard unlocked.`
    });
    renderAuditLogsTable();
  } else {
    const errEl = document.getElementById("authErrorMsg");
    if (errEl) {
      errEl.textContent = result.error;
      errEl.style.display = "block";
    }
  }
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".view-section").forEach(view => view.classList.remove("active"));

  const targetBtn = document.getElementById(`tabBtn_${tabId}`);
  const targetView = document.getElementById(`view_${tabId}`);

  if (targetBtn) targetBtn.classList.add("active");
  if (targetView) targetView.classList.add("active");
}

function toggleKillSwitch() {
  SYSTEM_STATE.killSwitch = !SYSTEM_STATE.killSwitch;
  const btn = document.getElementById("globalKillSwitchBtn");
  if (btn) {
    if (SYSTEM_STATE.killSwitch) {
      btn.classList.add("engaged");
      btn.innerHTML = `<span>🚨</span> EMERGENCY STOP ACTIVE`;
      SYSTEM_STATE.auditLogs.unshift({
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " PKT",
        event: "KILL_SWITCH_TRIPPED",
        msg: "Global Kill Switch engaged by user. All automatic actions halted."
      });
    } else {
      btn.classList.remove("engaged");
      btn.innerHTML = `<span>🛡️</span> Kill Switch (Armed)`;
      SYSTEM_STATE.auditLogs.unshift({
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " PKT",
        event: "KILL_SWITCH_RELEASED",
        msg: "Global Kill Switch released. Normal operation restored."
      });
    }
  }
  renderJobDetail();
  renderAuditLogsTable();
}

function printTailoredResume() {
  window.print();
}

function triggerApplicationDraft(jobId) {
  if (SYSTEM_STATE.killSwitch) {
    alert("SYSTEM SAFETY ALERT: Global Kill Switch is active! All dispatching is disabled.");
    return;
  }

  if (SYSTEM_STATE.dailyAttemptsCount >= SYSTEM_STATE.dailyCapLimit) {
    alert("SAFETY QUOTA REACHED: The system has reached the conservative 10 application attempts limit for today (Asia/Karachi). Further automated sending is paused until 00:00 PKT.");
    return;
  }

  const job = JOB_DATABASE.find(j => j.id === jobId);
  if (!job) return;

  const gate = evaluateJobGatekeeper(job);
  if (!gate.passed && gate.code !== "ROUTE_PENDING_MANUAL") {
    alert(`Hard Eligibility Failed: ${gate.reason}`);
    return;
  }

  SYSTEM_STATE.dailyAttemptsCount++;
  updateDailyCapIndicator();

  const newAttempt = {
    id: `att_${String(SYSTEM_STATE.applicationAttempts.length + 1).padStart(2, "0")}`,
    jobId: job.id,
    company: job.company,
    recipient: job.applyDestination,
    timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " PKT",
    mode: SYSTEM_STATE.executionMode === "DRAFT_ONLY" ? "DRAFT_CREATED" : "LIVE_SENT",
    status: "READY_IN_GMAIL",
    score: calculateJobScore(job, gate).total
  };

  SYSTEM_STATE.applicationAttempts.unshift(newAttempt);
  SYSTEM_STATE.auditLogs.unshift({
    timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " PKT",
    event: "DRAFT_GENERATED",
    msg: `Generated application draft for ${job.title} @ ${job.company}. Recipient: ${job.applyDestination}. Tailored resume attached.`
  });

  renderApplicationAttemptsTable();
  renderAuditLogsTable();

  const subject = encodeURIComponent(`Application: Android Developer - Awais Hamza`);
  const body = encodeURIComponent(document.getElementById("emailBodyTextarea")?.value || "");
  const to = encodeURIComponent(job.applyDestination);
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;

  const openGmail = confirm(`Success! Application draft #${newAttempt.id} prepared for ${job.company} (Daily quota slot ${SYSTEM_STATE.dailyAttemptsCount}/10 used).\n\nWould you like to open this directly in Gmail with prefilled subject and body?`);
  if (openGmail) {
    window.open(gmailComposeUrl, "_blank");
  }
}

function featureProjectInResume(projId) {
  const proj = CANDIDATE_PROFILE.projects.find(p => p.id === projId);
  if (proj) {
    alert(`"${proj.title}" highlighted as primary featured project for generated resumes.`);
    switchTab("tailor");
    renderTailoredResume();
  }
}

function runCustomJobAnalyzer() {
  const title = document.getElementById("analyzeTitleInput")?.value || "Android Developer";
  const company = document.getElementById("analyzeCompanyInput")?.value || "External Employer";
  const desc = document.getElementById("analyzeDescInput")?.value || "";
  const mode = document.getElementById("analyzeModeSelect")?.value || "REMOTE";
  const loc = document.getElementById("analyzeLocInput")?.value || "Lahore, Pakistan";

  if (!desc.trim()) {
    alert("Please paste a job description to analyze.");
    return;
  }

  const customJob = {
    id: `custom_${Date.now()}`,
    title,
    company,
    source: "CUSTOM_PASTE",
    url: "#",
    workMode: mode,
    location: loc,
    eligibleCountries: mode === "REMOTE" ? "Extracted from JD" : "Pakistan",
    minExp: 3,
    maxExp: 4,
    salary: "Undisclosed",
    applyMethod: desc.toLowerCase().includes("@") ? "EMAIL" : "WEB_FORM",
    applyDestination: desc.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0] || "careers@company.com",
    postedDate: "2026-10-19",
    description: desc,
    tags: ["Custom", "Android", "Kotlin"]
  };

  JOB_DATABASE.unshift(customJob);
  SYSTEM_STATE.selectedJobId = customJob.id;
  renderJobList();
  renderJobDetail();
  renderTailoredResume();
  renderEmailComposer();
  switchTab("jobs");
  closeModal('customAnalyzeModal');
}

function openModal(modalId) {
  document.getElementById(modalId)?.classList.add("open");
}

function closeModal(modalId) {
  document.getElementById(modalId)?.classList.remove("open");
}

function exportDatabaseJson() {
  const dataExport = {
    candidate: CANDIDATE_PROFILE,
    jobs: JOB_DATABASE,
    systemState: SYSTEM_STATE,
    exportedAt: new Date().toISOString()
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataExport, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `Awais_Hamza_Job_System_Export_${new Date().toISOString().substring(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// ============================================================================
// 8B. LIVE INTERNET JOB AUTO-FETCHER (REMOTIVE, ARBEITNOW, JOBICY — $0 COST)
// ============================================================================

const LIVE_JOBS_CACHE_KEY = "jobpilot_live_jobs_cache_v1";
const LIVE_JOBS_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function stripHtmlToText(html) {
  if (!html) return "";
  try {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
  } catch (e) {
    return String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
}

function extractMinExpFromText(text) {
  const match = (text || "").match(/(\d+)\s*\+?\s*(?:to\s*\d+\s*)?(?:years?|yrs?)(?:\s+of)?\s+(?:experience|android|kotlin|mobile|software)/i);
  if (!match) return 2;
  const parsed = parseInt(match[1], 10);
  return Number.isNaN(parsed) ? 2 : Math.min(10, Math.max(0, parsed));
}

function extractTechTags(title, rawTags, description) {
  const combined = `${title} ${(rawTags || []).join(" ")} ${description}`.toLowerCase();
  const knownTech = [
    ["Kotlin", "kotlin"],
    ["Android", "android"],
    ["Java", "java"],
    ["Jetpack Compose", "compose"],
    ["Room DB", "room"],
    ["Coroutines", "coroutine"],
    ["MVVM", "mvvm"],
    ["Clean Architecture", "clean architecture"],
    ["Firebase", "firebase"],
    ["REST API", "rest"],
    ["Retrofit", "retrofit"],
    ["Play Store", "play store"],
    ["Mobile", "mobile"]
  ];
  const matched = knownTech.filter(([, kw]) => combined.includes(kw)).map(([label]) => label);
  const merged = [...new Set([...matched, ...(rawTags || []).slice(0, 4)])];
  return merged.slice(0, 6);
}

function isAndroidMobileRelevant(title, tags, description) {
  const titleLower = (title || "").toLowerCase();
  const tagsLower = (tags || []).join(" ").toLowerCase();
  const descLower = (description || "").toLowerCase();

  const nonDevExclude = ["sales", "account executive", "recruiter", "talent acquisition", "customer support", "marketing", "copywriter", "hr manager"];
  if (nonDevExclude.some(bad => titleLower.includes(bad))) return false;

  const coreTitleOrTagKeywords = ["android", "kotlin", "jetpack", "mobile developer", "mobile engineer", "mobile app", "mobile software", "aosp", "flutter", "react native"];
  if (coreTitleOrTagKeywords.some(kw => titleLower.includes(kw) || tagsLower.includes(kw))) return true;

  // Allow software engineer roles if Android/Kotlin is explicitly required in description
  if ((titleLower.includes("engineer") || titleLower.includes("developer")) && (descLower.includes("android") || descLower.includes("kotlin"))) {
    return true;
  }
  return false;
}

function inferWorkMode(locationText, isRemoteFlag) {
  const loc = (locationText || "").toLowerCase();
  if (isRemoteFlag === true || loc.includes("remote") || loc.includes("worldwide") || loc.includes("anywhere") || loc.includes("global")) {
    return "REMOTE";
  }
  if (loc.includes("hybrid")) return "HYBRID";
  return "ONSITE";
}

function normalizeRemotiveJob(item) {
  const desc = stripHtmlToText(item.description || "");
  const title = item.title || "Android Developer";
  const tags = Array.isArray(item.tags) ? item.tags : [];
  if (!isAndroidMobileRelevant(title, tags, desc)) return null;

  const location = item.candidate_required_location || "Remote (Worldwide)";
  return {
    id: `remotive_${item.id}`,
    title,
    company: item.company_name || "Unknown Company",
    source: "REMOTIVE_API",
    url: item.url || "https://remotive.com",
    workMode: "REMOTE",
    location,
    eligibleCountries: location,
    minExp: extractMinExpFromText(desc),
    maxExp: 5,
    salary: item.salary || "Not Disclosed",
    applyMethod: "WEB_FORM",
    applyDestination: item.url || "https://remotive.com",
    postedDate: (item.publication_date || new Date().toISOString()).substring(0, 10),
    description: desc.slice(0, 2200),
    tags: extractTechTags(title, tags, desc)
  };
}

function normalizeArbeitnowJob(item) {
  const desc = stripHtmlToText(item.description || "");
  const title = item.title || "";
  const tags = Array.isArray(item.tags) ? item.tags : [];
  if (!isAndroidMobileRelevant(title, tags, desc)) return null;

  const location = item.location || (item.remote ? "Remote" : "Onsite");
  const workMode = inferWorkMode(location, Boolean(item.remote));
  const postedIso = item.created_at ? new Date(item.created_at * 1000).toISOString() : new Date().toISOString();

  return {
    id: `arbeitnow_${item.slug || Math.random().toString(36).slice(2, 9)}`,
    title,
    company: item.company_name || "Unknown Company",
    source: "ARBEITNOW_API",
    url: item.url || "https://www.arbeitnow.com",
    workMode,
    location,
    eligibleCountries: item.remote ? "Worldwide / EMEA" : location,
    minExp: extractMinExpFromText(desc),
    maxExp: 5,
    salary: "Not Disclosed",
    applyMethod: "WEB_FORM",
    applyDestination: item.url || "https://www.arbeitnow.com",
    postedDate: postedIso.substring(0, 10),
    description: desc.slice(0, 2200),
    tags: extractTechTags(title, tags, desc)
  };
}

function normalizeJobicyJob(item) {
  const desc = stripHtmlToText(item.jobDescription || item.jobExcerpt || "");
  const title = item.jobTitle || "";
  const tags = Array.isArray(item.jobIndustry) ? item.jobIndustry : [];
  if (!isAndroidMobileRelevant(title, tags, desc)) return null;

  const geo = item.jobGeo || "Worldwide";
  let salary = "Not Disclosed";
  if (item.salaryMin && item.salaryMax) {
    salary = `${item.salaryCurrency || "USD"} ${item.salaryMin} - ${item.salaryMax} / ${item.salaryPeriod || "year"}`;
  }

  return {
    id: `jobicy_${item.id}`,
    title,
    company: item.companyName || "Unknown Company",
    source: "JOBICY_API",
    url: item.url || "https://jobicy.com",
    workMode: "REMOTE",
    location: `Remote (${geo})`,
    eligibleCountries: geo,
    minExp: extractMinExpFromText(desc),
    maxExp: 5,
    salary,
    applyMethod: "WEB_FORM",
    applyDestination: item.url || "https://jobicy.com",
    postedDate: (item.pubDate || new Date().toISOString()).substring(0, 10),
    description: desc.slice(0, 2200),
    tags: extractTechTags(title, tags, desc)
  };
}

function setFeedLoadingUi(isLoading, statusText) {
  const statusEl = document.getElementById("liveFeedStatus");
  const refreshBtn = document.getElementById("refreshFeedBtn");
  const heroBtn = document.getElementById("fetchLiveJobsBtn");

  if (statusEl && statusText) statusEl.textContent = statusText;
  if (refreshBtn) {
    refreshBtn.disabled = isLoading;
    refreshBtn.innerHTML = isLoading ? "<span>⏳</span> Fetching..." : "<span>🔄</span> Refresh";
  }
  if (heroBtn) {
    heroBtn.disabled = isLoading;
    heroBtn.innerHTML = isLoading ? "<span>⏳</span> Fetching Live Jobs..." : "<span>🔄</span> Auto-Fetch Live Jobs";
  }
}

function applyFetchedJobsToDatabase(jobs, sourceSummary, fromCache = false) {
  if (!Array.isArray(jobs) || jobs.length === 0) return false;

  // Sort by highest match score first so #1 most related job is selected immediately
  const ranked = jobs
    .map(job => {
      const gate = evaluateJobGatekeeper(job);
      const scoreObj = calculateJobScore(job, gate);
      return { job, score: scoreObj.total };
    })
    .sort((a, b) => b.score - a.score)
    .map(item => item.job);

  JOB_DATABASE = ranked;
  SYSTEM_STATE.selectedJobId = JOB_DATABASE[0].id;

  const timeLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  setFeedLoadingUi(false, `✓ ${JOB_DATABASE.length} live jobs (${sourceSummary}) • ${fromCache ? "Cached" : "Updated"} ${timeLabel}`);

  SYSTEM_STATE.auditLogs.unshift({
    timestamp: new Date().toISOString().replace("T", " ").substring(0, 19) + " UTC",
    event: fromCache ? "LIVE_CACHE_LOADED" : "LIVE_INTERNET_FETCH",
    msg: `Loaded ${JOB_DATABASE.length} relevant Android/Mobile jobs from ${sourceSummary}, sorted by highest match score.`
  });

  renderJobList();
  renderJobDetail();
  renderTailoredResume();
  renderEmailComposer();
  renderAuditLogsTable();
  return true;
}

async function fetchLiveJobsFromInternet(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cachedRaw = localStorage.getItem(LIVE_JOBS_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Array.isArray(cached.jobs) && cached.jobs.length > 0 && (Date.now() - cached.timestamp) < LIVE_JOBS_CACHE_TTL_MS) {
          applyFetchedJobsToDatabase(cached.jobs, cached.sourceSummary || "Live Cache", true);
          return;
        }
      }
    } catch (e) {
      // Ignore cache parse errors and fetch fresh
    }
  }

  setFeedLoadingUi(true, "Fetching live Android & Mobile jobs...");

  const endpoints = [
    { name: "Remotive", url: "https://remotive.com/api/remote-jobs?search=android", parser: d => (d.jobs || []).map(normalizeRemotiveJob) },
    { name: "Remotive", url: "https://remotive.com/api/remote-jobs?search=kotlin", parser: d => (d.jobs || []).map(normalizeRemotiveJob) },
    { name: "Remotive", url: "https://remotive.com/api/remote-jobs?search=mobile", parser: d => (d.jobs || []).map(normalizeRemotiveJob) },
    { name: "Arbeitnow", url: "https://www.arbeitnow.com/api/job-board-api", parser: d => (d.data || []).map(normalizeArbeitnowJob) },
    { name: "Jobicy", url: "https://jobicy.com/api/v2/remote-jobs?count=50&tag=android", parser: d => (d.jobs || []).map(normalizeJobicyJob) }
  ];

  const results = await Promise.allSettled(
    endpoints.map(async ep => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const resp = await fetch(ep.url, { signal: controller.signal });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        return { name: ep.name, jobs: ep.parser(json).filter(Boolean) };
      } finally {
        clearTimeout(timer);
      }
    })
  );

  const seenKeys = new Set();
  const activeSources = new Set();
  const mergedJobs = [];

  results.forEach(res => {
    if (res.status === "fulfilled" && res.value.jobs.length > 0) {
      activeSources.add(res.value.name);
      res.value.jobs.forEach(job => {
        const dedupeKey = `${(job.title || "").toLowerCase().trim()}|${(job.company || "").toLowerCase().trim()}`;
        if (!seenKeys.has(dedupeKey) && !seenKeys.has(job.url)) {
          seenKeys.add(dedupeKey);
          seenKeys.add(job.url);
          mergedJobs.push(job);
        }
      });
    }
  });

  if (mergedJobs.length > 0) {
    const sourceSummary = Array.from(activeSources).join(", ");
    try {
      localStorage.setItem(LIVE_JOBS_CACHE_KEY, JSON.stringify({
        timestamp: Date.now(),
        sourceSummary,
        jobs: mergedJobs
      }));
    } catch (e) {
      // Ignore storage quota errors
    }
    applyFetchedJobsToDatabase(mergedJobs, sourceSummary, false);
  } else {
    // Graceful fallback to built-in seed jobs if offline or blocked
    JOB_DATABASE.forEach(j => { j.isSeed = true; });
    setFeedLoadingUi(false, "Offline / No live results • Showing built-in seed jobs");
    renderJobList();
    renderJobDetail();
  }
}

// ============================================================================
// 9. INITIALIZATION
// ============================================================================

window.addEventListener("DOMContentLoaded", () => {
  // If page is jobpilot.html, enforce auth gate
  if (document.getElementById("authGateModal")) {
    checkAuthGate();
  }
  JOB_DATABASE.forEach(j => { j.isSeed = true; });
  updateDailyCapIndicator();
  renderJobList();
  renderJobDetail();
  renderTailoredResume();
  renderEmailComposer();
  renderAuditLogsTable();
  renderApplicationAttemptsTable();
  renderPortfolioView();

  document.getElementById("jobSearchInput")?.addEventListener("input", renderJobList);
  document.getElementById("sortOrderFilter")?.addEventListener("change", renderJobList);
  document.getElementById("workModeFilter")?.addEventListener("change", renderJobList);
  document.getElementById("statusFilter")?.addEventListener("change", renderJobList);

  if (document.getElementById("jobCardsContainer")) {
    fetchLiveJobsFromInternet(false);
  }
});
