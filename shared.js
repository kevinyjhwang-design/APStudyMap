// ── Shared Data & State ──

const ALL_AP_SUBJECTS = [
  "AP Calculus AB", "AP Calculus BC", "AP Statistics",
  "AP Biology", "AP Chemistry", "AP Physics 1", "AP Physics 2", "AP Physics C",
  "AP US History", "AP World History", "AP European History", "AP US Government",
  "AP Comparative Government", "AP Human Geography", "AP Psychology",
  "AP English Language", "AP English Literature",
  "AP Computer Science A", "AP Computer Science Principles",
  "AP Macroeconomics", "AP Microeconomics",
  "AP Art History", "AP Spanish", "AP French", "AP Latin",
  "AP Environmental Science", "AP Research", "AP Seminar"
];

const AP_EXAM_DATES_2026 = [
  { name: "AP Art History",               date: "2026-05-04", time: "8:00 AM",  week: "week1" },
  { name: "AP Human Geography",           date: "2026-05-04", time: "12:00 PM", week: "week1" },
  { name: "AP US Government & Politics",  date: "2026-05-05", time: "8:00 AM",  week: "week1" },
  { name: "AP Calculus AB",               date: "2026-05-05", time: "8:00 AM",  week: "week1" },
  { name: "AP Calculus BC",               date: "2026-05-05", time: "8:00 AM",  week: "week1" },
  { name: "AP Computer Science Principles", date: "2026-05-05", time: "12:00 PM", week: "week1" },
  { name: "AP English Literature",        date: "2026-05-06", time: "8:00 AM",  week: "week1" },
  { name: "AP Spanish Language",          date: "2026-05-06", time: "8:00 AM",  week: "week1" },
  { name: "AP US History",                date: "2026-05-07", time: "8:00 AM",  week: "week1" },
  { name: "AP Computer Science A",        date: "2026-05-07", time: "12:00 PM", week: "week1" },
  { name: "AP Macroeconomics",            date: "2026-05-08", time: "8:00 AM",  week: "week1" },
  { name: "AP Seminar",                   date: "2026-05-08", time: "12:00 PM", week: "week1" },
  { name: "AP Biology",                   date: "2026-05-11", time: "8:00 AM",  week: "week2" },
  { name: "AP Environmental Science",     date: "2026-05-11", time: "12:00 PM", week: "week2" },
  { name: "AP English Language",          date: "2026-05-12", time: "8:00 AM",  week: "week2" },
  { name: "AP Psychology",                date: "2026-05-12", time: "12:00 PM", week: "week2" },
  { name: "AP Chemistry",                 date: "2026-05-13", time: "8:00 AM",  week: "week2" },
  { name: "AP Statistics",                date: "2026-05-13", time: "12:00 PM", week: "week2" },
  { name: "AP World History",             date: "2026-05-14", time: "8:00 AM",  week: "week2" },
  { name: "AP French Language",           date: "2026-05-14", time: "12:00 PM", week: "week2" },
  { name: "AP European History",          date: "2026-05-15", time: "8:00 AM",  week: "week2" },
  { name: "AP Physics 1",                 date: "2026-05-15", time: "12:00 PM", week: "week2" },
  { name: "AP Microeconomics",            date: "2026-05-15", time: "12:00 PM", week: "week2" },
  { name: "AP Physics C",                 date: "2026-05-15", time: "2:00 PM",  week: "week2" },
];

