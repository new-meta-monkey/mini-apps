/* ============================================================================
   Dr. Elangovan T, PhD. — Independent Psychologist & Behaviour Consultant
   Interactive Services, Breathing Guide, Care Guide Bot & Lead Conversion
   ============================================================================ */

const SERVICES = [
  {
    num: "01",
    audience: "individual",
    badge: "Individuals",
    title: "Stress, Anxiety & Burnout Counselling",
    desc: "Confidential 1-on-1 consultations to help working professionals, students, and adults release chronic stress, rebuild emotional steadiness, and prevent burnout.",
    outcomes: [
      "Identify personal stress triggers and unhelpful thought loops",
      "Practical relaxation, sleep, and emotional regulation tools",
      "Clear pacing plan you can apply immediately in daily life"
    ],
    format: "Online · In-Person · 5:00–8:00 PM IST",
    formValue: "Stress, Anxiety & Burnout Counselling"
  },
  {
    num: "02",
    audience: "individual",
    badge: "Families & Parents",
    title: "Relationship, Family & Parenting Support",
    desc: "Compassionate guidance for navigating communication gaps, relationship strain, emotional well-being, and parenting—including ADHD and behavioural care.",
    outcomes: [
      "Calmer communication and healthier emotional boundaries",
      "Structured parenting & behavioural strategies for children",
      "Practical coping tools for caregivers and families"
    ],
    format: "Confidential 1-on-1 / Family Session",
    formValue: "Relationship, Family & Parenting Support"
  },
  {
    num: "03",
    audience: "individual",
    badge: "Individuals",
    title: "Behavioural Assessment & Personal Growth",
    desc: "Evidence-based assessment and goal-focused coaching to boost self-esteem, overcome procrastination, build confidence, and navigate life transitions.",
    outcomes: [
      "Structured behavioural and personality insight",
      "Tailored action plan for confidence and goal setting",
      "Supportive follow-through without judgement or jargon"
    ],
    format: "Assessment + Guided Review Session",
    formValue: "Personal Growth & Behavioural Assessment"
  },
  {
    num: "04",
    audience: "institution",
    badge: "Scholars & PG",
    title: "SPSS & Research Methodology Mentoring",
    desc: "Hands-on mentoring for PhD/M.Phil./PG scholars and faculty needing clarity on study design, questionnaire validation, descriptive stats, and SPSS analysis.",
    outcomes: [
      "Step-by-step SPSS execution and accurate result tables",
      "Guidance on research design, sampling & hypothesis testing",
      "Clear reporting aligned to peer-reviewed journal standards"
    ],
    format: "1-on-1 Mentoring or Hands-On Lab",
    formValue: "SPSS & Research Methodology Mentoring"
  },
  {
    num: "05",
    audience: "institution",
    badge: "Universities",
    title: "NEP 2020 & Faculty Development Programmes",
    desc: "Experienced resource person for UGC-MMTTC orientations, faculty induction programmes, and pedagogy workshops tailored to higher education institutions.",
    outcomes: [
      "Interactive, outcome-driven faculty sensitization modules",
      "Aligned with NEP 2020, NCAHP & modern classroom needs",
      "Flexible half-day, full-day, or multi-day delivery"
    ],
    format: "On-Site or Live Online FDP",
    formValue: "NEP 2020 & Faculty Development Programme"
  },
  {
    num: "06",
    audience: "institution",
    badge: "Colleges & Corporates",
    title: "Mental Wellness Talks & Guest Lectures",
    desc: "Engaging keynotes, conference chairing, and awareness programmes on mental wellness, relationship management, team building, and goal setting.",
    outcomes: [
      "Relatable, research-backed sessions for students & staff",
      "Practical takeaways on resilience, focus, and teamwork",
      "Customised to college departments, NGOs, or corporate teams"
    ],
    format: "Keynote · Seminar · Workshop",
    formValue: "Institutional Workshop / Guest Lecture"
  }
];

