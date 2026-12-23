/* ============================================================================
   Dr. Elangovan T — Academic & Behavioural Consultancy Website
   All data extracted verbatim from sites.google.com/view/dr-elangovan
   ============================================================================ */

const TRAININGS = [
  {
    date: "11 Feb 2026",
    period: "2025-2026",
    role: "Resource Person",
    text: "Resource person for NEP 2020 Orientation and Sensitization programme-7 on 11-02-2026 organized by the UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "10 Feb 2026",
    period: "2025-2026",
    role: "Resource Person",
    text: "Resource person for Faculty Induction Programme-13 (Online) on 10-02-2026 organized by UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "23 Jan 2026",
    period: "2025-2026",
    role: "SPSS Workshop",
    text: "Resource person for One Day Workshop on \"Hands-on Training: Descriptive Statistics Using SPSS\" organized by the Department of Psychology, Avinashilingam Institute for Home Science and Higher Education for Women, Coimbatore on 23-01-2026."
  },
  {
    date: "13 Dec 2025",
    period: "2025-2026",
    role: "Resource Person",
    text: "Resource person for NEP 2020 orientation and sensitization programme on 13-12-2025 organized by the UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "26 Sep 2025",
    period: "2025-2026",
    role: "Resource Person",
    text: "Resource person for Faculty Induction Programme-12 on 26-09-2025 organized by UGC-Malaviya Mission Teacher Training Centre, Bharathiar University, Coimbatore-46."
  },
  {
    date: "27–28 Feb 2025",
    period: "2025-2026",
    role: "SPSS Workshop",
    text: "Resource person for Two Days Hands on Training on “Data Analysis through SPSS” organized by the Department of Psychology, Bharathiar University, Coimbatore on 27-02-2025 and 28-02-2025."
  },
  {
    date: "13 Feb 2025",
    period: "2025-2026",
    role: "SPSS Workshop",
    text: "Resource person for Workshop on \"Data Analysis Using SPSS\" organized by the Department of Psychology, Sree Narayana Guru College, Coimbatore on 13-02-2025."
  },
  {
    date: "27 Sep 2024",
    period: "2022-2024",
    role: "Chairperson",
    text: "Chairperson in the International Conference on \"Creating a Safer Work for Children: Challenges, Solutions and Partnerships\" organized by the Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore on 27-09-2024."
  },
  {
    date: "27 Aug 2024",
    period: "2022-2024",
    role: "Guest Lecture",
    text: "Delivered a Guest Lecture titled \"Relationship Management\" to the UG & PG Students of English Literature at Hindusthan College of Arts & Science, Coimbatore on 27-08-2024."
  },
  {
    date: "28 Jul 2024",
    period: "2022-2024",
    role: "Resource Person",
    text: "Resource person for Bharathiar University, SDE programme M.Sc., Applied Psychology Practicals on 28-07-2024."
  },
  {
    date: "26 Dec 2023",
    period: "2022-2024",
    role: "Workshop",
    text: "Resource person for the One Day Workshop on \"Unleash the Inner Potential\" organized by the Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore on 26-12-2023."
  },
  {
    date: "27 Sep 2022",
    period: "2022-2024",
    role: "Awareness",
    text: "Conducted an Awareness Program on “Creating Mental Wellness” for MSW students at Sri Ramakrishna College of Art & Science, Coimbatore on 27th Sep 2022."
  },
  {
    date: "08 Mar 2018",
    period: "2017-2018",
    role: "Training",
    text: "Trained MSW students of Avinashilingam University for Women on “Self Defense Techniques” during Annual Rural Camp at Native Medicare Charitable Trust (NMCT), Somayampalayam, Coimbatore on 8th March 2018."
  },
  {
    date: "13 Oct 2017",
    period: "2017-2018",
    role: "Workshop",
    text: "Conducted One Day Workshop on “Diagnostic Criteria & Behavioural Training for ADHD Children” for Community Rehabilitation Workers (CRW) at Amar Seva Sangam, Thenkasi on 13th October 2017."
  },
  {
    date: "10 Sep 2017",
    period: "2017-2018",
    role: "Counselling",
    text: "Conducted One Day Counseling Session on “Stress Management Techniques for the Parents of CP & MR Children” at Amar Seva Sangam, Thenkasi on 10th September 2017."
  },
  {
    date: "26 Jul 2017",
    period: "2017-2018",
    role: "Guest Lecture",
    text: "Delivered One Day Guest Lecture on “Team Building & Goal Setting” for BBM students at Dr. N. G. P College of Arts & Science, Coimbatore on 26th July 2017."
  },
  {
    date: "05 Jul 2017",
    period: "2017-2018",
    role: "Guest Lecture",
    text: "Delivered One Day Guest Lecture on “Team Building & Goal Setting” for BBM students at Dr. N. G. P College of Arts & Science, Coimbatore on 05th July 2017."
  }
];