const ROADMAP_DATA = {
  "AP Calculus AB": [
    { phase: "Foundation Review", time: "12+ weeks before", status: "far",
      desc: "Strengthen algebra and pre-calculus fundamentals before diving in.",
      topics: ["Limits", "Algebra review", "Trig identities", "Function behavior"] },
    { phase: "Derivatives Deep Dive", time: "9–12 weeks before", status: "far",
      desc: "Master all differentiation rules and their applications.",
      topics: ["Derivative definition", "Product/Quotient rules", "Chain rule", "Implicit differentiation", "Related rates"] },
    { phase: "Applications of Derivatives", time: "7–9 weeks before", status: "far",
      desc: "Apply derivatives to optimization and curve sketching.",
      topics: ["MVT", "Critical points", "Optimization", "L'Hôpital's rule", "FRQs"] },
    { phase: "Integration", time: "5–7 weeks before", status: "far",
      desc: "Build fluency with integrals and the Fundamental Theorem.",
      topics: ["Riemann sums", "u-substitution", "FTC Parts 1 & 2", "Area between curves"] },
    { phase: "Full Practice Tests", time: "3–5 weeks before", status: "far",
      desc: "Take timed full-length practice exams under real conditions.",
      topics: ["Timed MCQ", "FRQ practice", "Score analysis", "Weakness review"] },
    { phase: "Final Review", time: "1–2 weeks before", status: "far",
      desc: "Flashcards, formula sheets, and light review. No cramming.",
      topics: ["Formula sheet", "Common mistakes", "Exam strategy", "Rest"] },
  ],
  "AP Biology": [
    { phase: "Cell Biology & Chemistry", time: "14+ weeks before", status: "far",
      desc: "Core biochemistry, cell structure, and membrane transport.",
      topics: ["Macromolecules", "Cell organelles", "Membrane structure", "Cell communication"] },
    { phase: "Genetics & Heredity", time: "10–14 weeks before", status: "far",
      desc: "DNA replication, transcription, translation, and Mendelian genetics.",
      topics: ["DNA structure", "Replication", "Transcription", "Translation", "Punnett squares", "Mutations"] },
    { phase: "Evolution & Natural Selection", time: "7–10 weeks before", status: "far",
      desc: "Mechanisms of evolution and phylogenetics.",
      topics: ["Natural selection", "Hardy-Weinberg", "Speciation", "Phylogenetic trees"] },
    { phase: "Ecology", time: "5–7 weeks before", status: "far",
      desc: "Population, community, and ecosystem dynamics.",
      topics: ["Population models", "Energy flow", "Nutrient cycles", "Biomes"] },
    { phase: "Practice Exams", time: "3–5 weeks before", status: "far",
      desc: "Full exams with detailed FRQ practice.",
      topics: ["Experimental design FRQs", "Data analysis", "MCQ strategy"] },
    { phase: "Final Review", time: "1–2 weeks before", status: "far",
      desc: "Review big ideas and common experimental themes.",
      topics: ["Big Ideas 1–4", "Lab procedures", "Exam logistics"] },
  ],
  "AP US History": [
    { phase: "Periods 1–3 (1491–1800)", time: "14+ weeks before", status: "far",
      desc: "Colonial era, revolution, and early republic.",
      topics: ["Native Americas", "Colonization", "Revolution", "Constitution", "Early republic"] },
    { phase: "Periods 4–6 (1800–1898)", time: "10–14 weeks before", status: "far",
      desc: "Expansion, Civil War, and Reconstruction.",
      topics: ["Westward expansion", "Antebellum period", "Civil War", "Reconstruction", "Gilded Age"] },
    { phase: "Periods 7–9 (1898–present)", time: "7–10 weeks before", status: "far",
      desc: "Progressive Era through modern times.",
      topics: ["Imperialism", "WWI & WWII", "Cold War", "Civil Rights", "Modern America"] },
    { phase: "SAQ & LEQ Practice", time: "5–7 weeks before", status: "far",
      desc: "Master the free-response question types.",
      topics: ["SAQ", "LEQ structure", "Thesis writing", "Contextualization"] },
    { phase: "DBQ Mastery", time: "3–5 weeks before", status: "far",
      desc: "Document-Based Question writing under timed conditions.",
      topics: ["Document sourcing", "HAPP", "Complexity", "Practice DBQs"] },
    { phase: "Final Review", time: "1–2 weeks before", status: "far",
      desc: "Key themes, turning points, and writing polish.",
      topics: ["Timeline review", "Argumentation tips", "Rest & logistics"] },
  ],
  "AP Psychology": [
    { phase: "Biological Bases", time: "10+ weeks before", status: "far",
      desc: "Neuroscience, brain structure, and genetics.",
      topics: ["Neurons", "Brain regions", "States of consciousness", "Genetics"] },
    { phase: "Sensation, Perception & Learning", time: "7–10 weeks before", status: "far",
      desc: "How we sense the world and how we learn.",
      topics: ["Sensation", "Perception", "Classical conditioning", "Operant conditioning", "Observational learning"] },
    { phase: "Memory, Cognition & Language", time: "5–7 weeks before", status: "far",
      desc: "Memory models, thinking, and language development.",
      topics: ["Memory models", "Encoding/storage", "Problem solving", "Language acquisition"] },
    { phase: "Personality, Motivation & Disorders", time: "3–5 weeks before", status: "far",
      desc: "Psychological theories, disorders, and treatment.",
      topics: ["Personality theories", "Motivation", "Psychological disorders", "Therapies"] },
    { phase: "Practice & Review", time: "1–2 weeks before", status: "far",
      desc: "FRQ practice and vocabulary review.",
      topics: ["Key vocabulary", "FRQ format", "Full practice exam"] },
  ],
  "AP English Language": [
    { phase: "Rhetoric Foundations", time: "10+ weeks before", status: "far",
      desc: "Master rhetorical analysis vocabulary and strategies.",
      topics: ["Ethos/Pathos/Logos", "Diction", "Syntax", "Tone", "Rhetorical devices"] },
    { phase: "Rhetorical Analysis Essays", time: "7–10 weeks before", status: "far",
      desc: "Practice analyzing non-fiction passages under timed conditions.",
      topics: ["Thesis writing", "Evidence selection", "Commentary", "Timed practice"] },
    { phase: "Synthesis Essays", time: "5–7 weeks before", status: "far",
      desc: "Synthesize multiple sources into a cohesive argument.",
      topics: ["Source integration", "Citation", "Argumentation", "Counterarguments"] },
    { phase: "Argument Essays", time: "3–5 weeks before", status: "far",
      desc: "Craft original arguments on contemporary topics.",
      topics: ["Original evidence", "Line of reasoning", "Style", "Practice prompts"] },
    { phase: "MCQ & Final Review", time: "1–2 weeks before", status: "far",
      desc: "Passage analysis MCQ and writing polish.",
      topics: ["MCQ strategies", "Common errors", "Timed FRQ", "Rest"] },
  ],
  "AP Computer Science A": [
    { phase: "Java Fundamentals", time: "12+ weeks before", status: "far",
      desc: "Variables, control flow, and basic Java syntax.",
      topics: ["Data types", "Loops", "Conditionals", "Methods", "Scope"] },
    { phase: "OOP & Classes", time: "9–12 weeks before", status: "far",
      desc: "Object-oriented programming, inheritance, and polymorphism.",
      topics: ["Classes/Objects", "Constructors", "Inheritance", "Polymorphism", "Interfaces"] },
    { phase: "Arrays & ArrayLists", time: "6–9 weeks before", status: "far",
      desc: "Work with collections and traverse/manipulate them.",
      topics: ["1D arrays", "2D arrays", "ArrayList", "Enhanced for loops"] },
    { phase: "Recursion & Algorithms", time: "4–6 weeks before", status: "far",
      desc: "Recursive thinking and algorithm analysis.",
      topics: ["Recursion", "Searching", "Sorting", "Big-O basics"] },
    { phase: "Practice Exams", time: "2–4 weeks before", status: "far",
      desc: "Free-response coding and MCQ under timed conditions.",
      topics: ["FRQ practice", "Code tracing", "Debug exercises"] },
    { phase: "Final Review", time: "1–2 weeks before", status: "far",
      desc: "Review labs, common patterns, and exam logistics.",
      topics: ["Labs review", "Common bugs", "Exam strategy"] },
  ],
};