const WORKSHOPS = [
  {
    date: "11 Feb 2026",
    badge: "Resource Person",
    plain: "Resource person for NEP 2020 Orientation and Sensitization programme-7 on 11-02-2026 organised by the UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "10 Feb 2026",
    badge: "Resource Person",
    plain: "Resource person for Faculty Induction Programme-13 (Online) on 10-02-2026 organised by UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "23 Jan 2026",
    badge: "SPSS Workshop",
    plain: "Resource person for One Day Workshop on \"Hands-on Training: Descriptive Statistics Using SPSS\" organised by the Department of Psychology, Avinashilingam Institute for Home Science and Higher Education for Women, Coimbatore on 23-01-2026."
  },
  {
    date: "13 Dec 2025",
    badge: "Resource Person",
    plain: "Resource person for NEP 2020 Orientation and Sensitization programme on 13-12-2025 organised by the UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "26 Sep 2025",
    badge: "Resource Person",
    plain: "Resource person for Faculty Induction Programme-12 on 26-09-2025 organised by UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "27–28 Feb 2025",
    badge: "SPSS Workshop",
    plain: "Resource person for Two Days Hands-on Training on “Data Analysis through SPSS” organised by the Department of Psychology, Bharathiar University, Coimbatore on 27-02-2025 and 28-02-2025."
  },
  {
    date: "13 Feb 2025",
    badge: "SPSS Workshop",
    plain: "Resource person for Workshop on \"Data Analysis Using SPSS\" organised by the Department of Psychology, Sree Narayana Guru College, Coimbatore on 13-02-2025."
  },
  {
    date: "27 Sep 2024",
    badge: "Chairperson",
    plain: "Chairperson in the International Conference on \"Creating a Safer Work for Children: Challenges, Solutions and Partnerships\" organised by the Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore on 27-09-2024."
  },
  {
    date: "27 Aug 2024",
    badge: "Guest Lecture",
    plain: "Delivered a Guest Lecture titled \"Relationship Management\" to UG & PG students of English Literature at Hindusthan College of Arts & Science, Coimbatore on 27-08-2024."
  },
  {
    date: "28 Jul 2024",
    badge: "Resource Person",
    plain: "Resource person for Bharathiar University, SDE programme M.Sc., Applied Psychology Practicals on 28-07-2024."
  },
  {
    date: "26 Dec 2023",
    badge: "Workshop",
    plain: "Resource person for the One Day Workshop on \"Unleash the Inner Potential\" organised by the Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore on 26-12-2023."
  },
  {
    date: "27 Sep 2022",
    badge: "Awareness",
    plain: "Conducted an Awareness Program on “Creating Mental Wellness” for MSW students at Sri Ramakrishna College of Arts & Science, Coimbatore on 27th Sep 2022."
  },
  {
    date: "08 Mar 2018",
    badge: "Training",
    plain: "Trained MSW students of Avinashilingam University for Women on “Self Defense Techniques” during Annual Rural Camp at Native Medicare Charitable Trust (NMCT), Somayampalayam, Coimbatore on 8th March 2018."
  },
  {
    date: "13 Oct 2017",
    badge: "Workshop",
    plain: "Conducted One Day Workshop on “Diagnostic Criteria & Behavioural Training for ADHD Children” for Community Rehabilitation Workers (CRW) at Amar Seva Sangam, Thenkasi on 13th October 2017."
  },
  {
    date: "10 Sep 2017",
    badge: "Counselling",
    plain: "Conducted One Day Counselling Session on “Stress Management Techniques for the Parents of CP & MR Children” at Amar Seva Sangam, Thenkasi on 10th September 2017."
  },
  {
    date: "26 Jul 2017",
    badge: "Guest Lecture",
    plain: "Delivered One Day Guest Lecture on “Team Building & Goal Setting” for BBM students at Dr. N.G.P. College of Arts & Science, Coimbatore on 26th July 2017."
  },
  {
    date: "05 Jul 2017",
    badge: "Guest Lecture",
    plain: "Delivered One Day Guest Lecture on “Team Building & Goal Setting” for BBM students at Dr. N.G.P. College of Arts & Science, Coimbatore on 05th July 2017."
  }
];

