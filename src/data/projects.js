/**
 * Every project here is real. `metrics` are the numbers that were actually
 * measured, not estimates. `links` holds public URLs only: leave it empty when
 * the repository is private and the case study says so instead of linking to a 404.
 */

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'ml', label: 'Machine learning' },
  { id: 'cv', label: 'Computer vision' },
  { id: 'nlp', label: 'NLP' },
  { id: 'backend', label: 'Backend' },
  { id: 'research', label: 'Research' },
]

export const projects = [
  {
    id: 'pedestrian-intent',
    idx: '01',
    title: 'Will they cross?',
    subtitle: 'Pedestrian crossing prediction for driver-assistance systems',
    org: 'MDPI Vehicles 2026, 8(12), 324',
    award: 'Published paper',
    role: 'First author, with N. Tabassum, M. A. S. Kamal and K. Yamada',
    year: '2026',
    tags: ['cv', 'research', 'ml'],
    accent: 'signal',
    featured: true,
    stack: ['Python', 'PyTorch', 'BiLSTM', 'GRU', 'RNN', 'Transformer', 'PIE', 'JAAD', 'IDD-PeD'],
    summary:
      'A model that predicts whether a pedestrian will cross should not be shown the crossing first. I checked three public datasets frame by frame, and under the usual window placement most crossing examples do exactly that.',
    detail: [
      'When observation windows are taken from the end of a track, 67.9 percent of the crossing windows in PIE already contain a crossing frame. For JAAD it is 93.0 percent and for IDD-PeD 81.3 percent.',
      'I rebuilt the PIE windows around the crossing event, which leaves 4,906 windows and no crossing frames in any of them. Removing the frames is not the whole fix: crossing and non-crossing windows still sit at different points in a track, so I added timing controls and measured again.',
      'The evaluation compares BiLSTM, GRU, vanilla RNN and Transformer models over five seeds, with and without vehicle speed. No architecture is consistently better across the settings, and the measured benefit of vehicle speed depends on how the windows are built. The code, derived data and result files are public.',
    ],
    metrics: [
      { key: 'PIE windows affected', val: '67.9%' },
      { key: 'Clean windows', val: '4,906' },
      { key: 'Datasets audited', val: '3' },
      { key: 'Models compared', val: '4' },
    ],
    links: [
      { label: 'Read the paper', url: 'https://doi.org/10.3390/vehicles8120324' },
      { label: 'Code and data', url: 'https://github.com/arifshekhk8/pedestrian-crossing-temporal-validity' },
      { label: 'Research archive', url: 'https://github.com/arifshekhk8/pedestrian-crossing-intention-pie' },
    ],
  },

  {
    id: 'sasthosetu',
    idx: '02',
    title: 'SasthoSetu',
    subtitle: 'AI-assisted health platform for Bangladesh',
    org: 'International AI Builders Congress 2026',
    award: 'Top 10',
    role: 'AI and backend, Team Straw Hat',
    year: '2026',
    tags: ['ml', 'nlp', 'cv', 'backend'],
    accent: 'signal',
    featured: true,
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'scikit-learn', 'JavaScript', 'Docker', 'SQLAlchemy', 'FHIR R4', 'PWA'],
    summary:
      'A family describes the symptoms in Bangla, Banglish or English. SasthoSetu tells them how urgent it is and helps them find the right care nearby.',
    detail: [
      'Fixed safety rules read the message first. They can raise the urgency, and no model is allowed to lower it. A classifier then sets the level, and follow-up questions narrow down the likely causes. The same platform covers doctor booking, consultations, signed prescriptions, drug-interaction checks and hospital capacity.',
      'I worked mainly on the AI layer and the backend around it: the triage pipeline and red-flag rules, the drug-safety checks, verifiable prescriptions, and image screens for skin, eye, mouth and chest photographs.',
      'On 137 hand-written cases, the right cause comes first 95 percent of the time after the questions, up from 78 percent on the first note alone. Those cases are simulated and no doctor has reviewed them yet. This is a working demo: payments move no money and bed counts are sample data.',
    ],
    metrics: [
      { key: 'Right cause, simulated', val: '95%' },
      { key: 'Test cases', val: '137' },
      { key: 'Red-flag rules', val: '11' },
      { key: 'Drug pairs checked', val: '81' },
    ],
    links: [
      { label: 'Live demo', url: 'https://sasthosetu.onrender.com' },
      { label: 'Repository', url: 'https://github.com/meherabmehu/SasthoSetu' },
    ],
  },

  {
    id: 'churn-survival',
    idx: '03',
    title: 'Churn, and when',
    subtitle: 'Customer churn and survival prediction',
    org: 'bKash NSUCEC Cybernauts Datathon 2026',
    award: '1st Runner-Up',
    role: 'Team lead',
    year: '2026',
    tags: ['ml'],
    accent: 'amber',
    featured: true,
    stack: ['Python', 'Polars', 'LightGBM', 'XGBoost', 'CatBoost', 'Optuna', 'SHAP', 'scikit-survival'],
    summary:
      'Most churn models answer whether a customer leaves. The organisers wanted to know when, so the second half of this became a survival problem.',
    detail: [
      'Two hundred million transactions do not fit in memory, so the whole pipeline runs out-of-core on Polars lazy scans. From that I engineered 152 behavioural features covering recency, cadence, balance drift and counterparty spread.',
      'The classification model is a 5-fold LightGBM, XGBoost and CatBoost ensemble tuned with Optuna, landing at 0.985 ROC-AUC on cross-validation with SHAP used to keep the feature set honest.',
      'For the finale I extended it to time-to-event: an isotonic-calibrated survival model with a monotone constraint, reaching a 0.765 concordance index and an Integrated Brier Score of 0.0132. The top decile carried 3.3 times the base churn rate, which is the number the business people actually cared about.',
    ],
    metrics: [
      { key: 'ROC-AUC', val: '0.985' },
      { key: 'C-index', val: '0.765' },
      { key: 'IBS', val: '0.0132' },
      { key: 'Top-decile lift', val: '3.3x' },
    ],
    links: [],
  },

  {
    id: 'roadvision',
    idx: '04',
    title: 'RoadVision',
    subtitle: 'Vehicle detection on Bangladeshi highway CCTV',
    org: 'DUET CSE Carnival 2026 AI Hackathon',
    award: '1st Runner-Up',
    role: 'Team lead, Team Straw Hat',
    year: '2026',
    tags: ['cv', 'ml'],
    accent: 'signal',
    featured: true,
    stack: ['Python', 'YOLO11l', 'YOLO11x', 'YOLOv12-X', 'RF-DETR', 'Weighted Box Fusion', 'TTA', 'Ultralytics'],
    summary:
      'Thirteen vehicle classes native to Bangladeshi roads, filmed from highway CCTV. CNGs, easy-bikes and rickshaw vans do not appear in any pretrained checkpoint, and half of them are twenty pixels tall.',
    detail: [
      'The dataset is badly imbalanced and the objects are small, so I fine-tuned two detectors at 1280px rather than one at 640: YOLO11l and YOLO11x, both with mosaic, mixup and copy-paste augmentation to force the rare classes to show up more often.',
      'Predictions from both models were merged with Weighted Box Fusion on top of multi-scale test-time augmentation. Fusion is what moved the needle. Either model alone sat noticeably lower.',
      'Final private-leaderboard mAP@0.5 was 0.656 against 0.867 on validation, second nationally.',
    ],
    metrics: [
      { key: 'mAP@0.5 private', val: '0.656' },
      { key: 'mAP@0.5 val', val: '0.867' },
      { key: 'Classes', val: '13' },
      { key: 'National rank', val: '#2' },
    ],
    links: [],
  },

  {
    id: 'dusttwin',
    idx: '05',
    title: 'DustTwin AI',
    subtitle: 'Construction-dust forecasting and site containment',
    org: 'Techfest 2026, IIT Bombay: InnovateX',
    award: 'International finalist',
    role: 'Team CTRL_V',
    year: '2026',
    tags: ['ml', 'backend'],
    accent: 'amber',
    featured: true,
    stack: ['Python', 'Time-series forecasting', 'Prediction API', 'JavaScript', 'Simulation'],
    summary:
      'Construction dust is usually dealt with after it has left the site. DustTwin forecasts it 30 seconds ahead and shows which misting zones to switch on first.',
    detail: [
      'The project finished in the top five of the InnovateX segment at the Bangladesh Zonal, held at DUET on 3 October 2026, and the team was invited to the international final at IIT Bombay.',
      'The model reads two minutes of past PM10 readings. On 15,065 held-out laboratory windows its mean error is 88.4 µg/m³. That beats assuming nothing changes, at 95.7, but a simple trailing average still does better, at 81.6.',
      'Around it sit a local prediction service, a replay of recorded data and a simulation that compares four misting strategies over five cases. It is a software prototype: nothing has been measured on a real construction site yet.',
    ],
    metrics: [
      { key: 'Bangladesh Zonal', val: 'Top 5' },
      { key: 'Forecast ahead', val: '30 s' },
      { key: 'Test windows', val: '15,065' },
      { key: 'Strategies compared', val: '4' },
    ],
    links: [{ label: 'Repository', url: 'https://github.com/arifshekhk8/DustTwin-AI' }],
  },

  {
    id: 'leak-priority',
    idx: '06',
    title: 'Where is the leak?',
    subtitle: 'Water-loss and leak prioritisation console',
    org: 'NeuraHack 2026 Final, North South University',
    award: '4th place',
    role: 'Team Token Effort',
    year: '2026',
    tags: ['ml', 'backend'],
    accent: 'amber',
    featured: true,
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'scikit-learn', 'Streamlit', 'Docker', 'Prometheus', 'Grafana'],
    summary:
      'A city water utility has a few night crews and a lot of noisy signals. This console ranks where they should look first, and says how sure it is.',
    detail: [
      'Four independent checks read meter flow, pressure events, repair jobs, and citizen reports written in Bangla, English and Banglish. A fusion policy turns them into one ranked list with evidence, a confidence level and a flag for human review.',
      'It suggests and never dispatches. When a sensor goes quiet or a check fails, the console says so and lowers its confidence. If the database stops, it keeps showing the last saved list and recovers by itself.',
      'On a synthetic validation set it reached 1.00 precision and 0.97 recall on leaks, and it never called a billing mistake a leak. All of the data is synthetic, so those numbers describe the logic, not a real city.',
    ],
    metrics: [
      { key: 'Final rank', val: '#4' },
      { key: 'Automated tests', val: '134' },
      { key: 'Recall, synthetic', val: '0.97' },
      { key: 'p95, 25 users', val: '57 ms' },
    ],
    links: [{ label: 'Repository', url: 'https://github.com/arifshekhk8/neurahack-final' }],
  },

  {
    id: 'fall-detection',
    idx: '07',
    title: 'Before the fall',
    subtitle: 'Pre-impact fall detection for a low-cost microcontroller',
    org: 'Independent research',
    role: 'Research and implementation',
    year: '2026',
    tags: ['ml', 'research'],
    accent: 'signal',
    featured: true,
    stack: ['Python', 'PyTorch', 'TensorFlow Lite', 'INT8 quantisation', 'C++', 'ESP32'],
    summary:
      'Can a very small network notice a fall before the person lands, and does it still work on a dataset it has never seen? The answers are yes, and not reliably.',
    detail: [
      'A separable CNN with about 25 thousand parameters gives 663 ms of mean warning and catches 91.8 percent of 2,346 fall trials before impact. At that setting it also raises 293 false alarms an hour, far too many for a wearable.',
      'Within one dataset, macro-F1 sits between 0.95 and 0.98. Hold a whole dataset out and it drops to 0.84 on KFall and 0.34 on FallAllD. That gap is the main finding.',
      'The INT8 model is 22.5 KB and loses 0.22 points of accuracy in desktop verification. The ESP32 firmware is prepared, but latency, memory and battery have not been measured on hardware yet.',
    ],
    metrics: [
      { key: 'INT8 model', val: '22.5 KB' },
      { key: 'Mean lead time', val: '663 ms' },
      { key: 'Caught in time', val: '91.8%' },
      { key: 'False alarms', val: '293/h' },
    ],
    links: [{ label: 'Repository', url: 'https://github.com/arifshekhk8/preimpact-fall-detection-tinyml' }],
  },

  {
    id: 'cowork',
    idx: '08',
    title: 'CoWork API',
    subtitle: 'Multi-tenant coworking-space booking service',
    org: 'IUT ICT Fest 2026 Hackathon, Team Straw Hat',
    role: 'Backend engineer',
    year: '2026',
    tags: ['backend'],
    accent: 'signal',
    featured: true,
    stack: ['Python 3.11', 'FastAPI', 'SQLAlchemy', 'JWT', 'Pydantic', 'Docker', 'pytest'],
    summary:
      'A booking API judged against a fixed contract, which means the spec is the referee and you do not get to argue with it.',
    detail: [
      'JWT auth with access and refresh rotation, role separation between admin and member, dynamic pricing, and a tiered refund policy that depends on how close to the slot you cancel.',
      'Tenant isolation was the part worth getting right. Two organisations sharing one database must never see each other, and concurrent bookings on the same room must not both succeed.',
      'Forty-five behavioural tests pass identically on a local run and inside Docker.',
    ],
    metrics: [
      { key: 'Tests passing', val: '45' },
      { key: 'Auth', val: 'JWT + refresh' },
      { key: 'Deploy', val: 'Docker' },
      { key: 'Contract', val: 'strict' },
    ],
    links: [],
  },

  {
    id: 'dry-run',
    idx: '09',
    title: 'Dry Run',
    subtitle: 'Browser-based robotic-arm control suite',
    org: 'Techathon 2026, IUT Robotics Society',
    award: 'Finalist',
    role: 'Team Straw Hat',
    year: '2026',
    tags: ['backend'],
    accent: 'signal',
    featured: true,
    stack: ['TypeScript', 'React', 'Zod', 'Zustand', 'three.js', 'Groq LLM', 'Vitest'],
    summary:
      'Five input methods drive one robotic arm: dashboard, keyboard, joystick, voice, and an LLM planner. All five are funnelled through a single typed validate() gate before anything moves.',
    detail: [
      'Safety-critical control gets ugly fast when each input path does its own checking. One gate means one place to audit, and an LLM that hallucinates a joint angle gets rejected by the same code that rejects a bad joystick reading.',
      'State lives in Zustand, every command is parsed by Zod at the boundary, and the arm is rendered in three.js so you can watch a rejected command not happen.',
      'Sixty-two unit tests, and the architecture was documented well enough that the judges could follow the SOLID argument without reading the source.',
    ],
    metrics: [
      { key: 'Unit tests', val: '62' },
      { key: 'Input paths', val: '5' },
      { key: 'Validation gates', val: '1' },
      { key: 'Type safety', val: 'strict' },
    ],
    links: [
      { label: 'Live demo', url: 'https://techathon2026-straw-hat-final.vercel.app' },
      { label: 'Final build', url: 'https://github.com/arifshekhk8/Techathon2026-Straw_Hat-Final' },
      { label: 'Prototype', url: 'https://github.com/arifshekhk8/Techathon2026-Straw_Hat' },
    ],
  },

  {
    id: 'mandate',
    idx: '10',
    title: 'Mandate',
    subtitle: 'Owner-approved agent wallet for business bills',
    org: '2026 Shenzhen International FinTech Competition',
    role: 'Team ChainSentinel',
    year: '2026',
    tags: ['backend'],
    accent: 'signal',
    featured: true,
    stack: ['Node.js', 'JavaScript', 'Solidity', 'SQLite', 'Ethereum Sepolia', 'Groq LLM'],
    summary:
      'An AI agent can read an invoice and propose a payment. It should not be able to decide one. Here the owner approves exact amounts, and a smart contract enforces them.',
    detail: [
      'The model interprets the request and proposes a plan. The owner confirms the bill details. A restricted agent then submits the payment, and the vault checks authority, amount, recipient, budget, reserve, expiry and replay on its own.',
      'In a 40-case local evaluation it extracted 156 of 156 invoice fields and completed 19 of 20 ordinary tasks, with no wrong transfer observed. The same cases were used to repair earlier failures, so this is not a held-out score.',
      'It is a prototype. Every bill is synthetic, the tokens have no cash value, and it runs only on a local chain and the Sepolia test network.',
    ],
    metrics: [
      { key: 'Fields extracted', val: '156/156' },
      { key: 'Ordinary tasks', val: '19/20' },
      { key: 'Wrong transfers', val: '0' },
      { key: 'Network', val: 'testnet' },
    ],
    links: [{ label: 'Repository', url: 'https://github.com/arifshekhk8/chainsentinel-mandate' }],
  },

  {
    id: 'olikbochon',
    idx: '11',
    title: 'অলীকবচন',
    subtitle: 'Bengali LLM hallucination detection',
    org: 'IUT ICT Fest 2026 Datathon, Team sudo_rm_-rf',
    award: 'Private LB rank 14',
    role: 'Team member',
    year: '2026',
    tags: ['nlp', 'ml'],
    accent: 'amber',
    featured: false,
    stack: ['Python', 'llama.cpp', 'Gemma', 'BM25', 'Kaggle'],
    summary:
      'Binary faithfulness classification on Bengali prompt and response pairs, with a hard constraint: no hosted LLM APIs, everything runs offline inside a Kaggle notebook.',
    detail: [
      'Cheap, precise checks go first: Bengali grammar rules, a solver for templated maths problems, answer banks and an idiom dictionary. Only the rows they cannot settle reach a local Gemma model, which judges them with evidence retrieved from Bengali Wikipedia.',
      'Self-evaluation on 299 labelled samples gave a macro-F1 of 0.905. The notebook ran once online and once with the internet disabled, and both runs produced the same submission byte for byte. Private leaderboard rank 14.',
    ],
    metrics: [
      { key: 'Private LB', val: '#14' },
      { key: 'Macro-F1, self-eval', val: '0.905' },
      { key: 'Runtime', val: 'offline' },
      { key: 'Window', val: '20 days' },
    ],
    links: [{ label: 'Repository', url: 'https://github.com/arifshekhk8/sudo_rm_-rf-olikbochon-bengali-hallucination' }],
  },

  {
    id: 'aamal',
    idx: '12',
    title: 'Aamal Foods',
    subtitle: 'Full-stack e-commerce platform',
    org: 'Independent build',
    role: 'Solo developer',
    year: '2026',
    tags: ['backend'],
    accent: 'signal',
    featured: false,
    stack: ['Django', 'Python', 'Bootstrap', 'JavaScript', 'Stripe', 'SSLCommerz'],
    summary:
      'A working storefront across seven product categories, plus the admin side that most portfolio e-commerce projects quietly skip.',
    detail: [
      'Customer side: catalogue, cart, wishlist, order tracking and authenticated profiles.',
      'Admin side: a custom dashboard of more than fifty endpoints covering sales analytics, inventory with expiry tracking, delivery and invoicing, and staff management.',
      'Two payment gateways are wired in, Stripe for cards and SSLCommerz for local Bangladeshi methods, because one of them is useless here without the other.',
    ],
    metrics: [
      { key: 'Admin endpoints', val: '50+' },
      { key: 'Categories', val: '7' },
      { key: 'Gateways', val: '2' },
      { key: 'Stack', val: 'Django' },
    ],
    links: [{ label: 'Repository', url: 'https://github.com/arifshekhk8/Aamal-Food' }],
  },
]