const PRACTICE_QUESTIONS = {
  "calculus-ab": [
    { q: "What is the derivative of f(x) = x³ + 4x² − 7x + 2?",
      opts: ["3x² + 8x − 7", "3x² + 4x − 7", "x² + 8x − 7", "3x² + 8x"],
      answer: 0, explain: "Using the power rule: d/dx[xⁿ] = nxⁿ⁻¹. Differentiating each term: 3x², 8x, −7, and 0." },
    { q: "∫(2x + 3)dx =",
      opts: ["x² + 3x + C", "2x² + 3x + C", "x² + 3 + C", "2 + C"],
      answer: 0, explain: "Integrate term by term: ∫2x dx = x², ∫3 dx = 3x. Add constant C." },
    { q: "If f(x) = sin(x²), what is f'(x)?",
      opts: ["cos(x²)", "2x·cos(x²)", "cos(2x)", "2cos(x²)"],
      answer: 1, explain: "Chain rule: f'(x) = cos(x²) · d/dx[x²] = cos(x²) · 2x = 2x·cos(x²)" },
    { q: "The limit as x→0 of (sin x)/x is:",
      opts: ["0", "∞", "1", "undefined"],
      answer: 2, explain: "This is a fundamental limit: lim(x→0) sin(x)/x = 1. Provable via L'Hôpital's rule or squeeze theorem." },
    { q: "What is the area between y = x² and y = x from x = 0 to x = 1?",
      opts: ["1/6", "1/3", "1/2", "1/4"],
      answer: 0, explain: "∫₀¹ (x − x²)dx = [x²/2 − x³/3]₀¹ = (1/2 − 1/3) = 1/6" },
  ],
  "statistics": [
    { q: "A distribution is described as 'skewed right.' Which is true?",
      opts: ["Mean < Median", "Mean > Median", "Mean = Median", "Cannot determine"],
      answer: 1, explain: "In a right-skewed distribution, the tail extends to the right, pulling the mean above the median." },
    { q: "If P(A) = 0.3 and P(B) = 0.5 and A and B are independent, then P(A ∩ B) =",
      opts: ["0.8", "0.15", "0.2", "0.35"],
      answer: 1, explain: "For independent events: P(A ∩ B) = P(A) · P(B) = 0.3 × 0.5 = 0.15" },
    { q: "What does a p-value of 0.03 mean?",
      opts: ["There's a 3% chance H₀ is true", "If H₀ is true, the probability of observing results at least this extreme is 3%", "The effect size is 3%", "There's a 97% chance H₁ is true"],
      answer: 1, explain: "The p-value is the probability of observing results as extreme as the data, assuming H₀ is true." },
    { q: "A 95% confidence interval means:",
      opts: ["95% of data falls in this interval", "There's a 95% chance the true parameter is in this interval", "If we repeated the procedure many times, ~95% of intervals would capture the true parameter", "The sample mean is 95% accurate"],
      answer: 2, explain: "Frequentist interpretation: 95% of identically constructed intervals from repeated samples would contain the true parameter." },
    { q: "Which of the following increases the power of a hypothesis test?",
      opts: ["Decreasing the significance level (α)", "Decreasing the sample size", "Increasing the sample size", "Increasing the standard deviation"],
      answer: 2, explain: "Larger n reduces variability, making it easier to detect a true effect, increasing power." },
  ],
  "biology": [
    { q: "Which process converts glucose to pyruvate and produces a net gain of 2 ATP?",
      opts: ["Krebs cycle", "Glycolysis", "Oxidative phosphorylation", "Fermentation"],
      answer: 1, explain: "Glycolysis splits one glucose (6C) into two pyruvate molecules (3C each), producing a net gain of 2 ATP and 2 NADH in the cytoplasm." },
    { q: "According to Hardy-Weinberg, which condition is NOT required for equilibrium?",
      opts: ["Large population", "Random mating", "Natural selection", "No mutation"],
      answer: 2, explain: "Hardy-Weinberg requires: no selection, no mutation, no migration, random mating, large population. Natural selection violates equilibrium." },
    { q: "Which organelle synthesizes proteins destined for secretion?",
      opts: ["Mitochondria", "Nucleus", "Rough ER", "Smooth ER"],
      answer: 2, explain: "Rough ER is studded with ribosomes and synthesizes proteins that are packaged and secreted." },
    { q: "During meiosis II, sister chromatids separate. This resembles which phase of mitosis?",
      opts: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
      answer: 2, explain: "In anaphase of mitosis, sister chromatids are pulled to opposite poles — the same occurs in meiosis II anaphase." },
    { q: "A point mutation changing UGG to UGA would result in:",
      opts: ["A conservative substitution", "A missense mutation", "A nonsense mutation", "A silent mutation"],
      answer: 2, explain: "UGG codes for Tryptophan; UGA is a stop codon. This nonsense mutation causes premature termination." },
  ],
  "us-history": [
    { q: "The Missouri Compromise of 1820 primarily addressed:",
      opts: ["Abolishing the transatlantic slave trade", "The balance of slave and free states as the nation expanded", "The rights of freedpeople after the Revolution", "Trade disputes with Britain"],
      answer: 1, explain: "The Missouri Compromise admitted Missouri as a slave state and Maine as a free state, prohibiting slavery north of 36°30'." },
    { q: "The 'New Deal' programs of FDR were primarily designed to:",
      opts: ["Prepare the US for WWII", "Provide relief, recovery, and reform during the Great Depression", "Strengthen US military capabilities", "Promote US imperialism abroad"],
      answer: 1, explain: "The New Deal's 3 Rs — Relief, Recovery, Reform — addressed the Great Depression." },
    { q: "The significance of Brown v. Board (1954) was:",
      opts: ["It granted women the right to vote", "It declared school segregation unconstitutional, overturning Plessy v. Ferguson", "It mandated affirmative action in universities", "It ended the poll tax"],
      answer: 1, explain: "Brown ruled that 'separate but equal' in education was inherently unequal, overturning Plessy v. Ferguson (1896)." },
    { q: "The Truman Doctrine (1947) committed the US to:",
      opts: ["Rebuilding Europe through economic aid", "Military intervention in Korea", "Supporting free peoples resisting communist subjugation", "Creating NATO"],
      answer: 2, explain: "The Truman Doctrine pledged US support to nations threatened by communist takeover, establishing Cold War containment policy." },
    { q: "The term 'manifest destiny' expressed the belief that:",
      opts: ["The US should remain isolated from European conflicts", "The US was divinely destined to expand across North America", "Slavery was a necessary economic institution", "States had the right to nullify federal law"],
      answer: 1, explain: "'Manifest Destiny' was the 19th century belief that US expansion to the Pacific was inevitable and divinely ordained." },
  ],
  "psychology": [
    { q: "Ivan Pavlov's experiments demonstrated:",
      opts: ["Operant conditioning", "Observational learning", "Classical conditioning", "Humanistic psychology"],
      answer: 2, explain: "Pavlov showed classical conditioning: a neutral stimulus (bell) paired with an unconditioned stimulus (food) produces a conditioned response." },
    { q: "Erikson's primary conflict of adolescence is:",
      opts: ["Trust vs. Mistrust", "Initiative vs. Guilt", "Identity vs. Role Confusion", "Intimacy vs. Isolation"],
      answer: 2, explain: "Stage 5 (adolescence) centers on Identity vs. Role Confusion — teenagers explore who they are." },
    { q: "Which neurotransmitter is most associated with reward and motivation?",
      opts: ["Serotonin", "GABA", "Dopamine", "Acetylcholine"],
      answer: 2, explain: "Dopamine is the primary neurotransmitter in the brain's reward pathway." },
    { q: "The bystander effect predicts that:",
      opts: ["People are more likely to help when alone than in groups", "Aggressive people ignore bystanders", "Observers help more when the victim is familiar", "People help more in crowded spaces"],
      answer: 0, explain: "Darley & Latané showed individuals are less likely to help in an emergency when others are present (diffusion of responsibility)." },
    { q: "A standardized questionnaire measuring anxiety is an example of:",
      opts: ["Case study", "Naturalistic observation", "Physiological measure", "Self-report measure"],
      answer: 3, explain: "Standardized questionnaires where participants report their own experiences are self-report measures." },
  ],
  "chemistry": [
    { q: "Which intermolecular force is strongest?",
      opts: ["London dispersion forces", "Dipole-dipole forces", "Hydrogen bonding", "Ion-dipole forces"],
      answer: 3, explain: "Ion-dipole forces are generally the strongest, followed by hydrogen bonding, dipole-dipole, then London dispersion." },
    { q: "The Henderson-Hasselbalch equation relates:",
      opts: ["Pressure to temperature", "pH to pKa and the ratio of conjugate base to weak acid", "Concentration to moles", "Enthalpy to entropy"],
      answer: 1, explain: "pH = pKa + log([A⁻]/[HA]). It predicts buffer pH from the pKa and concentrations of conjugate pairs." },
    { q: "When ΔH < 0 and ΔS > 0, ΔG is:",
      opts: ["Always positive", "Always negative (spontaneous)", "Depends on temperature", "Cannot be determined"],
      answer: 1, explain: "ΔG = ΔH − TΔS. When ΔH < 0 and ΔS > 0, both terms make ΔG negative at all temperatures." },
    { q: "In a galvanic cell, oxidation occurs at the:",
      opts: ["Cathode", "Anode", "Salt bridge", "Electrolyte"],
      answer: 1, explain: "AN OX (anode = oxidation), RED CAT (reduction = cathode)." },
    { q: "The rate-determining step of a reaction mechanism is the:",
      opts: ["First step", "Fastest step", "Slowest step", "Last step"],
      answer: 2, explain: "The rate-determining step is the slowest step — it controls the overall reaction rate." },
  ],
  "english-lang": [
    { q: "A writer using irony to mock societal norms is employing:",
      opts: ["Anaphora", "Satire", "Alliteration", "Hyperbole"],
      answer: 1, explain: "Satire uses humor, irony, exaggeration, or ridicule to expose and critique societal problems." },
    { q: "'As a 30-year surgeon, I recommend this treatment.' This is an appeal to:",
      opts: ["Pathos", "Logos", "Ethos", "Kairos"],
      answer: 2, explain: "Ethos establishes the speaker's credibility. Citing professional experience is a classic ethos appeal." },
    { q: "Which is an example of anaphora?",
      opts: ["'It was the best of times, it was the worst of times.'", "'We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields.'", "'She sells seashells by the seashore.'", "'All the world's a stage.'"],
      answer: 1, explain: "Anaphora is repetition at the beginning of successive clauses. Churchill repeats 'we shall fight.'" },
    { q: "A synthesis essay primarily requires students to:",
      opts: ["Analyze the rhetoric of a single passage", "Write a personal narrative", "Integrate multiple sources to support an original argument", "Summarize a given text"],
      answer: 2, explain: "The AP Lang synthesis essay asks students to read 6–7 sources and write an argument integrating at least 3." },
    { q: "Which sentence is most concise and active?",
      opts: ["The report was written by the committee over many weeks.", "It should be noted that problems were encountered.", "The committee wrote the report in three weeks.", "There are many issues that were identified."],
      answer: 2, explain: "Active voice ('The committee wrote...') is more direct than passive constructions." },
  ],
  "computer-science": [
    { q: "What is the output of: int x = 5; System.out.println(x++);",
      opts: ["4", "5", "6", "Error"],
      answer: 1, explain: "Post-increment (x++) returns the current value THEN increments. println prints 5, then x becomes 6." },
    { q: "Which sorting algorithm has O(n log n) worst-case complexity?",
      opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Merge Sort"],
      answer: 3, explain: "Merge Sort always divides and merges in O(n log n). The others are O(n²) worst case." },
    { q: "The difference between == and .equals() for Strings in Java:",
      opts: ["They are identical", "== compares reference identity; .equals() compares string content", ".equals() compares reference; == compares content", "== only works for primitives"],
      answer: 1, explain: "== checks if two references point to the same object. .equals() checks if the string contents match." },
    { q: "What does mystery(4) return?\nint mystery(int n) { if (n==0) return 1; return n * mystery(n-1); }",
      opts: ["4", "8", "16", "24"],
      answer: 3, explain: "This is factorial. mystery(4) = 4×3×2×1×1 = 24." },
    { q: "An ArrayList in Java is best described as:",
      opts: ["A fixed-size array", "A resizable array-based list implementing the List interface", "A linked list implementation", "A hash table"],
      answer: 1, explain: "ArrayList is a resizable-array implementation of List. It provides O(1) access and O(n) insertion/removal." },
  ],
  "economics-macro": [
    { q: "When the Fed increases the federal funds rate, which typically occurs?",
      opts: ["AD shifts right", "AD shifts left", "SRAS shifts right", "LRAS shifts right"],
      answer: 1, explain: "Higher rates reduce borrowing and investment, decreasing aggregate demand and shifting AD left." },
    { q: "In the long run, an increase in the money supply primarily causes:",
      opts: ["Higher real GDP", "Lower unemployment", "Higher price level (inflation)", "Higher real interest rates"],
      answer: 2, explain: "Per the Quantity Theory (MV=PQ), in the long run output is fixed at potential GDP, so more money only raises prices." },
    { q: "A country runs a trade deficit when:",
      opts: ["Exports > Imports", "Imports > Exports", "Government spending > Tax revenue", "Investment > Savings"],
      answer: 1, explain: "A trade deficit means imports exceed exports — the country buys more from abroad than it sells." },
    { q: "Structural unemployment refers to:",
      opts: ["Unemployment during recessions", "Workers between jobs", "Mismatch between worker skills and available jobs", "Seasonal fluctuations"],
      answer: 2, explain: "Structural unemployment occurs when workers' skills no longer match available jobs due to technological or industry shifts." },
    { q: "Which would cause cost-push inflation?",
      opts: ["An increase in consumer spending", "A decrease in income taxes", "A sharp increase in oil prices", "Expansionary monetary policy"],
      answer: 2, explain: "Cost-push inflation: rising production costs (SRAS shifts left) push prices up while reducing output." },
  ],
};