const PUBLICATIONS = [
  // Journal Articles (4)
  {
    date: "2015",
    cat: "journal",
    badge: "Journal Article",
    html: "Elangovan, T. &amp; Velayudhan, A. (2015). Correlates of personality and cyber anonymity among computer science engineering students. <em>Indian Journal of Applied Research</em>, 5(12), 112–114.",
    plain: "Elangovan, T. & Velayudhan, A. (2015). Correlates of personality and cyber anonymity among computer science engineering students. Indian Journal of Applied Research, 5(12), 112-114."
  },
  {
    date: "2014",
    cat: "journal",
    badge: "Journal Article",
    html: "Elangovan, T. &amp; Gayatridevi, S. (2014). Level of job satisfaction among medical professionals in Coimbatore. <em>International Journal of Psychosocial Research</em>, 3(2), 63–67.",
    plain: "Elangovan, T. & Gayatridevi, S. (2014). Level of job satisfaction among medical professionals in Coimbatore. International Journal of Psychosocial Research, 3(2), 63-67."
  },
  {
    date: "2012",
    cat: "journal",
    badge: "Journal Article",
    html: "Balakrishnamurthy, C., &amp; Elangovan, T. (2012). Impact of food habits on aggression level of adolescents. <em>Journal of Psychological Researches</em>, 56(1), 32–34.",
    plain: "Balakrishnamurthy, C., & Elangovan, T. (2012). Impact of food habits on aggression level of adolescents. Journal of Psychological Researches, 56(1), 32-34."
  },
  {
    date: "2010",
    cat: "journal",
    badge: "Journal Article",
    html: "Balakrishnamurthy, C., &amp; Elangovan, T. (2010). Efficacy of stress coping strategies on physiological stress arousal level of police officers. <em>Indian Journal of Health &amp; Wellbeing</em>, 128–130.",
    plain: "Balakrishnamurthy, C., & Elangovan, T. (2010). Efficacy of stress coping strategies on physiological stress arousal level of police officers. Indian Journal of Health & Wellbeing, 128-130."
  },

  // Edited Books (2)
  {
    date: "2014",
    cat: "book",
    badge: "Edited Book",
    html: "Elangovan, T., Krishnan, R. &amp; Velayudhan, A. (Eds.). (2014). <em>Social Sciences: The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore.</em> Coimbatore: Research &amp; Development Centre, Bharathiar University. ISBN: 978-81-92330-62-4.",
    plain: "Elangovan, T., Krishnan, R. & Velayudhan, A. (Eds.). (2014). Social Sciences: The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore. Coimbatore, Research & Development Centre, Bharathiar University. ISBN No: 978-81-92330-62-4"
  },
  {
    date: "2014",
    cat: "book",
    badge: "Edited Book",
    html: "Velayudhan, A., &amp; Elangovan, T. (Eds.). (2014). <em>Recent Trends in Psychology: Thinking styles and proactive coping among IT professionals.</em> Coimbatore: Department of Psychology, Bharathiar University.",
    plain: "Velayudhan, A., & Elangovan, T. (Eds.). (2014). Recent Trends in Psychology: Thinking styles and proactive coping among IT professionals. Coimbatore, Department of Psychology, Bharathiar University."
  },

  // Presentations (16)
  {
    date: "Jan 2026",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a review paper “A systematic review: Cyberbullying and risk of suicidal behaviour across developmental stages” at the International Conference <em>BRAINSS 2026</em> jointly organised by Sri Ramachandra Institute of Higher Education and Research (DU) and Madras School of Social Work (MSSW), 8–9 January 2026.",
    plain: "Presented a review paper “A systematic review: Cyberbullying and risk of suicidal behaviour across developmental stages” at the International Conference BRAINSS 2026 jointly organised by Sri Ramachandra Institute of Higher Education and Research (DU) and Madras School of Social Work (MSSW), 8–9 January 2026."
  },
  {
    date: "Nov 2024",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a paper (Hybrid Mode) on “The Link Between Social Networking Addiction, Loneliness and Examination Anxiety in College Students” in the International Conference 2024 jointly organised by Knowskills TVET College (Malaysia), Laxenia International Institute of Switzerland (Malaysia Campus), and Hindusthan College of Arts &amp; Science, Coimbatore, 22 November 2024.",
    plain: "Presented a paper (Hybrid Mode) on “The Link Between Social Networking Addiction, Loneliness and Examination Anxiety in College Students” in the International Conference 2024 jointly organised by Knowskills TVET College (Malaysia), Laxenia International Institute of Switzerland (Malaysia Campus), and Hindusthan College of Arts & Science, Coimbatore, 22 November 2024."
  },
  {
    date: "Sep 2024",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a research paper on “Exploring the relationship between parenting styles and Anxiety among College students” in the international conference on “Creating a Safer Work for Children: Challenges, Solutions and Partnerships”, Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore, 27 September 2024.",
    plain: "Presented a research paper on “Exploring the relationship between parenting styles and Anxiety among College students” in the international conference on \"Creating a Safer Work for Children: Challenges, Solutions and Partnerships\", Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore, 27 September 2024."
  },
  {
    date: "Mar 2024",
    cat: "presentation",
    badge: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between social media addiction, self-efficacy and self-esteem among undergraduate college students in Coimbatore District” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between social media addiction, self-efficacy and self-esteem among undergraduate college students in Coimbatore District” in Psychology of Everyday Life (NSPEL), Rathinam College of Arts & Science, Coimbatore, 6–7 March 2024."
  },
  {
    date: "Mar 2024",
    cat: "presentation",
    badge: "Guided Presentation",
    html: "Guided and presented a paper on “Problematic internet usage and cognitive dissonance in college students: An exploratory study” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Problematic internet usage and cognitive dissonance in college students: An exploratory study” in Psychology of Everyday Life (NSPEL), Rathinam College of Arts & Science, Coimbatore, 6–7 March 2024."
  },
  {
    date: "Mar 2024",
    cat: "presentation",
    badge: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between academic performance, internet addiction and self-compassion among undergraduate college students” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between academic performance, internet addiction and self-compassion among undergraduate college students” in Psychology of Everyday Life (NSPEL), Rathinam College of Arts & Science, Coimbatore, 6–7 March 2024."
  },
  {
    date: "Mar 2024",
    cat: "presentation",
    badge: "Guided Presentation",
    html: "Guided and presented a paper on “The relationship between self-esteem and psychological well-being among undergraduate college students in Coimbatore District” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “The relationship between self-esteem and psychological well-being among undergraduate college students in Coimbatore District” in Psychology of Everyday Life (NSPEL), Rathinam College of Arts & Science, Coimbatore, 6–7 March 2024."
  },
  {
    date: "Mar 2024",
    cat: "presentation",
    badge: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between social media addiction, psychological well-being among undergraduate college students” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between social media addiction, psychological well-being among undergraduate college students” in Psychology of Everyday Life (NSPEL), Rathinam College of Arts & Science, Coimbatore, 6–7 March 2024."
  },
  {
    date: "Mar 2024",
    cat: "presentation",
    badge: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between self-esteem, academic procrastination among private college students” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between self-esteem, academic procrastination among private college students” in Psychology of Everyday Life (NSPEL), Rathinam College of Arts & Science, Coimbatore, 6–7 March 2024."
  },
  {
    date: "Dec 2015",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a paper on “Correlates of personality and cyber anonymity among computer science engineering students” in the Two-day National Conference on Empowering People: Effective Social Work Approaches and Strategies, Department of Social Work, Bharathiar University, Coimbatore, 3–4 December 2015.",
    plain: "Presented a paper on “Correlates of personality and cyber anonymity among computer science engineering students” in the Two-day National Conference on Empowering People: Effective Social Work Approaches and Strategies, Bharathiar University, Coimbatore, 3–4 December 2015."
  },
  {
    date: "Oct 2014",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a paper on “The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore” in International Symposium on Research Innovation for Quality Improvement in Higher Education, Research &amp; Development Centre, Bharathiar University, Coimbatore, 10–11 October 2014.",
    plain: "Presented a paper on “The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore” in International Symposium on Research Innovation for Quality Improvement in Higher Education, Bharathiar University, Coimbatore, 10–11 October 2014."
  },
  {
    date: "Feb 2014",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a paper on “Perception of Leadership Effectiveness among Employees of Public, Private and Entrepreneurial Industries in Coimbatore” in the UGC Sponsored National Conference on Enhancing Psychological Well-Being-2014, Department of Psychology, Bharathiar University, Coimbatore, 20–21 February 2014.",
    plain: "Presented a paper on “Perception of Leadership Effectiveness among Employees of Public, Private and Entrepreneurial Industries in Coimbatore” in the UGC Sponsored National Conference on Enhancing Psychological Well-Being-2014, Bharathiar University, Coimbatore, 20–21 February 2014."
  },
  {
    date: "Dec 2013",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a scientific paper on “Organizational Commitment among Employees of Production Units in Coimbatore Industrial Area” in <em>3rd International Science Congress Association (ISC-2013)</em>, Karunya University, Coimbatore, 8–9 December 2013.",
    plain: "Presented a scientific paper on “Organizational Commitment among Employees of Production Units in Coimbatore Industrial Area” in 3rd International Science Congress Association (ISC-2013), Karunya University, Coimbatore, 8–9 December 2013."
  },
  {
    date: "Nov 2013",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a paper on “Enhancing self-esteem among Dyslexics - An Intervention based Strategy” in International Conference on Current Perspectives in Educational Psychology (<em>ICCPEP-2013</em>), TNOU &amp; Women's Christian College, Chennai, 28–29 November 2013.",
    plain: "Presented a paper on “Enhancing self-esteem among Dyslexics - An Intervention based Strategy\" in International Conference on Current Perspectives in Educational Psychology (ICCPEP-2013), TNOU & Women's Christian College, Chennai, 28–29 November 2013."
  },
  {
    date: "May 2013",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a scientific paper on “Level of job satisfaction among medical professional in Coimbatore” in the <em>48th National and 17th International Indian Academy of Applied Psychology Conference</em>, Karnatak University, Dharwad, 22–24 May 2013.",
    plain: "Presented a scientific paper on “Level of job satisfaction among medical professional in Coimbatore” in the 48th National and 17th International Indian Academy of Applied Psychology Conference, Karnatak University, Dharwad, 22–24 May 2013."
  },
  {
    date: "Feb 2012",
    cat: "presentation",
    badge: "Conference Presentation",
    html: "Presented a paper on “Emotional intelligence as an influencing factor of organizational citizenship behaviour among textile workers in Coimbatore” in the National Seminar on Perspectives on Life Style Changes, Directorate of Distance Education, Psychology Wing, Annamalai University, 17–18 February 2012.",
    plain: "Presented a paper on “Emotional intelligence as an influencing factor of organizational citizenship behaviour among textile workers in Coimbatore” in the National Seminar on Perspectives on Life Style Changes, Annamalai University, 17–18 February 2012."
  }
];

