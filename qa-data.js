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
      "Konstantinos Vardakas is a Machine Learning Engineer at MedLab, University of Ioannina. His background combines an MSc in Data Science & Engineering (GPA 9.71/10), an MSc in Synthetic Chemistry, Biochemistry & Bioactive Compounds (9.80/10), and a BSc in Chemistry. His work spans MLOps, explainable AI, and computational chemistry.",
      "Kostas connects chemistry and machine learning: two master's degrees at Ioannina, research on counterfactual explanations for kernel models, and a role at MedLab building ML tooling, infrastructure, and clinical imaging applications. Outside work: rowing, cycling, weightlifting, guitar, and a growing homelab."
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
      "Since March 2025, he has worked as a Machine Learning Engineer at MedLab on the FAITH project's AI Model Passport and healthcare pilot. He develops the AIPassport Python library with DVC and MLflow integration, manages MLflow/PostgreSQL/MinIO infrastructure, and collaborates on Keycloak authentication. He also builds Model Hub APIs and workflows, and LSP6 for prostate segmentation—from DICOM anonymization to visualization and results export.\n→ cd experience/medlab",
      "At MedLab he connects ML experiments with usable systems: AIPassport development and validation, experiment-tracking infrastructure, FAITH Model Hub integration, and clinical imaging applications. He supports researchers adopting the library and demonstrates LSP6 to clinicians.\n→ cd experience/medlab"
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
      "He worked as a Research Chemist at the University of Ioannina from April to December 2023 on HFRI-funded research, focusing on cancer-cell cytotoxicity and Python titration analysis. Since March 2025, he has been a Machine Learning Engineer at MedLab, developing MLOps tools and clinical applications.\n→ cd experience"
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
      His publications and papers. Neurocomputing journal article, kernel k-means clustering paper.
      PolyConf15 conference talk and oral presentation, polymer conference, photoinitiators.
    `,
    answer: [
      "His listed research includes 'Counterfactual explanations for kernel k-means clustering' with Georgios Vardakas and Aristidis Likas (Neurocomputing; paper link forthcoming). He also gave an oral presentation at PolyConf15 in December 2025 on benzoxazole-thioether photoinitiators based on xanthone and thioxanthone chromophores. The conference certificate and presentation are linked on the site.\n→ cd experience/publications"
    ]
  },

  {
    id: "counterfactual-thesis",
    searchText: "What is his MSc thesis about? Counterfactual explanations for kernel-based machine learning models. Any kernel, general formulations, kernel-specific methods, closed-form solutions, feature space, SVMs, immutable features, plausibility, actionability, group explanations.",
    answer: "His MSc thesis, 'Counterfactual Explanations for Kernel-Based Machine Learning Models', was supervised by Prof. Aristidis Likas. It proposes two optimization formulations for actionable, plausible explanations of kernel k-means and SVMs. Both general formulations apply to any kernel function, balancing proximity and plausibility while keeping immutable features fixed. As additional work, he derived specialized methods for Linear, Cosine, RBF, Laplacian, and Polynomial kernels, including closed-form solutions for Linear and Cosine. Extensions cover multi-cluster kernel k-means and representative group explanations for SVMs, evaluated on synthetic and real-world data.\n→ cd education/masters-cs"
  },
  {
    id: "academic-highlights",
    searchText: "Was he a teaching assistant? How long did he teach? Fundamentals of Circuits laboratory, academic highlights, teaching experience, seminars attended.",
    answer: "During his Data Science & Engineering MSc, he served for two years as a Teaching Assistant for the undergraduate 'Fundamentals of Circuits' laboratory course and attended 10+ specialized ML and data science seminars. He also won 1st place in the MSc NLP class competition hosted on Kaggle with his citation-prediction project.\n→ cd education/masters-cs"
  },
  {
    id: "theses",
    searchText: "List his theses and dissertations. What theses has he written? Are the theses available to read? Thesis access, embargo, dissertation links.",
    answer: "His theses cover three areas: counterfactual explanations for kernel-based machine learning models (Data Science & Engineering MSc), thioether-xanthone photoinitiators for MMA polymerization (Chemistry MSc), and synthetic strategies for sulfur-containing peptides and proteins (Chemistry BSc). The CS thesis is listed as embargoed pending further publications; the Chemistry MSc and BSc theses have links on the site.\n→ cd experience/theses"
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
      "All three degrees are from the University of Ioannina: BSc in Chemistry (2022, GPA 8.03/10, 16th of 135), MSc in Synthetic Chemistry, Biochemistry & Bioactive Compounds (2022–2024, GPA 9.80/10), and MSc in Data & Computer Systems Engineering, specializing in Data Science and Engineering (2024–2026, GPA 9.71/10).\n→ cd education",
      "His academic path runs from Chemistry to Data Science & Engineering, all at Ioannina. His master's research covers photoinitiator chemistry and counterfactual explanations for kernel-based ML models. Alongside his degrees, he completed online specializations and independent courses.\n→ cd education"
    ]
  },
  {
    id: "masters-cs",
    searchText: `
      His computer science master's degree. MSc in Data Science and Engineering.
      Data and Computer Systems Engineering, postgraduate qualification, master's GPA, graduation.
    `,
    answer: [
      "His MSc in Data & Computer Systems Engineering, specializing in Data Science and Engineering, is from the University of Ioannina (2024–2026), with GPA 9.71/10. His thesis, supervised by Prof. Aristidis Likas, proposed two optimization formulations for actionable, plausible counterfactual explanations of kernel k-means and SVMs. Both apply to any kernel; specialized methods for five kernels are additional contributions.\n→ cd education/masters-cs",
      "His Data Science & Engineering MSc combines explainable-AI research with practical work. The thesis develops general counterfactual formulations for kernel k-means and SVMs, plus kernel-specific methods and multi-cluster/group extensions. He also served two years as a teaching assistant, attended 10+ seminars, and won his MSc NLP class competition on Kaggle. GPA: 9.71/10.\n→ cd education/masters-cs"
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
      "His MSc in Synthetic Chemistry, Biochemistry & Bioactive Compounds is from the University of Ioannina (2022–2024), GPA 9.80/10. Supervised by Prof. Michael Siskos, his thesis combined synthesis, photophysical/photochemical characterization, and DFT calculations to study thioether-xanthone photoinitiators for MMA polymerization.\n→ cd education/masters-chem",
      "In his Chemistry MSc, he studied photoinitiator mechanisms through lab experiments, M06-2X/B3LYP calculations, and custom Python tools for kinetic analysis. The work examined triplet-state conformations, bond-cleavage energy, and monomer-mediated quenching. GPA: 9.80/10.\n→ cd education/masters-chem"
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
      "His BSc in Chemistry is from the University of Ioannina, completed in 2022 with GPA 8.03/10 and a ranking of 16th out of 135 (top 12%). Supervised by Prof. Vasileios Tsikaris, his thesis was a literature review of synthetic strategies for sulfur-containing peptides and proteins.\n→ cd education/bachelor",
      "His undergraduate thesis reviewed thioether, disulfide, and thioester synthesis, sulfur linkages in protein folding and metabolism, and emerging protection-group-free strategies and coupling reagents. BSc Chemistry, Ioannina, 2022; GPA 8.03/10, top 12%.\n→ cd education/bachelor"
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
      "He started rowing at 12, following his father Thomas Vardakas, and competed for about a decade. His listed Greek National Championship results are 14 gold, 6 silver, and 2 bronze medals (2011–2022), alongside Balkan medals and 4th place at the 2015 World Rowing Championships in Rio.\n→ cd life/rowing",
      "A decade of competitive rowing: 14 Greek national golds, 6 silvers, and 2 bronzes, Balkan Championship podiums, and 4th place at the 2015 Worlds. His father Thomas was also a competitive rower. The full results and World Rowing profile are on the site.\n→ cd life/rowing"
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
    answer: "His homelab started with an old Alpine Linux laptop, now the central gateway. Nginx provides application access, and Tailscale enables remote access to the whole setup through SSH or port forwarding. Homemade household tools and Dockerized services such as Overleaf run across the laptop and other repurposed devices, with a homepage bringing the available apps together. DuckDNS is planned for anything he wants to make public.\n→ cd life/homelab"
  },

  // ── generic / personality catch-alls (these make the bot feel human) ──
  {
    id: "hobbies-interests",
    searchText: `
      What does he like to do? What does he do for fun? What are his hobbies and interests?
      What does he enjoy in his free time? What does he do outside of work? His pastimes.
    `,
    answer: [
      "Outside work, he enjoys cycling, weightlifting, and guitar, which he picked up in 2024. He's also building a homelab around an old Alpine Linux laptop, self-hosting services and connecting other old devices. Before all that, he spent about a decade in competitive rowing.\n→ cd life",
      "His interests range from mountain rides and the gym to learning guitar and experimenting with his homelab. An Alpine Linux laptop acts as the gateway to homemade household tools and Dockerized services running across repurposed devices, with Nginx, a central homepage, and Tailscale for remote access.\n→ cd life"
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
      "His software stack includes Python, TypeScript/JavaScript, C/C++, and SQL. At MedLab he uses DVC, MLflow, PostgreSQL, MinIO, Keycloak, FastAPI, and Docker for ML tooling and applications. His research spans kernel methods, counterfactual explanations, DFT, spectroscopy, and kinetic modelling.",
      "He works across ML/software and chemistry: Python and TypeScript for tools and applications, C/C++ for algorithms and scientific software, and MLOps infrastructure built around DVC and MLflow. His chemistry toolkit includes synthesis, NMR, DFT calculations, and kinetics."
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