const PUBLICATIONS = [
  // Journal Articles (4)
  {
    year: "2015",
    type: "journal",
    label: "Journal Article",
    html: "Elangovan, T. &amp; Velayudhan, A. (2015). Correlates of personality and cyber anonymity among computer science engineering students. <em>Indian Journal of Applied Research</em>, 5(12), 112–114.",
    plain: "Elangovan, T. & Velayudhan, A. (2015). Correlates of personality and cyber anonymity among computer science engineering students. Indian Journal of Applied Research, 5(12), 112-114."
  },
  {
    year: "2014",
    type: "journal",
    label: "Journal Article",
    html: "Elangovan, T. &amp; Gayatridevi, S. (2014). Level of job satisfaction among medical professionals in Coimbatore. <em>International Journal of Psychosocial Research</em>, 3(2), 63–67.",
    plain: "Elangovan, T. & Gayatridevi, S. (2014). Level of job satisfaction among medical professionals in Coimbatore. International Journal of Psychosocial Research, 3(2), 63-67."
  },
  {
    year: "2012",
    type: "journal",
    label: "Journal Article",
    html: "Balakrishnamurthy, C., &amp; Elangovan, T. (2012). Impact of food habits on aggression level of adolescents. <em>Journal of Psychological Researches</em>, 56(1), 32–34.",
    plain: "Balakrishnamurthy, C., & Elangovan, T. (2012). Impact of food habits on aggression level of adolescents. Journal of Psychological Researches, 56(1), 32-34."
  },
  {
    year: "2010",
    type: "journal",
    label: "Journal Article",
    html: "Balakrishnamurthy, C., &amp; Elangovan, T. (2010). Efficacy of stress coping strategies on physiological stress arousal level of police officers. <em>Indian Journal of Health &amp; Wellbeing</em>, 128–130.",
    plain: "Balakrishnamurthy, C., & Elangovan, T. (2010). Efficacy of stress coping strategies on physiological stress arousal level of police officers. Indian Journal of Health & Wellbeing, 128-130."
  },

  // Edited Books (2)
  {
    year: "2014",
    type: "book",
    label: "Edited Book",
    html: "Elangovan, T., Krishnan, R. &amp; Velayudhan, A. (Eds.). (2014). <em>Social Sciences: The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore.</em> Coimbatore: Research &amp; Development Centre, Bharathiar University. ISBN: 978-81-92330-62-4.",
    plain: "Elangovan, T., Krishnan, R. & Velayudhan, A. (Eds.). (2014). Social Sciences: The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore. Coimbatore, Research & Development Centre, Bharathiar University. ISBN No: 978-81-92330-62-4"
  },
  {
    year: "2014",
    type: "book",
    label: "Edited Book",
    html: "Velayudhan, A., &amp; Elangovan, T. (Eds.). (2014). <em>Recent Trends in Psychology: Thinking styles and proactive coping among IT professionals.</em> Coimbatore: Department of Psychology, Bharathiar University.",
    plain: "Velayudhan, A., & Elangovan, T. (Eds.). (2014). Recent Trends in Psychology: Thinking styles and proactive coping among IT professionals. Coimbatore, Department of Psychology, Bharathiar University."
  },

  // Conference Presentations (16)
  {
    year: "2026",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a review paper “A systematic review: Cyberbullying and risk of suicidal behaviour across developmental stages” at the International Conference <em>BRAINSS 2026</em> jointly organized by Sri Ramachandra Institute of Higher Education and Research (DU) and Madras School of Social Work (MSSW), 8–9 January 2026.",
    plain: "Presented a review paper “A systematic review: Cyberbullying and risk of suicidal behaviour across developmental stages” at the International Conference BRAINSS 2026 jointly organized by Sri Ramachandra Institute of Higher Education and Research (DU) and Madras School of Social Work (MSSW), on 8th and 9th January 2026."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a paper (Hybrid Mode) on “The Link Between Social Networking Addiction, Loneliness and Examination Anxiety in College Students” in the International Conference 2024 jointly organized by Knowskills TVET College (Malaysia), Laxenia International Institute of Switzerland (Malaysia Campus), and Hindusthan College of Arts &amp; Science, Coimbatore, 22 November 2024.",
    plain: "Presented a paper (Hybrid Mode) on “The Link Between Social Networking Addiction, Loneliness and Examination Anxiety in College Students” in the International Conference 2024 jointly organized by the Knowskills TVET College, Malaysia, Laxenia international Institute of Switzerland (Malaysia Campus) and Hindusthan College of Arts & Science, Coimbatore on 22-11-2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a research paper on “Exploring the relationship between parenting styles and Anxiety among College students” in the international conference on “Creating a Safer Work for Children: Challenges, Solutions and Partnerships”, Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore, 27 September 2024.",
    plain: "Presented a research paper on “Exploring the relationship between parenting styles and Anxiety among College students” in the international conference on \"Creating a Safer Work for Children: Challenges, Solutions and Partnerships\" organized by the Department of Social Work, Dr. N.G.P. Arts and Science College, Coimbatore on 27-09-2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between social media addiction, self-efficacy and self-esteem among undergraduate college students in Coimbatore District” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between social media addiction, self-efficacy and self-esteem among undergraduate college students in Coimbatore District” in Two days National Seminar entitled “Psychology of Everyday Life (NSPEL)” organized by the department of psychology, school of science, Rathinam College of Arts & Science, Coimbatore on 06th and 07th March 2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Guided Presentation",
    html: "Guided and presented a paper on “Problematic internet usage and cognitive dissonance in college students: An exploratory study” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Problematic internet usage and cognitive dissonance in college students: An exploratory study” in Two days National Seminar entitled “Psychology of Everyday Life (NSPEL)” organized by the department of psychology, school of science, Rathinam College of Arts & Science, Coimbatore on 06th and 07th March 2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between academic performance, internet addiction and self-compassion among undergraduate college students” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between academic performance, internet addiction and self-compassion among undergraduate college students” in Two days National Seminar entitled “Psychology of Everyday Life (NSPEL)” organized by the department of psychology, school of science, Rathinam College of Arts & Science, Coimbatore on 06th and 07th March 2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Guided Presentation",
    html: "Guided and presented a paper on “The relationship between self-esteem and psychological well-being among undergraduate college students in Coimbatore District” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “The relationship between self-esteem and psychological well-being among undergraduate college students in Coimbatore District” in Two days National Seminar entitled “Psychology of Everyday Life (NSPEL)” organized by the department of psychology, school of science, Rathinam College of Arts & Science, Coimbatore on 06th and 07th March 2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between social media addiction, psychological well-being among undergraduate college students” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between social media addiction, psychological well-being among undergraduate college students” in Two days National Seminar entitled “Psychology of Everyday Life (NSPEL)” organized by the department of psychology, school of science, Rathinam College of Arts & Science, Coimbatore on 06th and 07th March 2024."
  },
  {
    year: "2024",
    type: "presentation",
    label: "Guided Presentation",
    html: "Guided and presented a paper on “Relationship between self-esteem, academic procrastination among private college students” in <em>Psychology of Everyday Life (NSPEL)</em>, Rathinam College of Arts &amp; Science, Coimbatore, 6–7 March 2024.",
    plain: "Guided and presented a paper on “Relationship between self-esteem, academic procrastination among private college students” in Two days National Seminar entitled “Psychology of Everyday Life (NSPEL)” organized by the department of psychology, school of science, Rathinam College of Arts & Science, Coimbatore on 06th and 07th March 2024."
  },
  {
    year: "2015",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a paper on “Correlates of personality and cyber anonymity among computer science engineering students” in the Two-day National Conference on Empowering People: Effective Social Work Approaches and Strategies, Department of Social Work, Bharathiar University, Coimbatore, 3–4 December 2015.",
    plain: "Presented a paper on “Correlates of personality and cyber anonymity among computer science engineering students” in the Two-day National Conference on Empowering People: Effective Social Work Approaches and Strategies, during 3rd and 4th December 2015, organized by Department of Social Work, Bharathiar University, Coimbatore."
  },
  {
    year: "2014",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a paper on “The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore” in International Symposium on Research Innovation for Quality Improvement in Higher Education, Research &amp; Development Centre, Bharathiar University, Coimbatore, 10–11 October 2014.",
    plain: "Presented a paper on “The effect of burnout among the managerial cadres of Bharat Electronics, Bangalore” in International Symposium on Research Innovation for Quality Improvement in Higher Education, during 10th & 11th October 2014, organized by Research & Development Centre, Bharathiar University, Coimbatore – 641046."
  },
  {
    year: "2014",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a paper on “Perception of Leadership Effectiveness among Employees of Public, Private and Entrepreneurial Industries in Coimbatore” in the UGC Sponsored National Conference on Enhancing Psychological Well-Being-2014, Department of Psychology, Bharathiar University, Coimbatore, 20–21 February 2014.",
    plain: "Presented a paper on “Perception of Leadership Effectiveness among Employees of Public, Private and Entrepreneurial Industries in Coimbatore” in the UGC Sponsored National Conference on Enhancing Psychological Well-Being-2014, during 20 & 21 February 2014, Organized by Department of Psychology, Bharathiar University, Coimbatore – 641046."
  },
  {
    year: "2013",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a Scientific paper on “Organizational Commitment among Employees of Production Units in Coimbatore Industrial Area” in <em>3rd International Science Congress Association (ISC-2013)</em>, Karunya University, Coimbatore, 8–9 December 2013.",
    plain: "Presented a Scientific paper on “Organizational Commitment among Employees of Production Units in Coimbatore Industrial Area” in 3rd International Science Congress Association (ISC-2013) on 8th & 9th December 2013 held at Karunya University, Coimbatore, Tamilnadu, India."
  },
  {
    year: "2013",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a Paper on “Enhancing self-esteem among Dyslexics - An Intervention based Strategy” in International Conference on Current Perspectives in Educational Psychology (<em>ICCPEP-2013</em>), TNOU &amp; Women's Christian College, Chennai, 28–29 November 2013.",
    plain: "Presented a Paper on “Enhancing self-esteem among Dyslexics - An Intervention based Strategy\" in International Conference on Current Perspectives in Educational Psychology (ICCPEP - 2013) organized by School of Social Sciences, TNOU & Department of Psychology, Women's Christian College during 28th & 29th November 2013 at Women's Christian College, Chennai-6."
  },
  {
    year: "2013",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a scientific paper on “Level of job satisfaction among medical professional in Coimbatore” in the <em>48th National and 17th International Indian Academy of Applied Psychology Conference</em>, Karnatak University, Dharwad, 22–24 May 2013.",
    plain: "Presented a scientific paper on “Level of job satisfaction among medical professional in Coimbatore” in the 48th National and 17th International Indian Academy of Applied Psychology Conference, during 22nd to 24th May 2013, organized by Department of Post Graduate Studies & Research in Psychology, Karnatak University, Dharwad."
  },
  {
    year: "2012",
    type: "presentation",
    label: "Conference Presentation",
    html: "Presented a paper on “Emotional intelligence as an influencing factor of organizational citizenship behaviour among textile workers in Coimbatore” in the National Seminar on Perspectives on Life Style Changes, Directorate of Distance Education, Psychology Wing, Annamalai University, 17–18 February 2012.",
    plain: "Presented a paper on “Emotional intelligence as an influencing factor of organizational citizenship behaviour among textile workers in Coimbatore” in the National Seminar on Perspectives on Life Style Changes, Directorate of Distance Education, Psychology Wing, Annamalai University during 17 & 18 February 2012."
  }
];