/* SVG Icons */
const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const ARROW_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`;
const COPY_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>`;

/* Helpers */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMsg);
  }
}

/* Pre-fill Booking Form Helper */
function jumpToBooking(audience, serviceValue) {
  if (audience) {
    document.querySelectorAll(".aud-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.audience === audience);
    });
    updatePlaceholders(audience);
  }
  const select = document.getElementById("enquiry-type");
  if (select && serviceValue) {
    select.value = serviceValue;
  }
  const target = document.getElementById("book");
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("full-name")?.focus({ preventScroll: true }), 600);
  }
}

function updatePlaceholders(audience) {
  const msg = document.getElementById("message");
  const org = document.getElementById("organization");
  if (!msg || !org) return;
  if (audience === "scholar") {
    org.placeholder = "University / Department (e.g., Bharathiar University)";
    msg.placeholder = "Tell me about your topic, dataset, SPSS tests needed, or submission deadline...";
  } else if (audience === "institution") {
    org.placeholder = "College, University, NGO, or Company name";
    msg.placeholder = "Share expected audience size, preferred topic (SPSS / NEP 2020 / Wellness), and tentative dates...";
  } else {
    org.placeholder = "Leave blank for personal consultations";
    msg.placeholder = "Share a brief note about what you're navigating right now (kept strictly confidential)...";
  }
}