/**
 * Coursework and smaller builds, listed rather than given full cards.
 * Leave `url` out when the repository is private.
 */
export const sideProjects = [
  {
    title: 'TerraProof AI',
    note: 'Clickable mockup for checking tenant farmers’ plots from satellite data before a loan. Aethermind 2026.',
    stack: 'JavaScript · HTML · CSS',
    url: 'https://arifshekhk8.github.io/aethermind-2026/',
  },
  {
    title: 'Night Watch',
    note: 'Real-time fraud rule engine that turns spoken-English rules into exact ones. Team build, Byte City AI Hackathon.',
    stack: 'Node.js · Groq LLM',
    url: 'https://github.com/golammoula287/byte-city-mission-001',
  },
  {
    title: 'Oasis Infobyte data-science tasks',
    note: 'Five tasks: classification, unemployment analysis, car prices, spam detection and sales prediction.',
    stack: 'Python · scikit-learn',
    url: 'https://github.com/arifshekhk8/OIBSIP',
  },
  {
    title: 'AI-based loan-approval expert system',
    note: 'Hybrid rule-based, Bayesian and Random Forest pipeline over 4,269 applicants.',
    stack: 'Python · scikit-learn',
  },
  {
    title: 'Library management system',
    note: 'Authentication, role-based access, loan tracking and an admin dashboard.',
    stack: 'C# · ASP.NET Core MVC',
    url: 'https://github.com/arifshekhk8/C-Sharp',
  },
  {
    title: 'OSPF dynamic-routing migration',
    note: 'Single-area OSPF across Dhaka, Chattogram and Sylhet, benchmarked against RIP.',
    stack: 'Cisco Packet Tracer',
  },
  {
    title: 'Daily minimum temperature forecasting',
    note: 'Time-series forecasting on real climate records.',
    stack: 'Python · pandas',
    url: 'https://github.com/arifshekhk8/Daily-Minimum-Temperature-Forecasting',
  },
]

export default projects
