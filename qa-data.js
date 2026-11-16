// qa-data.js — portfolio Q&A documents (the part you extend).
//
// Each entry: { id, searchText, answer }.
//   searchText : ONLY for matching — keep it SHORT and DISTINCT. A handful of natural
//                question phrasings + a few keywords UNIQUE to this entry. Don't dump
//                answer facts here, and avoid words shared with sibling entries (e.g.
//                don't put "study/courses/machine learning" in every education block) —
//                shared vocabulary makes blocks collide. If a question lands wrong, add
//                its exact wording here AND remove generic words it shares with the
//                entry it collided with.
//   answer     : the curated reply shown in the terminal. Can be EITHER a single string
//                or an array of strings (the bot picks one at random — more = more variety).
//
// Tip: end an answer with "\n→ cd <section>/<id>" to nudge the visitor to a page.

export const PORTFOLIO_DOCS = [
  // ───────────────────────────── IDENTITY / ABOUT ─────────────────────────────
  {
    id: "about",
    searchText: `
      Who is Konstantinos Vardakas? Who is Kostas? Introduce him. Tell me about him.
      Who are you? Give me a summary, an overview, an elevator pitch. His background, his bio.
    `,
    answer: [
      "Konstantinos Vardakas — Data Scientist & ML Engineer at MedLab (University of Ioannina).\nMSc in Chemistry (GPA 9.80/10), now doing an MSc in Computer Science: Data Science & Engineering.\nA chemist who learned to think in gradients — and gradients of gradients.",
      "Kostas is a Data Scientist & ML Engineer with a rare combo: a chemistry master's plus\na computer-science master's in progress. By day he builds medical-AI tooling at MedLab;\nby background he's a synthetic chemist and a decade-long competitive rower.",
      "Short version: chemist turned machine-learning engineer. He pairs lab-grade rigor with\nmodern data science, currently at MedLab (University of Ioannina) building MLOps tools.\nLong version: ask about his work, education, projects, or life — or 'cd' around the site.",
      "Meet Kostas: a Greek scientist-engineer who went from synthesizing molecules to training\nmodels. MSc in Chemistry, second MSc in Computer Science underway, and a day job in medical AI.\nFormer national-level rower, current guitarist-in-training."
    ]
  },

  // ───────────────────────────── EXPERIENCE ─────────────────────────────
  {
    id: "medlab",
    searchText: `
      What does he do now? What is his current job? Where does he work currently? His present role.
      What does he do for a living these days? What does he do at MedLab? What is AIPassport? His MLOps work.
    `,
    answer: [
      "Since 03/2025 he's an AI Developer at MedLab, building and testing AIPassport — an MLOps\nlibrary funded by FORTH. He runs end-to-end ML pipelines to validate the system:\ndata versioning (DVC), experiment tracking (MLflow), storage (MinIO), auth (Keycloak),\nplus a modular bias-detection component for fairness checks.\n→ cd experience/medlab",
      "His day job: AI Developer at MedLab (University of Ioannina), on AIPassport, an MLOps\nlibrary funded by FORTH. Think traceability and reproducibility across data, code, and models —\nDVC + MLflow + MinIO + Keycloak — with a bias-detection module bolted in for fairness.\n→ cd experience/medlab",
      "At MedLab he develops the backend of AIPassport (FORTH-funded MLOps). The goal is AI you\ncan trust and reproduce: versioned data, tracked experiments, registered models, and built-in\nbias detection. He stress-tests the whole thing with real end-to-end pipelines.\n→ cd experience/medlab",
      "He works at MedLab (Unit of Medical Technology & Intelligent Systems) as an AI Developer,\nshipping AIPassport — MLOps plumbing for medical AI. Day to day: building reproducible pipelines\nand a fairness/bias-detection module, all backed by DVC, MLflow, MinIO and Keycloak.\n→ cd experience/medlab"
    ]
  },
  {
    id: "career-history",
    searchText: `
      What did he do before? What did he do before MedLab? What was his previous job or previous role?
      His past work and work history. His career history, career path, and professional background over time.
      What jobs did he have before? How did his career evolve? What was he before he moved into AI?
    `,
    answer: [
      "His path: he started in chemistry — a 2023 research-chemist role doing in-cell NMR and cancer\ncytotoxicity work — then moved into machine learning. Since March 2025 he's been an AI Developer at\nMedLab building MLOps tooling. Chemistry first, AI now.\n→ cd experience",
      "Before his current AI work, he was a Research Chemist (2023, University of Ioannina) on funded NMR\nresearch. That lab-and-Python combination pulled him toward data science, and in 2025 he joined MedLab\nas an AI Developer. So: bench chemistry → medical AI.\n→ cd experience",
      "Career in short: trained as a chemist (BSc + MSc), did funded chemistry research in 2023, then\npivoted into machine learning — now an AI Developer at MedLab since 2025. The throughline is rigorous,\nmodel-driven problem-solving, whether the subject was molecules or data.\n→ cd experience"
    ]
  },
  {
    id: "research-chemist",
    searchText: `
      What did he do as a research chemist? His wet-lab job in 2023. His NMR laboratory research.
      The fatty acids and cancer cytotoxicity project. His research assistant role at the lab.
    `,
    answer: [
      "In 2023 he was a Research Chemist at the University of Ioannina on HFRI-funded in-cell NMR\nwork (with Dr. Themistoklis Venianakis, under Prof. Gerothanasis): fatty acids vs. serum albumin\nand the anti-apoptotic protein Bcl-2. His part — in-vitro cytotoxicity in cancer cell lines, plus a\nPython model that fits single/dual-sigmoid titration curves to pin down pKa values.\n→ cd experience/research-chemist",
      "His wet-lab chapter: 2023, HFRI-funded research probing how unsaturated fatty acids interact\nwith serum albumin and Bcl-2 via in-cell NMR. He measured the solvent isotope effect on lipid pKa\n(H₂O vs D₂O) and wrote a Python tool implementing Henderson-Hasselbalch — single- and two-proton\nvariants — to extract precise pKa values from titration data.\n→ cd experience/research-chemist",
      "Back in 2023 he did funded research-chemist work: in-cell NMR studies of fatty acids with serum\nalbumin and the Bcl-2 protein, hands-on in-vitro cytotoxicity assays in cancer cell lines, and a\ncustom Python curve-fitter for pKa determination. Bench science meeting data science.\n→ cd experience/research-chemist"
    ]
  },
  {
    id: "publications-theses",
    searchText: `
      Has he published anything? Any publications or papers? Conference talks and presentations.
      What did he present at the polymer conference? His invited talk. Academic awards.
    `,
    answer: [
      "Highlights: an invited talk at the 15th Hellenic Polymer Society International Conference (Dec 2025)\non benzoxazole-thioether Type I photoinitiators (xanthone/thioxanthone) for acrylic polymerization —\nNMR/FTIR/UV-vis/fluorescence plus DFT & TD-DFT. Add two theses, both scored a perfect 10/10.\n→ cd experience/publications",
      "He's given an invited conference talk (Hellenic Polymer Society, 2025) on photoinitiator design\nand mechanism, backed by spectroscopy and DFT/TD-DFT calculations. On top of that: two perfect-scored\ntheses — MSc on thioether-xanthone photoinitiators, BSc on sulfur-containing peptides & proteins.\n→ cd experience/publications",
      "On the academic side: an invited 2025 conference talk on novel photoinitiators (spectroscopy +\nDFT/TD-DFT), and two theses graded a flawless 10/10. Manuscripts from the work are in progress.\n→ cd experience/publications"
    ]
  },

  // ───────────────────────────── EDUCATION ─────────────────────────────
  {
    id: "education",
    searchText: `
      Where did he study? Where did he graduate? What is his education? What did he study?
      What degrees does he have? What is his academic background? His schooling. His studies overall.
      What is his educational background? Did he go to university? What did he get his degree in.
    `,
    answer: [
      "His education, in order: a BSc in Chemistry (Ioannina, 2022, top 12%), an MSc in Chemistry\n(GPA 9.80/10), and now an MSc in Computer Science — Data Science & Engineering (in progress).\nAll three at the University of Ioannina. Add a stack of online specializations on top.\n→ cd education",
      "He studied entirely at the University of Ioannina: Chemistry for his bachelor's and first master's,\nthen a computer-science master's (Data Science & Engineering) he's doing now — backed by certificates\nfrom DeepLearning.AI, Stanford, IBM, and self-study from MIT/Cornell.\n→ cd education",
      "Academic path: Chemistry BSc → Chemistry MSc (9.80/10) → Computer Science MSc, Data Science track\n(current). A chemist who retrained as a data scientist, mostly at Ioannina. Ask about any one\nspecifically — bachelor's, chemistry master's, CS master's, certifications, or self-study.\n→ cd education"
    ]
  },
  {
    id: "masters-cs",
    searchText: `
      What is his computer science master? His CS master and masters degree. His data science masters.
      What is he studying right now in computer science. His current postgraduate CS program.
      Tell me about his computer science postgraduate. The data science and engineering MSc.
    `,
    answer: [
      "Right now: an MSc in Computer Science & Engineering — Data Science & Engineering track at the\nUniversity of Ioannina (2024–present, GPA 9.50/10). Coursework spans AI (A*/Minimax in C),\nMachine Learning (regression, PCA/autoencoders on Fashion-MNIST), Complex Data Management\n(R-trees in C++), and Biomedical Data Analysis (CTG signal classification with Haar wavelets).\n→ cd education/masters-cs",
      "He's doing a Data Science & Engineering MSc (CS & Engineering) at Ioannina, GPA 9.50/10.\nNotable courses: Artificial Intelligence (Prof. Likas), Machine Learning (Profs. Likas & Blekas),\nComplex Data Management (Prof. Mamoulis), and Biomedical Data Analysis (Prof. Manis). He's also a\nTA for the 'Fundamentals of Circuits' lab and has sat through 15 ML/data-science seminars.\n→ cd education/masters-cs",
      "His current degree is a computer-science master's (Data Science & Engineering, 9.50/10). The\nhighlight reel: A* search and Minimax in C, PCA & autoencoders on Fashion-MNIST, R-trees in C++,\nand biomedical signal classification — plus a teaching-assistant gig on the side.\n→ cd education/masters-cs"
    ]
  },
  {
    id: "masters-chem",
    searchText: `
      What is his chemistry master? His chemistry master and masters degree. His MSc in chemistry.
      His chemistry postgraduate degree. His chemistry masters thesis. What grade in his chemistry master.
      His graduate degree in chemistry. The synthetic chemistry, biochemistry and bioactive compounds master.
    `,
    answer: [
      "His MSc in Chemistry (Synthetic Chemistry, Biochemistry & Bioactive Compounds) — Ioannina,\n2022–2024, GPA 9.80/10. The thesis (perfect 10/10, under Prof. Siskos) combined synthesis,\nphotophysical/photochemical characterization, and DFT (M06-2X/B3LYP) to decode novel photoinitiators,\nwith custom Python tooling to pull kinetic constants from messy spectra.\n→ cd education/masters-chem",
      "Chemistry master's: GPA 9.80/10 at the University of Ioannina (2022–2024). Thesis scored 10/10 —\na deep dive into thioether-xanthone photoinitiators where he found M06-2X beat B3LYP on these big\nmolecules, mapped triplet-state dynamics via Boltzmann distributions, and linked polymerization\nefficiency to bond-cleavage energy and monomer-mediated quenching.\n→ cd education/masters-chem",
      "His first master's was in Chemistry (9.80/10, Ioannina). The 10/10 thesis fused lab synthesis,\nspectroscopy, and quantum-chemistry calculations to explain how a family of photoinitiators works —\nthe project that pulled him toward computation in the first place.\n→ cd education/masters-chem"
    ]
  },
  {
    id: "bachelor",
    searchText: `
      What about his bachelor? What was his bachelor? What is his bachelor degree? His BSc in chemistry.
      His undergraduate degree. His first degree. Where did he do his bachelor or undergrad.
      What university for his bachelor. His bachelor thesis. His undergraduate rank. His BSc studies.
    `,
    answer: [
      "His foundation: a BSc in Chemistry from the University of Ioannina (2022), GPA 8.03/10, finishing\n16th of 135 — top 12% of the cohort. The thesis (10/10, under Prof. Tsikaris) reviewed sulfur-bridge\nchemistry in bioactive molecules: thioethers, disulfides, thioesters, and protection-group-free routes.\n→ cd education/bachelor",
      "Undergrad was Chemistry at Ioannina, class of 2022, top 12% (16th/135), with a perfect-scored\nthesis on synthetic strategies for sulfur-containing peptides & proteins. It's where the\n'understand the world at the molecular level' itch really took hold.\n→ cd education/bachelor",
      "His bachelor's: Chemistry, University of Ioannina, graduated 2022 in the top 12% of the class.\nThe 10/10 BSc thesis surveyed how sulfur bonds (thioethers, disulfides, thioesters) shape peptides\nand proteins — his first taste of bioactive-molecule research.\n→ cd education/bachelor"
    ]
  },
  {
    id: "certifications",
    searchText: `
      What certifications does he have? What certificates? What online specializations has he completed?
      His Coursera and DeepLearning.AI credentials. What MOOCs. Does he have the IBM data science certificate.
    `,
    answer: [
      "Plenty of self-driven training. DeepLearning.AI/Coursera: Mathematics for ML, the Machine Learning\nSpecialization (Stanford), Deep Learning, and AI for Medicine. Plus the IBM Data Science Professional\nCertificate and a Udemy course on Feature Selection. The chemist quietly became a data scientist.\n→ cd education/certifications",
      "He stacked specializations to bridge into ML: Math for ML & Data Science, the Machine Learning\nSpecialization (Stanford/DeepLearning.AI), Deep Learning, AI for Medicine, the IBM Data Science\nProfessional Certificate, and a focused Feature Selection course. Strong on the fundamentals.\n→ cd education/certifications",
      "His certificates lean ML-heavy: the Stanford/DeepLearning.AI Machine Learning & Deep Learning\nspecializations, Math for ML, AI for Medicine, the IBM Data Science Professional Certificate, and a\ndedicated feature-selection course. Self-taught, but rigorously.\n→ cd education/certifications"
    ]
  },
  {
    id: "additional-courses",
    searchText: `
      What has he self-taught? His independent open courseware. The MIT OpenCourseWare and Cornell lectures.
      Gilbert Strang linear algebra. StatQuest statistics. The fundamentals he picked up outside any program.
    `,
    answer: [
      "Beyond the certificates, he studies the fundamentals straight from the source: Gilbert Strang's\nLinear Algebra (MIT OpenCourseWare), plus ML theory and statistics via MIT, Cornell, and StatQuest.\nHe likes knowing why the math works, not just calling the library.\n→ cd education/additional-courses",
      "He keeps a steady habit of open courseware — MIT (incl. Strang's legendary Linear Algebra),\nCornell, and StatQuest for statistics — to keep the theory under his applied work sharp.\n→ cd education/additional-courses",
      "For self-study he goes to primary sources: MIT OpenCourseWare (Strang's Linear Algebra),\nCornell lectures, and StatQuest for the statistics intuition. Foundations first, always.\n→ cd education/additional-courses"
    ]
  },

  // ───────────────────────────── PROJECTS ─────────────────────────────
  {
    id: "projects",
    searchText: `
      What projects has he built? What has he made or coded? Show me his portfolio.
      What is on his GitHub? What kind of projects does he work on? List his projects.
    `,
    answer: [
      "His portfolio covers Machine Learning (a winning MSc Kaggle citation-prediction project, CTG signal classification, regression, PCA and autoencoders),\nAlgorithms & Optimization (UCS/A* maze search, Minimax, genetic algorithms in C),\nData Systems (R-trees, spatial indexes, query engines), and Scientific Computing (an open-source OCC contribution and photodegradation kinetics).\n→ cd projects",
      "His projects span the stack — Python ML, low-level C/C++ data structures and algorithms, and\nscience-flavored computing. Greatest hits: a from-scratch R-tree with range & k-NN queries,\ngenetic algorithms in C, and UV-vis photodegradation kinetics modelling. Most ship with reports.\n→ cd projects",
      "Four project areas: Machine Learning, Algorithms & Optimization, Data Systems,\nand Scientific Computing — Python where it fits, C/C++ where speed matters.\nMost live on GitHub with write-ups.\n→ cd projects"
    ]
  },
  {
    id: "machine-learning",
    searchText: `
      His machine learning projects. His ML portfolio. What predictive models has he built?
      House-price regression, dimensionality reduction, PCA, autoencoders, Fashion-MNIST.
    `,
    answer: [
      "His ML projects include citation prediction (1st place in his MSc NLP class challenge on Kaggle), fetal-health classification from CTG signals, a house-price regression pipeline, and PCA/autoencoders on Fashion-MNIST. Reports are linked from the project cards.\n→ cd projects/machine-learning"
    ]
  },
  {
    id: "citation-prediction",
    searchText: `
      Did he win a Kaggle challenge? Citation prediction in academic networks, MSc NLP class competition.
      Seek & Exploit. Scientific paper citations, SciBERT, Siamese networks, graph neural networks, ensemble.
    `,
    answer: "He won his MSc NLP class challenge on Kaggle with Citation Prediction in Academic Networks, under the team name Seek & Exploit (JH et al 1983). The pipeline combined abstract embeddings (TF-IDF, BM25, SciBERT), author features, and citation-graph features across 138,499 papers. He compared boosted trees, MLPs, Siamese networks, and GNNs, then combined ten models using a mixture-of-experts ensemble. The final ensemble achieved 0.0940 log-loss on a held-out validation subset; that is a validation result, not a leaderboard score. GitHub, report, and slides are linked from the card.\n→ cd projects/machine-learning"
  },
  {
    id: "fetal-health-classification",
    searchText: `
      His biomedical project. Fetal health classification, cardiotocography, CTG, fetal heart rate variability.
      PhysioNet Brno, signal reconstruction, Haar wavelets, entropy, abnormal cases.
    `,
    answer: "His MSc biomedical-data project classified fetal health from CTG recordings in the PhysioNet Brno dataset. He compared signal-reconstruction approaches, extracted heart-rate variability, Haar wavelet, and entropy features, and evaluated classifiers with cross-validation. Performance was limited, especially for detecting abnormal cases, so he also investigated class separability and the limits of the feature set. The report is linked from the project card.\n→ cd projects/machine-learning"
  },
  {
    id: "data-systems",
    searchText: `
      His data systems and data management projects. Database and data structure projects. Spatial indexes, R-tree, quad-tree.
      Geospatial data project. Query engine project. Relational algebra operators.
    `,
    answer: [
      "Data Systems projects: an R-tree vs Quad-tree performance study on U.S. geospatial data,\na from-scratch R-tree (Z-order bulk loading + range & k-NN queries), relational-algebra operators\nover sorted/unsorted TSVs, and a containment/relevance query engine (signature files, bitslice,\ninverted files, IDF scoring).\n→ cd projects/data-systems",
      "He's gone deep on spatial and relational data structures: R-trees and Quad-trees (incl. a\nhand-built R-tree with range and k-NN queries), relational-algebra operators over TSV files, and a\ncontainment/relevance query engine using signature and inverted files.\n→ cd projects/data-systems"
    ]
  },
  {
    id: "algorithms-optimization",
    searchText: `
      His algorithms and optimization projects. AI coursework, search algorithms, pathfinding.
      UCS, A star maze, Minimax, adversarial games. Genetic algorithms in C, metaheuristics.
      Travelling salesman, vehicle routing, N-Queens, image reconstruction.
    `,
    answer: "Algorithms & Optimization brings together UCS vs A* maze pathfinding, a Minimax-driven grid game, and genetic algorithms in C for the Travelling Salesman Problem, vehicle routing, N-Queens, and image reconstruction. The search and game projects originated in his MSc Artificial Intelligence course.\n→ cd projects/algorithms-optimization"
  },
  {
    id: "scientific-computing",
    searchText: `
      His scientific computing and computational chemistry projects. Scientific software contributions and kinetics modelling.
      Determining rate constants from UV-vis. Spectroscopy data analysis project.
    `,
    answer: [
      "Scientific Computing includes an open-source contribution to OCC (Open Computational Chemistry), focused on reducing C++ build times, and photodegradation-kinetics modelling from UV-vis spectra using isosbestic points to estimate the rate constant k.\n→ cd projects/scientific-computing"
    ]
  },
  {
    id: "occ-contribution",
    searchText: `
      Has he contributed to open source? OCC, Open Computational Chemistry, pull request 45.
      C++ build-time optimization, refactoring, CMake unity builds, header cleanup, ccache, LLD.
    `,
    answer: "He contributed build-time optimizations to OCC, the open-source C++ quantum chemistry and crystallography project. The collaborative work covered unused-header cleanup, forward declarations, CMake unity builds, and optional ccache/LLD integration. Project benchmarks on an Intel i7-3740QM with 16 GB RAM reduced average clean-build time from about 22 to 6.5 minutes (roughly 70% less time). His project card links directly to PR #45 and the upstream repository.\n→ cd projects/scientific-computing"
  },


  // ───────────────────────────── LIFE / PERSONAL ─────────────────────────────
  {
    id: "rowing",
    searchText: `
      Did he do any sports? Was he an athlete? Tell me about his rowing. Was he a rower?
      What medals or championships has he won? Did he go to the world championships? Rowing career.
    `,
    answer: [
      "Yes — a decade of competitive rowing, and it's a family thing (his dad, Thomas Vardakas, rowed too).\nHe started at 12 and racked up 17 Greek golds, 6 silvers, and a bronze, plus Balkan titles and a\n4th place at the 2015 World Rowing Championships in Rio.\n→ cd life/rowing",
      "Rowing is in the blood. Following his father Thomas, he competed for ~10 years: 17 gold / 6 silver /\n1 bronze at Greek championships (2011–2022), Balkan medals across the region, and a 4th-place finish\nat the 2015 Worlds in Rio. It's where the discipline behind his data work comes from.\n→ cd life/rowing",
      "He's a former competitive rower — 17 Greek national golds and a 4th at the 2015 World Championships\nin Rio, among many podiums. A decade on the water taught him precision, teamwork, and pushing past\nperceived limits; he says it still shapes how he attacks hard problems.\n→ cd life/rowing",
      "Sports? Rowing, seriously — about ten years of it, following his dad Thomas onto the water. The\ntally: 17 Greek golds, Balkan medals, and 4th at the 2015 World Championships in Rio de Janeiro.\n→ cd life/rowing"
    ]
  },
  {
    id: "science-passion",
    searchText: `
      Why did he choose chemistry? Why did he get into data science? What drew him to science?
      What sparked his interest in research? What motivates him about science. Why does he love data.
    `,
    answer: [
      "What pulls him is systematic problem-solving. Chemistry was his way into how the world works at the\nmolecular level; data science scratched the same itch from the other direction — finding signal in\nmessy data. The rowing-bred analytical mindset tied both together.\n→ cd life/science",
      "He's drawn to the elegant complexity of natural systems and the power of data. Chemistry and\nmachine learning are, to him, two lenses on the same habit: break an intricate problem down, model it\ncarefully, and let evidence decide. That's why a chemist ended up training neural nets.\n→ cd life/science",
      "The throughline is curiosity about how things work — molecules first, then data. Chemistry gave him\nthe rigor; machine learning gave him scale. Both reward the same patient, evidence-first thinking.\n→ cd life/science"
    ]
  },
  {
    id: "active",
    searchText: `
      How does he stay active or fit? Does he work out or go to the gym? Does he cycle or lift weights?
      What does he do for exercise now? His current fitness, cycling, mountain biking, weightlifting.
    `,
    answer: [
      "These days he stays active with cycling and weightlifting — the antidote to long hours at the\nkeyboard. A mountain bike ride or a focused lifting session keeps the rowing-era discipline alive.\n→ cd life/active",
      "Post-rowing, the competitive spirit went into mountain cycling and the gym. He finds it therapeutic —\nrhythm on the bike, intensity under the bar — and a good reset between coding sessions.\n→ cd life/active",
      "Fitness now is cycling and weightlifting. After a decade of rowing, he still needs the outlet —\nthese days it's hills on the bike and progressive overload in the gym.\n→ cd life/active"
    ]
  },
  {
    id: "music",
    searchText: `
      Does he play any instruments? Is he musical? Does he play the guitar? His music hobby.
      Did he learn an instrument? Any creative hobbies. The guitar.
    `,
    answer: [
      "Newest hobby: guitar, picked up in 2024. He likes the parallel with data — musical patterns and\ndata patterns both reward patience, practice, and an ear for harmony in complexity.\n→ cd life/music",
      "Since 2024 he's been learning guitar. It started as casual curiosity and turned into a genuine\ncreative outlet — and, he'd argue, good training for the same fundamentals any skill needs:\nconsistent practice and attention to detail.\n→ cd life/music",
      "Yes — he took up the guitar in 2024. It's his current creative project, and he swears the\npattern-learning carries straight over from (and into) his data work.\n→ cd life/music"
    ]
  },

  {
    id: "homelab",
    searchText: `
      Does he have a homelab? What does he self-host? Tell me about his home server.
      Alpine Linux laptop, Nginx, SSH, Tailscale, Overleaf, RustDesk, DuckDNS, old devices, household apps.
    `,
    answer: "He gives old hardware a second life: an Alpine Linux laptop is the starting point for his homelab, with Nginx, a homepage, and services including Overleaf and RustDesk. He also connects other old devices to the setup, learning Linux administration and networking along the way. SSH stays on the internal network, with Tailscale for private remote access. Beyond the homepage, household apps are still planned; later, he intends to use free dynamic DNS such as DuckDNS for anything he chooses to share publicly.\n→ cd life/homelab"
  },

  // ── generic / personality catch-alls (these make the bot feel human) ──
  {
    id: "hobbies-interests",
    searchText: `
      What does he like to do? What does he do for fun? What are his hobbies and interests?
      What does he enjoy in his free time? What does he do outside of work? His pastimes.
    `,
    answer: [
      "Outside work he's got range: a decade of competitive rowing behind him, plus cycling, weightlifting,\nand — since 2024 — guitar. And he genuinely enjoys 'fun' optimization and data puzzles for their own sake.\nHe thinks diverse pursuits make better problem-solvers.\n→ cd life",
      "For fun: mountain biking, lifting, learning guitar, and (only half-jokingly) wrestling with\noptimization problems. The throughline is discipline and pattern — whether it's a chord, a race, or a model.\n→ cd life",
      "He likes things that reward practice and pattern-recognition — guitar, cycling, the gym, and the\nrowing world he came from. Each one, he says, teaches lessons that cross-pollinate into the others.\n→ cd life",
      "Off the clock: cycling, the gym, guitar since 2024, and the lingering competitive itch from years\nof rowing. He's the type who finds optimization puzzles genuinely relaxing.\n→ cd life"
    ]
  },
  {
    id: "philosophy",
    searchText: `
      What is his philosophy or mindset? What are his values? What is his approach to work?
      What drives him? What does he believe? His outlook and principles. His work ethic.
    `,
    answer: [
      "His throughline is discipline and pattern. Rowing taught precision, teamwork, and pushing past limits;\nscience taught rigor; music taught patience. He believes diverse experiences cross-pollinate — and that\nthe point of all of it is practical, real-world impact.\n→ cd life",
      "Mindset: master the fundamentals, stay rigorous, and let evidence lead. He's convinced that the same\nbasics — consistent practice, attention to detail, embracing the learning curve — carry across rowing,\nchemistry, ML, and guitar alike.\n→ cd life",
      "He values rigor, patience, and breadth. The belief that ties it together: varied pursuits make you a\nbetter problem-solver, and the real test of any work is whether it does something useful in the world.\n→ cd life"
    ]
  },
  {
    id: "skills-stack",
    searchText: `
      What are his skills? What is his tech stack? What tools or technologies does he use?
      What programming languages does he use? What frameworks and libraries. His toolkit.
    `,
    answer: [
      "Technically: Python (his main tool), plus C, C++, SQL, and JavaScript. ML/data with scikit-learn,\nTensorFlow/PyTorch basics, pandas, and MLOps tooling (DVC, MLflow, MinIO, Keycloak). On the science\nside: NMR, DFT, synthesis, and kinetics. Ask 'skills' in the terminal for the quick stack.",
      "His toolkit spans two worlds: software/ML (Python, C/C++, SQL, scikit-learn, TensorFlow, pandas,\nMLflow + DVC for MLOps) and chemistry (NMR, DFT calculations, synthetic methods, reaction kinetics).\nThe overlap — rigorous, model-driven thinking — is the real skill.",
      "Languages: Python first, then C, C++, SQL, JavaScript. ML & data: scikit-learn, TensorFlow/PyTorch,\npandas, and an MLOps stack (DVC, MLflow, MinIO, Keycloak). Plus a chemist's toolkit — NMR, DFT, kinetics."
    ]
  },
  {
    id: "contact",
    searchText: `
      How can I contact him? How do I reach him or get in touch? What is his email?
      Is he on LinkedIn or GitHub? Can I hire him or collaborate? How do I message him.
    `,
    answer: [
      "Easiest paths: email kostasvard98@gmail.com, or find him on LinkedIn and GitHub (KonstantinosVard).\nHe's open to collaborations, questions about his work, and novel ML applications.\n→ cd contact",
      "Reach out at kostasvard98@gmail.com, or connect on LinkedIn / GitHub. He welcomes collaboration\nideas, research chats, and anything involving data-driven solutions.\n→ cd contact",
      "Want to get in touch? Email kostasvard98@gmail.com or hit the links on the contact page.\nYou can also type 'contact' here to jump straight there.\n→ cd contact"
    ]
  }
];