/* Render Services */
let activeServiceAud = "all";
function renderServices() {
  const grid = document.getElementById("services-grid");
  const filtered = activeServiceAud === "all"
    ? SERVICES
    : SERVICES.filter((s) => s.audience === activeServiceAud);

  grid.innerHTML = filtered.map((s) => `
    <article class="service-card">
      <div class="service-top">
        <span class="service-num">${s.num}</span>
        <span class="audience-pill ${s.audience}">${s.badge}</span>
      </div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.desc}</p>
      <ul class="service-outcomes">
        ${s.outcomes.map((o) => `<li>${CHECK_SVG}<span>${o}</span></li>`).join("")}
      </ul>
      <div class="service-footer">
        <span class="service-format">${s.format}</span>
        <button type="button" class="btn-link service-book-btn" data-aud="${s.audience}" data-service="${s.formValue}">
          Book This Service ${ARROW_SVG}
        </button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".service-book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToBooking(btn.dataset.aud, btn.dataset.service);
    });
  });
}

/* Render Combined Track Record */
let activeProofCat = "workshop";
let proofQuery = "";
let proofExpanded = false;
const PROOF_INITIAL = 6;

function renderProof() {
  const list = document.getElementById("proof-list");
  const moreWrap = document.getElementById("proof-more-wrap");
  const moreBtn = document.getElementById("proof-more-btn");
  const q = proofQuery.trim().toLowerCase();

  let items = activeProofCat === "workshop"
    ? WORKSHOPS.map((w) => ({ ...w, cat: "workshop", html: w.plain }))
    : PUBLICATIONS.filter((p) => p.cat === activeProofCat);

  if (q) {
    items = items.filter((it) =>
      it.plain.toLowerCase().includes(q) ||
      it.date.toLowerCase().includes(q) ||
      it.badge.toLowerCase().includes(q)
    );
  }

  if (items.length === 0) {
    list.innerHTML = `<div class="empty-state">No entries match &ldquo;${q.replace(/[<>&"]/g, "")}&rdquo;. Try another keyword or switch tabs.</div>`;
    moreWrap.style.display = "none";
    return;
  }

  const visible = (proofExpanded || q) ? items : items.slice(0, PROOF_INITIAL);
  const canCopy = activeProofCat !== "workshop";

  list.innerHTML = visible.map((it, idx) => `
    <article class="proof-card">
      <span class="proof-date">${it.date}</span>
      <div>
        <span class="proof-badge ${it.cat}">${it.badge}</span>
        <p class="proof-text">${it.html}</p>
      </div>
      ${canCopy
        ? `<button type="button" class="copy-btn" data-copy-idx="${idx}" aria-label="Copy citation">${COPY_SVG}<span>Copy</span></button>`
        : `<span></span>`}
    </article>
  `).join("");

  if (canCopy) {
    list.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const entry = visible[Number(btn.dataset.copyIdx)];
        if (!entry) return;
        await copyText(entry.plain, "Citation copied");
        btn.classList.add("copied");
        btn.innerHTML = `${CHECK_SVG}<span>Copied</span>`;
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.innerHTML = `${COPY_SVG}<span>Copy</span>`;
        }, 2000);
      });
    });
  }

  if (!q && items.length > PROOF_INITIAL) {
    moreWrap.style.display = "flex";
    moreBtn.textContent = proofExpanded
      ? "Show Less"
      : `Show All ${items.length} Entries`;
  } else {
    moreWrap.style.display = "none";
  }
}