// ── State ──
let state = {
  subjects: [],
  tasks: [],
  stats: { questionsAnswered: 0, tasksCompleted: 0, streak: 0, lastVisit: null }
};

function saveState() {
  localStorage.setItem('apStudyMap', JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem('apStudyMap');
  if (saved) {
    try { state = { ...state, ...JSON.parse(saved) }; } catch(e) {}
  }
  updateStreak();
}

function updateStreak() {
  const today = new Date().toDateString();
  if (state.stats.lastVisit !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (state.stats.lastVisit === yesterday.toDateString()) {
      state.stats.streak++;
    } else if (state.stats.lastVisit !== today) {
      state.stats.streak = 1;
    }
    state.stats.lastVisit = today;
    saveState();
  }
}

// ── Sidebar ──
function initSidebar(activePage) {
  const pages = [
    { id: 'dashboard', icon: 'house',          label: 'Dashboard',     href: 'index.html' },
    { id: 'roadmap',   icon: 'map',             label: 'Study Roadmap', href: 'roadmap.html' },
    { id: 'schedule',  icon: 'calendar',        label: 'Schedule',      href: 'schedule.html' },
    { id: 'practice',  icon: 'pencil',          label: 'Practice',      href: 'practice.html' },
    { id: 'exams',     icon: 'clipboard-list',  label: 'Exam Dates',    href: 'exams.html' },
  ];

  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = `
    <div class="logo">
      <span class="logo-icon"><i data-lucide="book-open"></i></span>
      <span class="logo-text">AP Study Map</span>
    </div>
    <ul class="nav-links">
      ${pages.map(p => `
        <li class="nav-item ${p.id === activePage ? 'active' : ''}">
          <a href="${p.href}">
            <span class="nav-icon"><i data-lucide="${p.icon}"></i></span>
            ${p.label}
          </a>
        </li>
      `).join('')}
    </ul>
    <div class="sidebar-bottom">
      <label>My AP Courses</label>
      <div id="subject-tags"></div>
      <button id="add-subject-btn" class="btn-small">+ Add Course</button>
    </div>
  `;

  document.getElementById('add-subject-btn').addEventListener('click', openSubjectModal);
  renderSubjectTags();
  if (typeof lucide !== 'undefined') lucide.createIcons({ el: sidebar });
}

// ── Subject Modal ──
function openSubjectModal() {
  document.getElementById('subject-modal').classList.remove('hidden');
  document.getElementById('modal-overlay').classList.remove('hidden');
  document.getElementById('subject-search-input').value = '';
  renderSubjectList('');
}

function closeSubjectModal() {
  document.getElementById('subject-modal').classList.add('hidden');
  document.getElementById('modal-overlay').classList.add('hidden');
}

function renderSubjectList(filter) {
  const list = document.getElementById('subject-list');
  const filtered = ALL_AP_SUBJECTS.filter(s => s.toLowerCase().includes(filter.toLowerCase()));
  list.innerHTML = filtered.map(s => `
    <div class="subject-option ${state.subjects.includes(s) ? 'selected' : ''}" data-subject="${s}">
      ${s} ${state.subjects.includes(s) ? '<span class="check">✓</span>' : ''}
    </div>
  `).join('');
  list.querySelectorAll('.subject-option').forEach(el => {
    el.addEventListener('click', () => toggleSubject(el.dataset.subject));
  });
}

function toggleSubject(subject) {
  if (state.subjects.includes(subject)) {
    state.subjects = state.subjects.filter(s => s !== subject);
  } else {
    state.subjects.push(subject);
  }
  saveState();
  renderSubjectTags();
  renderSubjectList(document.getElementById('subject-search-input').value);
  if (typeof onSubjectsChanged === 'function') onSubjectsChanged();
}

function renderSubjectTags() {
  const container = document.getElementById('subject-tags');
  if (!container) return;
  if (state.subjects.length === 0) {
    container.innerHTML = '<span style="font-size:11px;color:var(--text3)">No courses added yet</span>';
    return;
  }
  container.innerHTML = state.subjects.map(s => `
    <div class="subject-tag">
      ${s.replace('AP ', '')}
      <span class="remove-tag" data-subject="${s}">✕</span>
    </div>
  `).join('');
  container.querySelectorAll('.remove-tag').forEach(el => {
    el.addEventListener('click', () => toggleSubject(el.dataset.subject));
  });
}

// ── Utilities ──
function formatDateLabel(date) {
  const today = new Date(); today.setHours(0,0,0,0);
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  if (date.getTime() === today.getTime()) return 'Today';
  if (date.getTime() === tomorrow.getTime()) return 'Tomorrow';
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

function isMyExam(examName) {
  return state.subjects.some(s =>
    examName.toLowerCase().includes(s.replace('AP ', '').toLowerCase()) ||
    s.toLowerCase().includes(examName.replace('AP ', '').toLowerCase())
  );
}

// ── Init modal listeners (called once per page) ──
function initModal() {
  document.getElementById('close-modal').addEventListener('click', closeSubjectModal);
  document.getElementById('modal-overlay').addEventListener('click', closeSubjectModal);
  document.getElementById('subject-search-input').addEventListener('input', e => renderSubjectList(e.target.value));
}