const COURSES = [
  { code: "01", title: "Strategies and Skill in Group Counselling", term: "even", meta: "Even Semester · Offered 2025–26" },
  { code: "02", title: "Applied Clinical Psychology (Practical)", term: "even", meta: "Even Semester · Offered 2025–26" },
  { code: "03", title: "Personality Development", term: "even", meta: "Even Semester · Offered 2025–26" },
  { code: "04", title: "General Psychology for Occupational Therapy", term: "even", meta: "1st Year Bachelor of Occupational Therapy · 2025–26" },
  { code: "01", title: "Psychological Intervention and Rehabilitation", term: "odd", meta: "Odd Semester · Offered 2025" },
  { code: "02", title: "Basic Skills in Counselling", term: "odd", meta: "Odd Semester · Offered 2025" },
  { code: "03", title: "Assessment for Counselling", term: "odd", meta: "Odd Semester · Offered 2025" },
  { code: "04", title: "Community Psychology", term: "odd", meta: "Odd Semester · Offered 2025" },
  { code: "05", title: "Social Psychology", term: "odd", meta: "Odd Semester · Offered 2025" },
  { code: "06", title: "Sports Psychology", term: "odd", meta: "Odd Semester · Offered 2025" }
];

const RESOURCE_GROUPS = [
  {
    title: "Digital Libraries",
    links: [
      { name: "National Digital Library of India (NDLI)", url: "https://ndl.iitkgp.ac.in/" },
      { name: "Internet Archive: Digital Library", url: "https://archive.org/" },
      { name: "Open Library", url: "https://openlibrary.org/" },
      { name: "Project Gutenberg", url: "https://gutenberg.org/" }
    ]
  },
  {
    title: "Thesis & Journal Databases",
    links: [
      { name: "Shodhganga: Indian Theses @ INFLIBNET", url: "https://shodhganga.inflibnet.ac.in/" },
      { name: "Google Scholar", url: "https://scholar.google.com/" },
      { name: "ScienceDirect", url: "https://www.sciencedirect.com/" },
      { name: "PubMed Central Home", url: "https://pmc.ncbi.nlm.nih.gov/" },
      { name: "Open Access Button", url: "https://openaccessbutton.org/" },
      { name: "JSTOR Home", url: "https://www.jstor.org/" },
      { name: "Directory of Open Access Journals (DOAJ)", url: "https://doaj.org/" }
    ]
  },
  {
    title: "Weblinks",
    links: [
      { name: "American Psychological Association (APA)", url: "https://www.apa.org/" },
      { name: "Association for Psychological Science (APS)", url: "https://www.psychologicalscience.org/" },
      { name: "PsychCentral", url: "https://psychcentral.com/" },
      { name: "Psychology Today", url: "https://www.psychologytoday.com/intl" },
      { name: "All About Psychology", url: "https://www.all-about-psychology.com/" },
      { name: "Simply Psychology", url: "https://www.simplypsychology.org/" }
    ]
  },
  {
    title: "Online Tests",
    links: [
      { name: "PsyToolkit", url: "https://www.psytoolkit.org/" },
      { name: "Psychology Tools (psychologytools.com)", url: "https://www.psychologytools.com/" },
      { name: "Psychology-Tools (psychology-tools.com)", url: "https://psychology-tools.com/" },
      { name: "Psychological Online Assessment (PsyTests)", url: "https://psytests.org/en.html" }
    ]
  }
];