/* Tabs helper */
function setupTabs(id, attr, cb) {
  const el = document.getElementById(id);
  if (!el) return;
  el.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      el.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      cb(btn.getAttribute(attr));
    });
  });
}

/* Breathing Sanctuary Timer (4s Inhale / 4s Hold / 4s Exhale) */
function initBreathingGuide() {
  const card = document.getElementById("breathe-card");
  const cueEl = document.getElementById("breathe-cue");
  const secEl = document.getElementById("breathe-sec");
  const toggleBtn = document.getElementById("breathe-toggle");
  if (!card || !cueEl || !secEl || !toggleBtn) return;

  const phases = ["Inhale", "Hold", "Exhale"];
  let tick = 0; // 0..11
  let paused = false;

  const interval = setInterval(() => {
    if (paused) return;
    tick = (tick + 1) % 12;
    const phaseIdx = Math.floor(tick / 4);
    const remaining = 4 - (tick % 4);
    cueEl.textContent = phases[phaseIdx];
    secEl.textContent = `${remaining}s`;
  }, 1000);

  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    card.classList.toggle("paused", paused);
    toggleBtn.textContent = paused ? "Resume Guide" : "Pause Guide";
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    paused = true;
    card.classList.add("paused");
    toggleBtn.textContent = "Resume Guide";
    clearInterval(interval);
  }
}

/* Care Guide Bot Widget */
const BOT_FLOWS = {
  stress: {
    userLabel: "Stress, anxiety, or burnout",
    reply: "Thank you for sharing that. Chronic stress and exhaustion can feel isolating, and you don’t have to push through alone. Dr. Elangovan offers confidential 1-on-1 consultations (5:00–8:00 PM IST) with practical coping tools tailored to your routine.",
    audience: "individual",
    service: "Stress, Anxiety & Burnout Counselling",
    waText: "Hello Dr. Elangovan, I would like to book a confidential consultation for stress/anxiety/burnout support."
  },
  relationships: {
    userLabel: "Relationships, family, or parenting",
    reply: "Navigating relationships or supporting a child’s behaviour takes tremendous energy. Whether it’s communication strain, family stress, or ADHD & parenting guidance, Dr. Elangovan creates a calm, non-judgemental space to move forward.",
    audience: "individual",
    service: "Relationship, Family & Parenting Support",
    waText: "Hello Dr. Elangovan, I would like to enquire about relationship/family/parenting support."
  },
  spss: {
    userLabel: "Thesis, research, or SPSS help",
    reply: "Statistical analysis shouldn’t hold back your research. Dr. Elangovan mentors scholars step by step—from questionnaire design and methodology to running and interpreting SPSS results clearly.",
    audience: "scholar",
    service: "SPSS & Research Methodology Mentoring",
    waText: "Hello Dr. Elangovan, I would like to enquire about SPSS / research methodology mentoring."
  },
  workshop: {
    userLabel: "College or corporate workshop",
    reply: "Great! Dr. Elangovan regularly leads NEP 2020 orientations, faculty inductions, hands-on SPSS labs, and mental wellness talks for universities, NGOs, and workplaces. Daytime and custom schedules are available.",
    audience: "institution",
    service: "Institutional Workshop / Guest Lecture",
    waText: "Hello Dr. Elangovan, we would like to invite you for a workshop / guest lecture at our institution."
  }
};