/* Helpers */
const ARROW_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`;
const COPY_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>`;
const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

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
    return true;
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
    return true;
  }
}

/* Render Trainings */
let activePeriod = "all";
let showAllTrainings = false;
const INITIAL_TRAINING_COUNT = 7;

function renderTrainings() {
  const list = document.getElementById("training-list");
  const moreWrap = document.getElementById("training-more-wrap");
  const moreBtn = document.getElementById("training-more-btn");

  const filtered = activePeriod === "all"
    ? TRAININGS
    : TRAININGS.filter((item) => item.period === activePeriod);

  const visible = (activePeriod === "all" && !showAllTrainings)
    ? filtered.slice(0, INITIAL_TRAINING_COUNT)
    : filtered;

  list.innerHTML = visible.map((item) => `
    <div class="training-row">
      <span class="training-date">${item.date}</span>
      <p class="training-text">${item.text}</p>
      <span class="training-role">${item.role}</span>
    </div>
  `).join("");

  if (activePeriod === "all" && filtered.length > INITIAL_TRAINING_COUNT) {
    moreWrap.style.display = "block";
    moreBtn.textContent = showAllTrainings
      ? "Show Recent Sessions"
      : `Show All ${filtered.length} Sessions`;
  } else {
    moreWrap.style.display = "none";
  }
}

/* Render Publications */
let activePubType = "all";
let pubQuery = "";

function renderPublications() {
  const container = document.getElementById("pub-list");
  const q = pubQuery.trim().toLowerCase();

  const filtered = PUBLICATIONS.filter((pub) => {
    const matchesType = activePubType === "all" || pub.type === activePubType;
    const matchesQuery = !q || pub.plain.toLowerCase().includes(q) || pub.year.includes(q) || pub.label.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">No publications match &ldquo;${q.replace(/[<>&"]/g, "")}&rdquo;. Try another keyword or filter.</div>`;
    return;
  }

  container.innerHTML = filtered.map((pub, idx) => `
    <article class="pub-card">
      <span class="pub-year">${pub.year}</span>
      <div>
        <span class="pub-meta ${pub.type}">${pub.label}</span>
        <p class="pub-citation">${pub.html}</p>
      </div>
      <button type="button" class="copy-btn" data-copy-idx="${idx}" aria-label="Copy citation">
        ${COPY_SVG}
        <span>Copy</span>
      </button>
    </article>
  `).join("");

  container.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pub = filtered[Number(btn.dataset.copyIdx)];
      if (!pub) return;
      await copyText(pub.plain, "Citation copied to clipboard");
      btn.classList.add("copied");
      btn.innerHTML = `${CHECK_SVG}<span>Copied</span>`;
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = `${COPY_SVG}<span>Copy</span>`;
      }, 2000);
    });
  });
}

/* Render Courses */
let activeTerm = "all";

function renderCourses() {
  const grid = document.getElementById("courses-grid");
  const filtered = activeTerm === "all"
    ? COURSES
    : COURSES.filter((c) => c.term === activeTerm);

  grid.innerHTML = filtered.map((course) => `
    <article class="course-card">
      <span class="course-code">${course.code}</span>
      <div>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-term">${course.meta}</p>
      </div>
    </article>
  `).join("");
}

/* Render Resources */
function renderResources() {
  const grid = document.getElementById("resources-grid");
  grid.innerHTML = RESOURCE_GROUPS.map((group) => `
    <div class="resource-group">
      <h3 class="resource-group-title">
        <span>${group.title}</span>
        <span class="resource-count">${group.links.length} links</span>
      </h3>
      <ul class="resource-links">
        ${group.links.map((link) => `
          <li>
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="resource-link">
              <span>${link.name}</span>
              ${ARROW_SVG}
            </a>
          </li>
        `).join("")}
      </ul>
    </div>
  `).join("");
}

/* Wire Tabs Utility */
function setupTabs(containerId, attr, onSelect) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      el.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      onSelect(btn.getAttribute(attr));
    });
  });
}

/* Initialize */
document.addEventListener("DOMContentLoaded", () => {
  renderTrainings();
  renderPublications();
  renderCourses();
  renderResources();

  setupTabs("training-tabs", "data-period", (val) => {
    activePeriod = val;
    showAllTrainings = false;
    renderTrainings();
  });

  document.getElementById("training-more-btn")?.addEventListener("click", () => {
    showAllTrainings = !showAllTrainings;
    renderTrainings();
  });

  setupTabs("pub-tabs", "data-type", (val) => {
    activePubType = val;
    renderPublications();
  });

  document.getElementById("pub-search")?.addEventListener("input", (e) => {
    pubQuery = e.target.value;
    renderPublications();
  });

  setupTabs("course-tabs", "data-term", (val) => {
    activeTerm = val;
    renderCourses();
  });

  /* Copy Phone */
  document.getElementById("copy-phone-btn")?.addEventListener("click", () => {
    copyText("+91 9944119629", "Phone number copied");
  });

  /* Enquiry Form Handler */
  const form = document.getElementById("enquiry-form");
  const successBox = document.getElementById("form-success");
  const successSummary = document.getElementById("form-success-summary");
  const mailtoBtn = document.getElementById("mailto-launch-btn");
  const copyReqBtn = document.getElementById("copy-request-btn");
  let latestSummaryText = "";

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const type = form.enquiryType.value;
    const name = form.fullName.value.trim();
    const contact = form.contactInfo.value.trim();
    const date = form.preferredDate.value || "Not specified";
    const time = form.preferredTime.value;
    const org = form.organization.value.trim() || "Not specified";
    const message = form.message.value.trim();

    const isAcademic =
      type.includes("Student") || type.includes("Research Collaboration");
    const targetEmail = isAcademic
      ? "drelangovan@sriramachandra.edu.in"
      : "elangovkl@gmail.com";

    const subject = `${type} Enquiry — ${name}`;
    const body = [
      `Dear Dr. Elangovan,`,
      ``,
      `I would like to request the following:`,
      `- Enquiry Type: ${type}`,
      `- Name: ${name}`,
      `- Contact: ${contact}`,
      `- Institution / Organization: ${org}`,
      `- Preferred Date: ${date}`,
      `- Preferred Time: ${time}`,
      ``,
      `Details / Message:`,
      message,
      ``,
      `Warm regards,`,
      name
    ].join("\n");

    latestSummaryText = `To: ${targetEmail}\nSubject: ${subject}\n\n${body}`;
    successSummary.textContent = `Prepared for ${targetEmail} regarding "${type}" (${date}, ${time}).`;
    mailtoBtn.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    successBox.classList.add("visible");
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    showToast("Enquiry summary prepared");
  });

  form?.addEventListener("reset", () => {
    successBox.classList.remove("visible");
  });

  copyReqBtn?.addEventListener("click", () => {
    if (latestSummaryText) {
      copyText(latestSummaryText, "Enquiry details copied");
    }
  });

  /* Header Scroll Elevation & Active Section Highlight */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateHeader() {
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    const scrollPos = window.scrollY + 150;
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        currentId = sec.id;
      }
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

  menuToggle?.addEventListener("click", () => {
    setMobileMenu(!mobileNav.classList.contains("open"));
  });

  mobileNav?.addEventListener("click", (e) => {
    if (e.target === mobileNav || e.target.tagName === "A") {
      setMobileMenu(false);
    }
  });

  /* Scroll Reveal (mark above/in-viewport elements immediately) */
  const revealEls = document.querySelectorAll(".reveal");
  function revealVisibleNow() {
    const vh = window.innerHeight || 800;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("in-view");
      }
    });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
    revealVisibleNow();
    window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 120));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }
});