function initCareBot() {
  const launcher = document.getElementById("bot-launcher-btn");
  const panel = document.getElementById("care-bot-panel");
  const closeBtn = document.getElementById("bot-close-btn");
  const body = document.getElementById("bot-body");
  if (!launcher || !panel || !body) return;

  function renderBotHome() {
    body.innerHTML = `
      <div class="bot-bubble">
        Hi there &mdash; I&rsquo;m Dr. Elangovan&rsquo;s Care Guide. Take your time. What brings you here today?
      </div>
      <div class="bot-options">
        ${Object.entries(BOT_FLOWS).map(([key, item]) => `
          <button type="button" class="bot-opt-btn" data-flow="${key}">${item.userLabel}</button>
        `).join("")}
      </div>
    `;
    body.querySelectorAll(".bot-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleBotSelect(btn.dataset.flow));
    });
  }

  function handleBotSelect(key) {
    const flow = BOT_FLOWS[key];
    if (!flow) return;
    body.innerHTML = `
      <div class="bot-bubble user">${flow.userLabel}</div>
      <div class="bot-typing" aria-label="Typing"><span></span><span></span><span></span></div>
    `;
    setTimeout(() => {
      const waUrl = `https://wa.me/919944119629?text=${encodeURIComponent(flow.waText)}`;
      body.innerHTML = `
        <div class="bot-bubble user">${flow.userLabel}</div>
        <div class="bot-bubble">${flow.reply}</div>
        <div class="bot-actions">
          <button type="button" class="btn btn-primary btn-sm" id="bot-prefill-btn">Pre-fill Booking Form</button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Chat on WhatsApp</a>
          <button type="button" class="btn btn-secondary btn-sm" id="bot-reset-btn">&larr; Choose another topic</button>
        </div>
      `;
      document.getElementById("bot-prefill-btn")?.addEventListener("click", () => {
        setBotOpen(false);
        jumpToBooking(flow.audience, flow.service);
      });
      document.getElementById("bot-reset-btn")?.addEventListener("click", renderBotHome);
    }, 450);
  }

  function setBotOpen(open) {
    panel.classList.toggle("open", open);
    panel.setAttribute("aria-hidden", String(!open));
    launcher.setAttribute("aria-expanded", String(open));
    if (open && !body.innerHTML.trim()) {
      renderBotHome();
    }
  }

  launcher.addEventListener("click", () => {
    setBotOpen(!panel.classList.contains("open"));
  });
  closeBtn?.addEventListener("click", () => setBotOpen(false));
  renderBotHome();
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderProof();
  initBreathingGuide();
  initCareBot();

  setupTabs("service-tabs", "data-aud", (val) => {
    activeServiceAud = val;
    renderServices();
  });

  setupTabs("proof-tabs", "data-cat", (val) => {
    activeProofCat = val;
    proofExpanded = false;
    renderProof();
  });

  document.getElementById("proof-search")?.addEventListener("input", (e) => {
    proofQuery = e.target.value;
    renderProof();
  });

  document.getElementById("proof-more-btn")?.addEventListener("click", () => {
    proofExpanded = !proofExpanded;
    renderProof();
  });

  /* Empathy pain cards prefill */
  document.querySelectorAll(".prefill-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToBooking(btn.dataset.audience, btn.dataset.service);
    });
  });

  /* Form audience pills */
  document.querySelectorAll(".aud-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".aud-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      updatePlaceholders(pill.dataset.audience);
      const select = document.getElementById("enquiry-type");
      if (pill.dataset.audience === "scholar") {
        select.value = "SPSS & Research Methodology Mentoring";
      } else if (pill.dataset.audience === "institution") {
        select.value = "Institutional Workshop / Guest Lecture";
      } else {
        select.value = "Stress, Anxiety & Burnout Counselling";
      }
    });
  });

  /* FAQ Accordion */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const answer = item.querySelector(".faq-answer");
    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-answer").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  /* Copy Phone */
  document.getElementById("copy-phone-btn")?.addEventListener("click", () => {
    copyText("+91 9944119629", "Phone number copied");
  });

  /* Enquiry Form Submission (WhatsApp + Email + Copy) */
  const form = document.getElementById("enquiry-form");
  const successBox = document.getElementById("form-success");
  const successSummary = document.getElementById("form-success-summary");
  const waBtn = document.getElementById("wa-launch-btn");
  const mailtoBtn = document.getElementById("mailto-launch-btn");
  const copyReqBtn = document.getElementById("copy-request-btn");
  let latestSummary = "";

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const type = form.enquiryType.value;
    const name = form.fullName.value.trim();
    const contact = form.contactInfo.value.trim();
    const date = form.preferredDate.value || "Flexible";
    const time = form.preferredTime.value;
    const org = form.organization.value.trim() || "Personal / Individual";
    const message = form.message.value.trim();

    const targetEmail = "elangovkl@gmail.com";
    const subject = `${type} — ${name}`;
    const body = [
      `Hello Dr. Elangovan,`,
      ``,
      `I would like to book / enquire about:`,
      `- Service: ${type}`,
      `- Name: ${name}`,
      `- Contact: ${contact}`,
      `- Organisation: ${org}`,
      `- Preferred Date: ${date}`,
      `- Preferred Time: ${time}`,
      ``,
      `Message:`,
      message,
      ``,
      `Warm regards,`,
      name
    ].join("\n");

    latestSummary = `To: ${targetEmail}\nSubject: ${subject}\n\n${body}`;
    successSummary.textContent = `Prepared for "${type}" (${date}, ${time}). Tap WhatsApp for the fastest response, or send by email to ${targetEmail}.`;
    waBtn.href = `https://wa.me/919944119629?text=${encodeURIComponent(body)}`;
    mailtoBtn.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    successBox.classList.add("visible");
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    showToast("Request ready to send");
  });

  form?.addEventListener("reset", () => successBox.classList.remove("visible"));
  copyReqBtn?.addEventListener("click", () => {
    if (latestSummary) copyText(latestSummary, "Enquiry summary copied");
  });

  /* Header Scroll & Accurate Scroll-Spy */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 24);
    const scrollPos = window.scrollY + 150;
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Mobile Drawer */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  function setMobileMenu(open) {
    mobileNav.classList.toggle("open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuToggle?.addEventListener("click", () => setMobileMenu(!mobileNav.classList.contains("open")));
  mobileNav?.addEventListener("click", (e) => {
    if (e.target === mobileNav || e.target.tagName === "A") setMobileMenu(false);
  });

  /* Scroll Reveal */
  const revealEls = document.querySelectorAll(".reveal");
  function revealVisibleNow() {
    const vh = window.innerHeight || 800;
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add("in-view");
    });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => observer.observe(el));
    revealVisibleNow();
    window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 120));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }
});
