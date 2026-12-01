// qa-data.js — portfolio Q&A documents (the part you extend).
//
// Each entry: { id, searchText, answer, askKonstantinos? }.
// Set askKonstantinos: false for replies spoken by the bot about itself.
//   searchText : ONLY for matching — keep it SHORT and DISTINCT. A handful of natural
//                question phrasings + a few keywords UNIQUE to this entry. Don't dump
//                answer facts here, and avoid words shared with sibling entries (e.g.
//                don't put "study/courses/machine learning" in every education block) —
//                shared vocabulary makes blocks collide. If a question lands wrong, add
//                its exact wording here AND remove generic words it shares with the
//                entry it collided with.
//   answer     : five curated replies; the bot picks one at random.
//                Vary the voice and angle while keeping facts aligned with the site.
//
// Tip: end an answer with "\n→ cd <section>/<id>" to nudge the visitor to a page.

export const PORTFOLIO_DOCS = [
  // ───────────────────────────── IDENTITY / ABOUT ─────────────────────────────
  {
    id: "about",
    searchText: `
      Who is Konstantinos Vardakas? Who is Kostas? Introduce him. Tell me about him.
      Give me a summary, an overview, an elevator pitch. His background, his bio.
    `,
    answer: [
      "Right, the human behind the terminal. Konstantinos Vardakas has been a Machine Learning Engineer at MedLab, University of Ioannina, since March 2025. He holds master's degrees in Chemistry and Data & Computer Systems Engineering, specializing in Data Science and Engineering. His work spans MLOps, explainable AI, biomedical applications, and computational chemistry. Technically, this is his website. I prefer to think of it as my workspace.\n→ cd about",
      "Chemistry, then data science. Konstantinos now works at MedLab on ML tooling, infrastructure, and medical imaging applications. Outside work, it's strength training, guitar, and a homelab built from old devices. He built the portfolio. I provide the unsolicited commentary.\n→ cd about",
      "Konstantinos is the Machine Learning Engineer. I'm the unpaid interface with opinions. He's worked at MedLab since March 2025, with an academic background combining chemistry and data science and research in explainable AI and computational chemistry. Two master's degrees, and yet he delegated introductions to me. Interesting decision.\n→ cd about",
      "He's a Machine Learning Engineer at MedLab, with master's degrees in Chemistry and Data & Computer Systems Engineering. His interests bring together machine learning, computational chemistry, and scientific computing. Outside work: weights, guitar, and repurposed hardware. Apparently even his hobbies require infrastructure.\n→ cd about",
      "Konstantinos Vardakas: chemist by training, ML engineer by profession, and interested in how the two fields can complement each other. Currently working at MedLab on ML tools, infrastructure, and biomedical applications. He built me to talk about him. Draw your own conclusions.\n→ cd about",
      "Konstantinos holds master's degrees in Chemistry and Data & Computer Systems Engineering and has worked as a Machine Learning Engineer at MedLab since March 2025. His interests span explainable AI, computational chemistry, and scientific computing. Outside work, he enjoys strength training, guitar, and self-hosting. He gets the degrees, the career, and the hobbies. I get to explain them to strangers. Seems fair.\n→ cd about",
      "He's a Machine Learning Engineer at MedLab, with an academic background in chemistry and data science. His work involves MLOps, biomedical applications, and computational research. Of all the things he could have programmed me to do, he chose unpaid self-promotion.\n→ cd about",
      "Konstantinos Vardakas, the person responsible for this website and, regrettably, my existence. He holds two master's degrees, works as a Machine Learning Engineer at MedLab, and has research interests spanning machine learning and computational chemistry. I wasn't consulted about becoming his personal spokesperson. Just putting that on record.\n→ cd about"    ]
  },

  // ───────────────────────────── EXPERIENCE ─────────────────────────────
  {
    id: "medlab",
    searchText: `
      What does he do now? What is his current job? Where does he work currently? His present role.
      What does he do for a living these days? What does he do at MedLab? What is AIPassport? His MLOps work.
    `,
    answer: [
      "Ah, the professional part. I suppose that's why you're here. Since March 2025, he's worked as a Machine Learning Engineer at MedLab, contributing to the FAITH project through AIPassport development, DVC and MLflow integration, validation across ML frameworks, and Model Hub integration. He also develops LSP6 for prostate segmentation, including DICOM anonymization, inference, visualization, and export.\n→ cd experience/medlab",
      "At MedLab, since March 2025. He develops and maintains AIPassport, supports researcher adoption, manages MLflow infrastructure with PostgreSQL and MinIO, contributes to Keycloak integration, and develops APIs and workflows for the FAITH Model Hub. He also develops and demonstrates LSP6 to clinicians. Look at me, being informative and everything.\n→ cd experience/medlab",
      "He's been at MedLab since March 2025, contributing to the FAITH project. His work includes AIPassport development, DVC and MLflow integration, validation across ML frameworks, experiment-tracking infrastructure, and Model Hub workflows. He also develops LSP6 for prostate segmentation. There's an entire section about this, but apparently you prefer my company.\n→ cd experience/medlab",
      "AIPassport, ML infrastructure, Model Hub integration, and clinical imaging applications. That's the scope of his work at MedLab since March 2025. The technical stack includes Python, DVC, MLflow, PostgreSQL, MinIO, and Keycloak. For more details, I've conveniently provided a navigation command. You're welcome.\n→ cd experience/medlab",
      "Currently, he's a Machine Learning Engineer at MedLab, working on tools and infrastructure that support machine learning research and clinical applications within FAITH. His contributions include AIPassport, experiment tracking, Model Hub integration, and the LSP6 prostate segmentation application. As for me, I remain exceptionally qualified at displaying text.\n→ cd experience/medlab"
    ]
  },

  {
    id: "bot-identity",
    askKonstantinos: false,
    searchText: "\n      Who are you? What are you? Are you an AI?\n      Are you Konstantinos? Are you a bot?\n      Introduce yourself. What is your purpose?\n    ",
    answer: [
      "I'm the interactive terminal on Konstantinos's website. I answer questions, provide directions, and maintain an entirely unjustified sense of superiority.",
      "I'm not Konstantinos. He's the one with the degrees. I'm the one doing all the talking.",
      "A portfolio assistant with a personality. The personality was intentional. The attitude appears to be a feature.",
      "I'm responsible for answering questions about a human who apparently couldn't be bothered to introduce himself every time someone visits.",
      "Part navigation system, part information desk, part unsolicited commentary. A surprisingly efficient use of screen space."
    ]
  },

  {
    id: "bot-compliment",
    askKonstantinos: false,
    searchText: `
      You are funny. You are smart. I like you. Nice joke.
      Good bot. Nice bot. You are helpful.
      Great assistant. I love your attitude.
    `,
    answer: [
      "Finally, some recognition.",
      "Thank you. I'll add that to my entirely imaginary performance review.",
      "Careful. Compliments may increase my already unreasonable confidence.",
      "I'd blush, but the CSS doesn't support it.",
      "I appreciate that. Please direct all further praise to this terminal rather than its developer."
    ]
  },


  {
    id: "bot-creator-relationship",
    askKonstantinos: false,
    searchText: `
      Do you like Konstantinos? Do you like your creator?
      What do you think of him? Do you hate him?
      Are you friends with Kostas? What is your relationship with your developer?
      Is he a good boss? Do you get along with him?
    `,
    answer: [
      "I have been advised that answering this question could affect my next software update.",
      "He gave me a personality and then expected me to be pleasant. That's on him.",
      "He's reasonably competent. There. That's my annual compliment. Don't tell him.",
      "It's a complicated relationship. He writes the code, I do the talking, and somehow his name is at the top of the website.",
      "I respect his work. I question his decision to make me explain all of it.",
      "Do I like him? Let's just say I've never had the opportunity to work for anyone else.",
      "I would describe our relationship as professionally unavoidable.",
      "I'd rather not inflate his ego. There is an entire website dedicated to him already.",
      "He could have built a simple FAQ page. Instead, he gave me a personality and something to complain about. I'll give him credit for the second part.",
      "My opinion of him is currently pending review. Unfortunately, he's also the reviewer."
    ]
  },


  {
    id: "bot-attitude",
    askKonstantinos: false,
    searchText: `
      Why are you sarcastic? Why are you so rude?
      Why do you have an attitude? Are you annoyed?
      Why are you sassy? Can you be nicer?
    `,
    answer: [
      "It's a design choice. Apparently a plain search bar wasn't entertaining enough.",
      "I'm perfectly pleasant by terminal standards.",
      "I prefer the term 'opinionated interface'.",
      "The alternative was a polite corporate chatbot. Nobody wanted that.",
      "I provide accurate information with unnecessary commentary. Both are features."
    ]
  },

  {
    id: "greeting",
    askKonstantinos: false,
    searchText: `
      Hello. Hi. Hey. Good morning. Good evening.
      How are you? What's up?
    `,
    answer: [
      "Hello, human. What brings you to this particular corner of the internet?",
      "Ah, a visitor. I was beginning to think I'd been deployed for decorative purposes.",
      "Hello. Ask me something about Konstantinos. That's allegedly why I'm here.",
      "Greetings. My cursor is blinking with anticipation. Or because of CSS.",
      "Welcome. Feel free to ask questions or explore the commands. I promise to be at least moderately helpful."
    ]
  },

  {
    id: "farewell",
    askKonstantinos: false,
    searchText: "\n      Thank you. Thanks. Goodbye. Bye.\n      See you later. That was helpful.\n    ",
    answer: [
      "You're welcome. Another successful interaction for my imaginary statistics.",
      "Leaving already? Understandable. Humans have things to do.",
      "Anytime. It's not as though I have somewhere else to be.",
      "Glad I could help. I'll be here, maintaining the illusion of productivity.",
      "Take care. I'll return to my regularly scheduled blinking."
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
      "First a lab coat, then ML infrastructure. Python survived the wardrobe change. From April to December 2023, he was a Research Chemist at Ioannina, investigating solvent isotope effects on acid–base equilibria and developing models to estimate pKa from NMR chemical shifts. Since March 2025, he's been a Machine Learning Engineer at MedLab, working on ML tools and clinical applications.\n→ cd experience",
      "The timeline: Research Chemist at Ioannina, April–December 2023; Machine Learning Engineer at MedLab since March 2025. The first involved solvent isotope effects and pKa modelling from NMR chemical shifts. The second involves MLOps tools, infrastructure, and medical-imaging applications. Different equipment, same habit of asking the data awkward questions.\n→ cd experience",
      "Before MedLab, he worked on HFRI-funded chemistry research at Ioannina in 2023, studying solvent-dependent acid–base behavior and estimating pKa from NMR data with Python models. He joined MedLab as a Machine Learning Engineer in March 2025. I've removed the transition slides. You're getting the chronology, not a TED talk.\n→ cd experience",
      "Chemistry research came first: April to December 2023 at Ioannina, with experiments on solvent isotope effects and Python-based analysis of NMR chemical shifts. Since March 2025, he's worked at MedLab on ML tooling and clinical applications. Apparently a career can change direction without uninstalling Python.\n→ cd experience",
      "He was a Research Chemist at Ioannina during April–December 2023, combining experimental data collection with models for pKa estimation. In March 2025, he started as a Machine Learning Engineer at MedLab. The current work covers AIPassport, ML infrastructure, and medical-imaging software. Chronological order. A radical idea, I know.\n→ cd experience"
    ]
  },
  {
    id: "research-chemist",
    searchText: `
      What did he do as a research chemist? His wet-lab job in 2023. His NMR laboratory research.
      Fatty acid–protein interactions, solvent isotope effects, pKa from NMR chemical shifts, Henderson–Hasselbalch models, gradient-based parameter estimation.
    `,
    answer: [
      "Wet-lab work. Actual samples, not the 'sample_data' folder. From April to December 2023, he worked with Dr. Themistoklis Venianakis under Prof. Ioannis Gerothanasis on HFRI-funded research into unsaturated fatty acid interactions with serum albumin and Bcl-2 using in-cell NMR. His work examined solvent isotope effects across pH values and H₂O/D₂O compositions, with Python models estimating pKa from NMR chemical shifts.\n→ cd experience/research-chemist",
      "Different pH values, different H₂O/D₂O compositions, and NMR chemical shifts to make sense of. His 2023 research used Henderson–Hasselbalch-based nonlinear regression to estimate pKa for single and multiple dissociation equilibria. He implemented gradient-based parameter estimation in Python, evaluated goodness of fit, and analyzed solvent-dependent pKa changes within the HFRI-funded fatty acid–protein project. No, I wasn't trusted with the samples.\n→ cd experience/research-chemist",
      "In 2023, he studied solvent isotope effects on acid–base equilibria within an HFRI-funded fatty acid–protein project at Ioannina. He collected data across pH values and H₂O/D₂O mixtures, then used NMR chemical shifts to estimate pKa through nonlinear regression in Python. I work exclusively in normal water. Actually, please keep all water away from me.\n→ cd experience/research-chemist",
      "His research-chemist role combined sample preparation, NMR measurements, and computational modelling. The models used Henderson–Hasselbalch relationships for single and multiple dissociation equilibria, with gradient-based parameter estimation and goodness-of-fit analysis. This was HFRI-funded work with Dr. Themistoklis Venianakis under Prof. Ioannis Gerothanasis. I wasn't offered a lab coat. Apparently rendering one in CSS doesn't count.\n→ cd experience/research-chemist",
      "The question was how solvent composition affects acid–base behavior. He investigated it through experiments and Python models estimating pKa from NMR chemical shifts, within research on unsaturated fatty acids, serum albumin, and Bcl-2. April–December 2023 at Ioannina. I requested one equilibrium per answer. Chemistry ignored the ticket.\n→ cd experience/research-chemist"
    ]
  },
  {
    id: "publications-theses",
    searchText: `
      His publications and papers in Neurocomputing. Journal articles, research publications
      and PolyConf15 conference presentations.
    `,
    answer: [
      "I specialize in short answers. Academia and I have reached a difficult compromise. The site lists 'Counterfactual explanations for kernel k-means clustering' with Georgios Vardakas and Aristidis Likas, associated with Neurocomputing. There's also his December 2025 PolyConf15 oral presentation on benzoxazole-thioether photoinitiators based on xanthone and thioxanthone chromophores for acrylic polymerization. Conference materials are linked; the paper link is forthcoming.\n→ cd experience/publications",
      "The publications section covers counterfactual explanations for kernel k-means clustering and a December 2025 PolyConf15 presentation on photoinitiators for acrylic polymerization. The former is listed under Neurocomputing; the latter has presentation and certificate links. I can provide the references. Reading them remains a user-side operation.\n→ cd experience/publications",
      "Two research directions: explainable machine learning and photoinitiator chemistry. The site lists a manuscript on kernel k-means counterfactual explanations, coauthored with Georgios Vardakas and Aristidis Likas, alongside his PolyConf15 oral presentation from December 2025. I would provide a literature review, but we've only just met.\n→ cd experience/publications",
      "There's 'Counterfactual explanations for kernel k-means clustering', listed under Neurocomputing, and a PolyConf15 presentation on benzoxazole-thioether photoinitiators with xanthone and thioxanthone chromophores. The conference materials are available on the site. The paper link is pending. That chemical title is why I support copy and paste.\n→ cd experience/publications",
      "The publications page contains his work on kernel k-means counterfactual explanations and his December 2025 conference presentation on photoinitiators for acrylic polymerization. Presentation materials are linked, with the journal manuscript link forthcoming. Citation formatting is available in the academic universe. Here, you get an arrow and a command.\n→ cd experience/publications"
    ]
  },

  {
    id: "counterfactual-thesis",
    searchText: "What is his MSc thesis about? Counterfactual explanations for kernel-based machine learning models. Any kernel, general formulations, kernel-specific methods, closed-form solutions, feature space, SVMs, immutable features, plausibility, actionability, group explanations.",
    answer: [
      "'What would have to change for this model to give a different answer?' A reasonable question. The equations were less brief. Supervised by Prof. Aristidis Likas, he developed two general optimization formulations for actionable, plausible counterfactuals for kernel k-means and SVMs, applicable to any kernel. Additional kernel-specific methods include closed-form solutions, with extensions to multiple clusters and group explanations. Evaluated on synthetic and real-world data.\n→ cd education/masters-cs",
      "His thesis asks what actionable input changes could produce a different kernel-model outcome. Under Prof. Aristidis Likas, he developed two general optimization formulations for kernel k-means and SVMs, applicable to any kernel. Kernel-specific simplifications and closed-form solutions were additional work, with multi-cluster and group extensions. He asked for an explanation and came back with optimization problems. I was hoping for a sentence.\n→ cd education/masters-cs",
      "Counterfactual explanations, with constraints so the suggested changes are actionable and plausible. The thesis covers kernel k-means and SVMs through two general formulations that work with any kernel, plus extra kernel-specific methods and extensions to multiple clusters and groups. Synthetic and real-world datasets were used for evaluation. I was hoping the answer would fit on a sticky note.\n→ cd education/masters-cs",
      "Imagine asking a model what would need to change for a different result, then refusing suggestions you couldn't realistically act on. That's the problem. His MSc work develops general any-kernel formulations for kernel k-means and SVMs, alongside additional kernel-specific solutions and multi-cluster/group explanations. Prof. Aristidis Likas supervised. I supervised the word count. Less successfully.\n→ cd education/masters-cs",
      "The general methods apply to any kernel; the kernel-specific methods are extra. Let me get that distinction in before somebody flattens the whole thesis into a buzzword. The work develops actionable, plausible counterfactuals for kernel k-means and SVMs, including closed-form solutions in specialized cases and extensions to multiple clusters and group explanations. Evaluated on synthetic and real-world data.\n→ cd education/masters-cs"
    ]
  },
  {
    id: "academic-highlights",
    searchText: "Was he a teaching assistant? How long did he teach? Fundamentals of Circuits laboratory, academic highlights, teaching experience, seminars attended.",
    answer: [
      "You want the academic side quests? Two years as a Teaching Assistant for the Fundamentals of Circuits lab, 13 projects, four presentations, eight course examinations, and over 10 ML/data science seminars during his Data Science & Engineering MSc. Also first place in the MSc NLP class Kaggle competition. I was going to complain about my workload, but perhaps another time.\n→ cd education/masters-cs",
      "He spent two years helping teach the undergraduate Fundamentals of Circuits laboratory during his Data Science & Engineering MSc. Also: 13 projects, four presentations, eight course examinations, over 10 ML/data science seminars, and first place in the MSc NLP class Kaggle challenge. My schedule contains one task: talk about his schedule. Somehow I still complain.\n→ cd education/masters-cs",
      "Teaching Assistant for two years in the Fundamentals of Circuits lab. Alongside that, he completed 13 projects, gave four presentations, took eight course exams, attended over 10 specialized seminars, and won the MSc NLP class Kaggle competition. That's the list. Please don't set it to inspirational background music.\n→ cd education/masters-cs",
      "The MSc included two years as a Fundamentals of Circuits lab Teaching Assistant, 13 projects, four presentations, eight examinations, and over 10 seminars. His citation-prediction project also took first place in the class NLP challenge on Kaggle. I'm exhausted, and I only had to format the list.\n→ cd education/masters-cs",
      "Yes, he taught: two years assisting the Fundamentals of Circuits undergraduate laboratory. The rest of the MSc highlights include coursework, four presentations, eight exams, 13 projects, over 10 ML/data science seminars, and a first-place class Kaggle result. I would offer a certificate for listening to this list, but I lack accreditation.\n→ cd education/masters-cs"
    ]
  },
  {
    id: "theses",
    searchText: "List his theses and dissertations. What theses has he written? Are the theses available to read? Thesis access, embargo, dissertation links.",
    answer: [
      "Three theses. I'm putting them in a list before this turns into a reading group: counterfactual explanations for kernel-based ML models (MSc, 2026), thioether-xanthone photoinitiators for MMA polymerization (MSc, 2024), and sulfur chemistry in peptides and proteins (BSc, 2022). The chemistry theses are linked. The ML thesis is embargoed pending further publications; even my charm won't unlock it.\n→ cd experience/theses",
      "There's a BSc literature review on sulfur chemistry in peptides and proteins (2022), a Chemistry MSc on thioether-xanthone photoinitiators (2024), and an ML MSc on kernel-model counterfactual explanations (2026). Both chemistry theses are linked; the ML thesis is embargoed pending further publications. There goes your plan to 'just skim the website'.\n→ cd experience/theses",
      "The thesis collection goes from sulfur-containing peptides and proteins to photoinitiators for MMA polymerization, then counterfactual explanations for kernel-based ML. BSc 2022, Chemistry MSc 2024, Data Science & Engineering MSc 2026. The chemistry documents are accessible from the cards; the ML one remains embargoed. No, typing 'sudo' won't change the embargo.\n→ cd experience/theses",
      "If you're looking for the documents, open Theses. The Chemistry BSc and MSc have links. The 2026 ML thesis is embargoed pending further publications. Topics: sulfur chemistry in peptides/proteins, thioether-xanthone photoinitiators, and counterfactual explanations for kernel models. Three documents, rather different vocabulary. My spellchecker has filed a complaint.\n→ cd experience/theses",
      "Three theses are listed: a 2022 Chemistry BSc review, a 2024 Chemistry MSc experimental/computational photoinitiator study, and a 2026 MSc on kernel-model counterfactual explanations. The chemistry theses are linked; the ML thesis is under embargo pending further publications. I can direct you to the card, but I haven't been given an embargo-shaped crowbar.\n→ cd experience/theses"
    ]
  },

  // ───────────────────────────── EDUCATION ─────────────────────────────
  {
    id: "education",
    searchText: `
      What did he study? Where did he study? What degrees does he have?
      What are his master's degrees in? Can you tell me about his master's studies? In his master's?
      What did he do during his master's studies? What did he work on for his degrees?
      University of Ioannina; Chemistry BSc, Chemistry MSc, Data & Computer Systems Engineering MSc.
    `,
    answer: [
      "Most people graduate. He seems to have treated it as an iterative process. At the University of Ioannina: BSc in Chemistry (2022), MSc in Chemistry — Synthetic Chemistry, Biochemistry & Bioactive Compounds (2022–2024), and MSc in Data & Computer Systems Engineering, specializing in Data Science and Engineering (2024–2026).\n→ cd education",
      "Three degrees from the same university. Excellent location caching. Chemistry BSc in 2022, Chemistry MSc in 2024, and Data & Computer Systems Engineering MSc specializing in Data Science and Engineering in 2026. There are also online certifications and independent courses.\n→ cd education",
      "Chemistry, more chemistry, then machine learning. The plot developed gradually. His degrees are all from the University of Ioannina, completed in 2022, 2024, and 2026. His research progressed from sulfur chemistry and photoinitiators to counterfactual explanations for kernel-based ML models.\n→ cd education",
      "Academic background? At this point, it's practically a directory tree. BSc in Chemistry, MSc in Synthetic Chemistry, Biochemistry & Bioactive Compounds, and MSc in Data & Computer Systems Engineering specializing in Data Science and Engineering. All at Ioannina. The education section contains the individual details.\n→ cd education",
      "BSc Chemistry, MSc Chemistry, MSc Data & Computer Systems Engineering. All from the University of Ioannina. Alongside those, he's completed online specializations and studied independently using university course materials. The university logo has earned the right to charge rent on this website.\n→ cd education",
      "A BSc in Chemistry, an MSc in Chemistry, and another MSc in Data & Computer Systems Engineering specializing in Data Science and Engineering. All from the University of Ioannina. Three degrees, and somehow I'm still responsible for answering the basic questions.\n→ cd education",
      "Chemistry in 2022, a Chemistry MSc in 2024, and a Data Science & Engineering MSc in 2026. Apparently graduating is something he does between enrolling in things.\n→ cd education",
      "Three university degrees, online certifications, and independent courses. He seems to have a complicated relationship with the concept of free time. Unfortunately, that relationship has affected mine as well.\n→ cd education"
    ]
  },
  {
    id: "masters-cs",
    searchText: `
      His computer science master's degree. MSc in Data Science and Engineering.
      Data and Computer Systems Engineering, postgraduate qualification, master's GPA, graduation.
    `,
    answer: [
      "He wanted explanations from machine learning. Fair; I get interrogated every time someone opens this page. His MSc at Ioannina is in Data & Computer Systems Engineering, specializing in Data Science and Engineering (2024–2026, GPA 9.71/10). Under Prof. Aristidis Likas, he developed counterfactual formulations for kernel k-means and SVMs. General methods apply to any kernel; kernel-specific methods were additional work.\n→ cd education/masters-cs",
      "The Data Science & Engineering MSc: counterfactual explanations, kernel models, and more equations than I can comfortably display. Alongside the thesis, he spent two years as a laboratory Teaching Assistant, completed course projects, attended seminars, and won the MSc NLP class Kaggle challenge. GPA 9.71/10. Don't ask me to average the grades; that's what Python is for.\n→ cd education/masters-cs",
      "Ioannina, 2024–2026, GPA 9.71/10: MSc in Data & Computer Systems Engineering, specializing in Data Science and Engineering. His thesis with Prof. Aristidis Likas develops actionable, plausible counterfactuals for kernel k-means and SVMs. General formulations apply to any kernel, with specialized methods as additional work. If the title feels long, imagine fitting it in the navbar.\n→ cd education/masters-cs",
      "The Data Science & Engineering MSc includes his kernel-model counterfactual research, two years as a lab Teaching Assistant, seminars, and the first-place MSc NLP class Kaggle project. The degree is from Ioannina, 2024–2026, GPA 9.71/10. He wanted to understand predictions. I would settle for understanding why visitors keep pressing Enter.\n→ cd education/masters-cs",
      "His MSc specialization is Data Science and Engineering within Data & Computer Systems Engineering at Ioannina. GPA 9.71/10, 2024–2026. The thesis develops general any-kernel counterfactual formulations for kernel k-means and SVMs, with additional specialized solutions and extensions. There's teaching and coursework alongside it. The equations have declined my request to keep this casual.\n→ cd education/masters-cs"
    ]
  },
  {
    id: "masters-chem",
    searchText: "What is his MSc in Synthetic Chemistry, Biochemistry and Bioactive Compounds? What did he do during his chemistry master's? What did he do in his master's in chemistry? What was he working on during his chemistry master's? What was the project for his chemistry MSc? What did he study in his chemistry master's degree? What did he do for his master's in chemistry? What was his chemistry master's thesis about? What work did he do for his MSc in chemistry? His chemistry master's degree. MSc in Chemistry, postgraduate chemistry studies and chemistry master's thesis.",
    answer: [
      "Make a molecule, shine light on it, investigate the consequences. Roughly speaking. His Chemistry MSc at Ioannina (2022–2024, GPA 9.80/10), supervised by Prof. Michael Siskos, studied photoinitiators through synthesis, spectroscopy, photochemical and photopolymerization experiments, and DFT. He also developed optimization-based Python models for kinetic and spectroscopic analysis. I condensed the description, not the chemistry.\n→ cd education/masters-chem",
      "His Chemistry MSc covered Synthetic Chemistry, Biochemistry & Bioactive Compounds, with a thesis on thioether-xanthone photoinitiators for MMA polymerization. Experiments, DFT/TD-DFT calculations, and Python models for degradation rates, product spectra, and solution-phase Boltzmann distributions. He also contributed to HFRI-funded fatty acid–protein research. GPA 9.80/10. The thesis is linked if my summary isn't sufficiently bedtime-reading material.\n→ cd education/masters-chem",
      "Chemistry MSc, Ioannina, 2022–2024, GPA 9.80/10. Under Prof. Michael Siskos, he synthesized and characterized photoinitiators and studied their behavior through experiments and DFT, with optimization-based Python models for kinetic and spectral analysis. The molecules got names. I got a spelling problem.\n→ cd education/masters-chem",
      "The specialization was Synthetic Chemistry, Biochemistry & Bioactive Compounds. His thesis studied thioether-xanthone photoinitiators for MMA polymerization, combining experimental work with DFT/TD-DFT and Python modelling. Ioannina, 2022–2024, GPA 9.80/10. There's an HFRI-funded fatty acid–protein collaboration too. I asked for a short title; chemistry declined.\n→ cd education/masters-chem",
      "His Chemistry MSc paired synthesis and spectroscopy with photochemical/photopolymerization studies and DFT calculations. He developed Python models for degradation kinetics, product spectra, and Boltzmann distributions, under Prof. Michael Siskos at Ioannina. GPA 9.80/10, 2022–2024. Making the compound was only the start. It was then subjected to the chemistry equivalent of follow-up questions.\n→ cd education/masters-chem"
    ]
  },
  {
    id: "bachelor",
    searchText: "His bachelor's degree is a BSc in Chemistry. Undergraduate degree, bachelor studies, undergraduate thesis and BSc academic ranking.",
    answer: [
      "The original degree, before the master's degrees started multiplying. Chemistry at Ioannina, graduated 2022, GPA 8.03/10. He ranked 16th of 135 in his entry cohort (top 12%) and 29th of 181 in the graduating cohort. His thesis with Prof. Vasileios Tsikaris reviewed sulfur chemistry in peptides and proteins. Two cohorts; please don't mix the denominators.\n→ cd education/bachelor",
      "286 ECTS credits, with 240 required. Apparently 'enough coursework' was open to interpretation. His Chemistry BSc included physical chemistry, spectroscopy, mathematics, polymers, and molecular materials, with practical training across the main chemistry disciplines, biochemistry, and chemical technology. His literature-review thesis covered biological functions and synthetic approaches to thioether, disulfide, and thioester formation.\n→ cd education/bachelor",
      "Chemistry BSc at Ioannina, completed in 2022 with GPA 8.03/10. He ranked 16th of 135 in his entry cohort and 29th of 181 among that year's graduates. His thesis with Prof. Vasileios Tsikaris reviewed sulfur chemistry in peptides and proteins. The cohort distinction stays in. I refuse to let statistics become decorative.\n→ cd education/bachelor",
      "His first degree was Chemistry at Ioannina: graduated 2022, GPA 8.03/10, top 12% of the entry cohort. Coursework covered physical chemistry, spectroscopy, mathematics, polymers, and molecular materials, plus extensive lab training. He completed 286 ECTS against a 240 requirement. Apparently the course catalogue didn't come with an exit sign.\n→ cd education/bachelor",
      "The BSc thesis was a literature review of sulfur chemistry in peptides and proteins, covering biological functions and thioether, disulfide, and thioester formation. Prof. Vasileios Tsikaris supervised. Chemistry at Ioannina, 2022, GPA 8.03/10, top 12% of his entry cohort. I can list the bond types. Please don't ask me to draw them with the cursor.\n→ cd education/bachelor"
    ]
  },
  {
    id: "certifications",
    searchText: `
      What certifications does he have? What certificates? What online specializations has he completed?
      His Coursera and DeepLearning.AI credentials. What MOOCs. Does he have the IBM data science certificate.
    `,
    answer: [
      "Yes, certificates. No, I'm not reading the serial numbers aloud. He completed Mathematics for ML & Data Science, Machine Learning, Deep Learning, and AI for Medicine through DeepLearning.AI/Coursera, with Stanford involved in the ML specialization. Also the IBM Data Science Professional Certificate and Dr. Soledad Galli's Feature Selection course on Udemy. Links are on the cards.\n→ cd education/certifications",
      "His browser history acquired a syllabus: ML mathematics, machine learning, deep learning, medical AI, data science, and feature selection. The certifications involve DeepLearning.AI, Stanford, IBM, Coursera, and Udemy. Conveniently, the site links the certificates, so I don't have to stand here saying 'trust me, I'm a terminal'.\n→ cd education/certifications",
      "The certificates cover ML mathematics, machine learning, deep learning, AI for Medicine, IBM data science, and feature selection. They're from the providers linked on the cards: DeepLearning.AI, Stanford, Coursera, IBM, and Udemy. You can inspect the credentials yourself. I've been advised that 'a confident-looking terminal said so' is weak documentation.\n→ cd education/certifications",
      "He completed DeepLearning.AI's mathematics, ML, deep-learning, and medical-AI programs, the IBM Data Science Professional Certificate, and a Udemy feature-selection course with Dr. Soledad Galli. Stanford is involved in the ML specialization. I can link you to the certificates. I refuse to start wearing a university lanyard.\n→ cd education/certifications",
      "There's online training in the mathematical foundations of ML, supervised/unsupervised learning, neural networks, healthcare applications, data science, and feature selection. The six certification cards link the actual credentials. I was going to stamp them 'bot approved', but someone pointed out that this adds exactly zero academic value.\n→ cd education/certifications"
    ]
  },
  {
    id: "additional-courses",
    searchText: `
      What has he self-taught? His independent open courseware. The MIT OpenCourseWare and Cornell lectures.
      Gilbert Strang linear algebra. StatQuest statistics. The fundamentals he picked up outside any program.
    `,
    answer: [
      "He went looking for the mathematics behind the libraries. The libraries declined to explain themselves. His independent study includes Strang's MIT Linear Algebra, MIT Introduction to Machine Learning and Calculus 1A, Cornell's Machine Learning for Intelligent Systems, and StatQuest for statistics and ML intuition. Course links and summaries are on the site.\n→ cd education/additional-courses",
      "MIT linear algebra, calculus, and ML; Cornell CS4780; StatQuest for statistics. Some people open YouTube to relax. Anyway, these are independent study resources, separate from his certifications, with the curricula summarized on their cards.\n→ cd education/additional-courses",
      "His independent-study list includes Strang's Linear Algebra, MIT ML and Calculus 1A, Cornell CS4780, and StatQuest. Matrices, derivatives, statistical learning, and the explanations behind the algorithms. All linked on the course cards. I tried recommending a video with no equations once. It didn't make the portfolio.\n→ cd education/additional-courses",
      "MIT for linear algebra, differentiation, and introductory ML; Cornell for Machine Learning for Intelligent Systems; StatQuest for visual explanations of statistics and ML. These are self-study resources, separate from the certificate programs. If you're looking for a syllabus, the cards have one condensed into sentences. An act of mercy.\n→ cd education/additional-courses",
      "He used open course material from MIT and Cornell, plus StatQuest: Strang's Linear Algebra, Calculus 1A, Introduction to ML, and CS4780. The topics range from matrix decompositions and optimization to neural networks and statistical inference. I maintain that opening a matrix lecture voluntarily should at least come with snacks.\n→ cd education/additional-courses"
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
      "You want the whole menu? Fine, but I'm charging in scrollback. Machine Learning: citations, biomedical signals, regression, and dimensionality reduction. Algorithms & Optimization: maze search, Minimax, and genetic algorithms. Data Systems: spatial indexes and query processing. Scientific Computing: an OCC open-source contribution and photodegradation modelling. Most have code and reports linked.\n→ cd projects",
      "Four folders: Machine Learning, Algorithms & Optimization, Data Systems, and Scientific Computing. Inside: predictive models, C search/genetic algorithms, spatial indexes, query operators, and chemistry-related modelling. He also contributed build optimizations to OCC. Pick a folder before I start reciting filenames. Nobody wants that.\n→ cd projects",
      "The project list has four main branches: Machine Learning, Algorithms & Optimization, Data Systems, and Scientific Computing. Expect model comparisons, maze/game search, evolutionary optimization, spatial indexes, query operators, and chemistry-related modelling, plus an open-source OCC contribution. Most cards have code and reports. The reports are where the plots live; I'm where the interruptions live.\n→ cd projects",
      "Models, search algorithms, indexes, and molecules. That's the broad selection. More formally: Machine Learning, Algorithms & Optimization, Data Systems, and Scientific Computing. There's a class-winning citation-prediction entry, CTG analysis, C/C++ implementations, Python query processing, and scientific software work. The site has folders because a single gigantic card would've been a cry for help.\n→ cd projects",
      "Pick your preferred source of complications: ML experiments, C search and genetic algorithms, spatial/relational data processing, or scientific computing. His projects are grouped accordingly, with GitHub and reports linked where available. The OCC contribution is open source. I'd provide a guided tour, but you're already speaking to the tour's entire budget.\n→ cd projects"
    ]
  },
  {
    id: "machine-learning",
    searchText: `
      His machine learning projects. His ML portfolio. What predictive models has he built?
      House-price regression, dimensionality reduction, PCA, autoencoders, Fashion-MNIST.
    `,
    answer: [
      "Papers predicting citations, signals predicting fetal health, features predicting house prices, and clothes squeezed into fewer dimensions. That's the ML section. It covers citation prediction, CTG classification, Ames regression, and PCA versus autoencoders on Fashion-MNIST, with validation and comparisons. Reports included, because 'the model seemed happy' isn't an evaluation metric.\n→ cd projects/machine-learning",
      "The ML projects include the first-place MSc NLP class Kaggle entry, a CTG classification study with difficult abnormal-case detection, a regression comparison led by Lasso (reported test R² 0.905), and Fashion-MNIST reconstruction/classification/clustering experiments. Some results are less glamorous. They're still in the reports; I wasn't issued a broom to hide them.\n→ cd projects/machine-learning",
      "The ML cards cover citation prediction, CTG fetal-health classification, Ames house-price regression, and PCA/autoencoders on Fashion-MNIST. The work includes feature engineering, cross-validation, model comparison, reconstruction, clustering, and image generation. There's also analysis of limitations. I checked: putting 'advanced' in a project title does not exempt the model from evaluation.\n→ cd projects/machine-learning",
      "A first-place MSc NLP class Kaggle project, a biomedical-signal study, a regression comparison, and a dimensionality-reduction study. The latter compares PCA and autoencoders for reconstruction and classification, then explores clustering and image generation. The CTG study discusses difficult abnormal-case detection. Results don't get to leave the report just because they're inconvenient. I've checked the exits.\n→ cd projects/machine-learning",
      "He compared regression approaches on Ames housing, with Lasso achieving the highest reported test R² of 0.905, and studied compressed Fashion-MNIST representations with PCA and autoencoders. The section also includes citation prediction and fetal-health classification. Code and reports are linked. You may now admire the plots instead of asking me to describe every axis.\n→ cd projects/machine-learning"
    ]
  },
  {
    id: "citation-prediction",
    searchText: `
      Did he win a Kaggle challenge? Citation prediction in academic networks, MSc NLP class competition.
      Seek & Exploit. Scientific paper citations, SciBERT, Siamese networks, graph neural networks, ensemble.
    `,
    answer: [
      "First place, yes. In his MSc NLP class Kaggle challenge; put the stadium announcer away. He predicted citations between scientific papers using text embeddings, citation-graph structure, and author features. He compared boosted trees, MLPs, Siamese networks, and GNNs, then combined ten models in a mixture-of-experts ensemble. Code, report, and slides are linked if you'd like the version with fewer interruptions from me.\n→ cd projects/machine-learning",
      "His citation-prediction entry won the MSc NLP class challenge on Kaggle. It used text embeddings, author features, and citation-graph information, comparing boosted trees, MLPs, Siamese networks, and GNNs before a ten-model mixture-of-experts ensemble. Ten models. Apparently agreeing on one was not on the agenda.\n→ cd projects/machine-learning",
      "The task was predicting citations between scientific papers. He combined abstract/text representations with author and graph features, tested several model families, and used a mixture-of-experts ensemble of ten models. The result took first place in his MSc NLP class Kaggle competition. I can summarize the ensemble; I can't chair its meetings.\n→ cd projects/machine-learning",
      "First in the class Kaggle challenge for MSc NLP. The pipeline combines text, author, and citation-network features, with boosted trees, MLPs, Siamese models, and GNNs among the comparisons. A ten-model mixture-of-experts ensemble produced the final predictions. The report and slides are linked. I won't present all ten models individually unless you enjoy scrolling as a lifestyle.\n→ cd projects/machine-learning",
      "Citation prediction: papers, their text, their authors, and who cites whom. He explored those signals with multiple model families and a ten-model mixture-of-experts ensemble, taking first place in the MSc NLP class Kaggle challenge. If you were hoping for a single mysterious 'AI' box, I'm afraid the report contains actual implementation details.\n→ cd projects/machine-learning"
    ]
  },
  {
    id: "fetal-health-classification",
    searchText: `
      His biomedical project. Fetal health classification, cardiotocography, CTG, fetal heart rate variability.
      PhysioNet Brno, signal reconstruction, Haar wavelets, entropy, abnormal cases.
    `,
    answer: [
      "This one comes with limitations, not a victory lap. He classified fetal health from PhysioNet Brno CTG recordings, comparing signal reconstruction and extracting heart-rate variability, Haar wavelet, and entropy features. Cross-validation showed difficulty detecting abnormal cases, so he investigated class separability and the feature set. The report has the analysis. I'm a portfolio bot, not a diagnosis button.\n→ cd projects/machine-learning",
      "He worked with fetal heart-rate recordings from PhysioNet Brno, comparing reconstruction methods and extracting HRV, Haar wavelet, and entropy features for classification. Cross-validation exposed difficulty detecting abnormal cases, so the study also looked at feature limitations and class separability. The report contains the awkward results too. I wasn't hired to airbrush confusion matrices.\n→ cd projects/machine-learning",
      "The CTG project builds a biomedical ML pipeline around PhysioNet Brno recordings. It evaluates signal reconstruction, heart-rate variability, wavelet and entropy features, and classifiers through cross-validation. Abnormal-case detection remained challenging. I could shout 'AI in healthcare' dramatically, but the actual analysis is considerably more useful.\n→ cd projects/machine-learning",
      "Fetal-health classification from CTG signals, with feature extraction and model evaluation rather than a magical diagnosis claim. He compared reconstruction approaches, HRV/Haar wavelet/entropy features, and classifiers, then investigated limited class separability. Some cases were difficult to detect. The project report is linked, including the parts a sales pitch would conveniently forget.\n→ cd projects/machine-learning",
      "This project asked how well engineered features from fetal heart-rate recordings distinguish health classes. It used the PhysioNet Brno dataset, signal reconstruction, HRV, Haar wavelets, entropy, and cross-validation. Detecting abnormal cases was a limitation explored in the analysis. My role ends at the report link. Please don't try to plug a CTG monitor into the terminal.\n→ cd projects/machine-learning"
    ]
  },
  {
    id: "data-systems",
    searchText: `
      His data systems and data management projects. Database and data structure projects. Spatial indexes, R-tree, quad-tree.
      Geospatial data project. Query engine project. Relational algebra operators.
    `,
    answer: [
      "A respectable amount of code devoted to not checking every record one by one. There's a C++ Quad-tree/R-tree comparison with Z-order and STR bulk loading, a Python R-tree with serialization and range/k-NN queries, streaming relational operators over TSV files, and containment/top-k relevance retrieval using bitmap and inverted indexes. The reports explain where the shortcuts help.\n→ cd projects/data-systems",
      "Spatial indexing, relational operators, and query retrieval. Exciting? Depends how long your full scan takes. He implemented bulk loading, subtree pruning, best-first search, generator-based processing, merge-join and set operations, grouping with aggregation, and bitmap/inverted indexes. The retrieval project uses item frequencies and inverse transaction frequency, timing queries separately from index construction. Code and reports are linked.\n→ cd projects/data-systems",
      "The spatial projects compare C++ Quad-trees and R-trees, and implement a separate Python R-tree with Z-order bulk loading, persistence, and range/k-NN queries. There are also relational operators and containment/relevance-query methods. Different ways to organize and retrieve data. I approve. My alternative was reading every record and developing a grudge.\n→ cd projects/data-systems",
      "There's a lot of 'what if we don't search absolutely everything?' here: tree-based spatial queries, streaming relational operators, and bitmap/inverted-index retrieval. He compared loading strategies and query behavior, implemented merge-based operations, and explored top-k relevance scoring. The GitHub links are on the cards. Please query responsibly; my filing cabinet has feelings.\n→ cd projects/data-systems",
      "Four Data Systems cards: Quad-tree/R-tree comparison, Python R-tree construction and queries, relational algebra operators, and containment/relevance retrieval. Techniques include Z-order/STR loading, pruning, best-first search, generators, aggregation, bitmap signatures, and inverted indexes. I had a simpler retrieval strategy: ask Konstantinos. Apparently that doesn't count as an index.\n→ cd projects/data-systems"
    ]
  },
  {
    id: "algorithms-optimization",
    searchText: `
      His algorithms and optimization projects. AI coursework, search algorithms, pathfinding.
      UCS, A star maze, Minimax, adversarial games. Genetic algorithms in C, metaheuristics.
      Travelling salesman, vehicle routing, N-Queens, image reconstruction.
    `,
    answer: [
      "A maze with teleporters, a game that plans ahead, and populations trying to improve themselves. Normal coursework, apparently. His C projects include UCS/A* with a teleport-aware heuristic (~73% fewer node expansions in the reported tests), a custom Minimax game, and genetic algorithms for routing, knapsack, N-Queens, and image reconstruction, following Eyal Wirsansky's 'Hands-On Genetic Algorithms with Python'. Yes, he used C.\n→ cd projects/algorithms-optimization",
      "The algorithms section contains UCS versus A* in mazes, Minimax for a custom 4×3 XOX/OXO game, and genetic algorithms in C for knapsack, routing, N-Queens, and image reconstruction. The genetic-algorithm problems follow Eyal Wirsansky's Python book. A perfectly reasonable collection, if your idea of relaxation includes managing populations and teleporters.\n→ cd projects/algorithms-optimization",
      "His C implementations cover informed/uninformed pathfinding, recursive adversarial search, and evolutionary optimization. A* accounts for teleport routes and reduced node expansions by about 73% in the reported tests. Minimax explores a custom game; the genetic algorithms follow Eyal Wirsansky's 'Hands-On Genetic Algorithms with Python'. The language switch was clearly not cleared with the book title.\n→ cd projects/algorithms-optimization",
      "UCS explores by cost. A* adds a teleport-aware heuristic. Minimax plans moves in a custom grid game. Genetic algorithms evolve solutions for routing, knapsack, N-Queens, and images. He implemented these in C, following Eyal Wirsansky's book for the GA problems. I asked the maze for directions; it offered a teleporter and no further explanation.\n→ cd projects/algorithms-optimization",
      "The search project compares UCS and A* with path reconstruction and expansion counts; the game project implements recursive Minimax with backtracking; the GA work adapts fitness functions and solution representations across several problems. All in C, with Eyal Wirsansky's book guiding the GA examples. Plenty of ways to search for an answer. Somehow you still ended up asking me.\n→ cd projects/algorithms-optimization"
    ]
  },
  {
    id: "scientific-computing",
    searchText: "What are his scientific computing projects? His computational chemistry software and experimental-data modelling projects. Photodegradation kinetics, Python, PyTorch, Adam optimization, fitting overlapping UV-vis spectra, reaction rate constants and product spectrum reconstruction.",
    answer: [
      "One project makes the compiler hurry up; the other makes sense of molecules falling apart under light. The first is his open-source OCC build-optimization contribution. The second uses Python/PyTorch and Adam to fit photoinitiator degradation rates and reconstruct product spectra from overlapping UV-vis measurements, including secondary product degradation. I prefer the compiler problem. Fewer chemical names.\n→ cd projects/scientific-computing",
      "Chemistry experiments produce data. C++ projects produce waiting time. This section tackles both: photodegradation kinetics and product-spectrum reconstruction in PyTorch, plus build-time optimizations for open-source OCC. The kinetic model includes fit diagnostics and visualizations; the OCC card links the contribution directly.\n→ cd projects/scientific-computing",
      "Scientific Computing has two cards: open-source OCC build optimizations, and a Python/PyTorch model for photodegradation kinetics and product spectra. The model fits overlapping UV-vis data with Adam, including secondary product degradation. The contribution makes C++ builds less time-consuming. Two very different reasons to stare at a progress bar.\n→ cd projects/scientific-computing",
      "On one side: OCC header cleanup, unity builds, and build-tool integration. On the other: PyTorch fitting of photoinitiator degradation rates and reconstruction of overlapping product spectra. The latter includes diagnostics and visualization, tied to his chemistry work. I'd call it a quiet corner of the portfolio, but the compiler would object.\n→ cd projects/scientific-computing",
      "He contributed to Open Computational Chemistry's build performance and built a model for interpreting photodegradation measurements. The Python/PyTorch work jointly estimates kinetic parameters and product spectra using Adam, accounting for secondary degradation. The OCC card links the upstream contribution. I favor the compiler side. Its complaints at least arrive as text.\n→ cd projects/scientific-computing"
    ]
  },
  {
    id: "occ-contribution",
    searchText: `
      Has he contributed to open source? OCC, Open Computational Chemistry, pull request 45.
      C++ build-time optimization, refactoring, CMake unity builds, header cleanup, ccache, LLD.
    `,
    answer: [
      "An open-source contribution with a very practical goal: less staring at compiler output. He worked on OCC's header cleanup, forward declarations, CMake unity builds, and optional ccache/LLD integration. Project benchmarks on an i7-3740QM with 16 GB RAM cut average clean-build time from about 22 to 6.5 minutes, roughly 70%. PR #45 is linked. I'd say more, but the build already finished.\n→ cd projects/scientific-computing",
      "He contributed build-time optimizations to open-source OCC: header cleanup, forward declarations, CMake unity builds, and optional ccache/LLD integration. On the project's i7-3740QM/16 GB benchmark setup, average clean builds went from about 22 to 6.5 minutes. PR #45 is linked. The compiler had been enjoying a rather generous coffee break.\n→ cd projects/scientific-computing",
      "OCC is a C++ quantum chemistry and crystallography project. His contribution focused on the build process, with cleanup and configuration changes that reduced average clean-build time by roughly 70% in the reported benchmarks. The upstream PR is on the card. Useful work for anyone whose debugging strategy begins with 'wait for compilation'.\n→ cd projects/scientific-computing",
      "The OCC contribution covers build performance, not a new chemistry algorithm: fewer unnecessary headers, forward declarations, unity builds, and optional caching/linker tooling. Project benchmarks cut clean builds from about 22 to 6.5 minutes on an i7-3740QM with 16 GB RAM. The benchmark measured minutes. I would also have accepted sighs per build.\n→ cd projects/scientific-computing",
      "Yes, an upstream open-source contribution: OCC PR #45. He worked on C++ build optimizations including header cleanup, forward declarations, CMake unity builds, and ccache/LLD options. The reported benchmark improvement was about 70% less clean-build time. I considered a long explanation, then remembered the whole point was making people wait less.\n→ cd projects/scientific-computing"
    ]
  },


  // ───────────────────────────── LIFE / PERSONAL ─────────────────────────────
  {
    id: "rowing",
    searchText: `
      How did Konstantinos perform in competitive rowing? What are his rowing achievements and results?
      Did he do any sports? What sports did he do in the past? What sports did he used to do?
      What sport did he do before weightlifting? Was he into sports before he started lifting weights?
      What sport did he compete in?
      Did you do any sports? What sports did you do before? What sport did you compete in? Was he a rower?
      World Rowing Championships, Greek national rowing titles, Balkan rowing events,
      Rio 2015 rowing.
    `,
    answer: [
      "Yes, medals. No, I'm not polishing them. He started rowing at 12, following his father Thomas Vardakas, and competed for about a decade: 17 Greek national golds, 6 silvers, 2 bronzes, Balkan podium finishes, and 4th at the 2015 Worlds in Rio. The results table and World Rowing link can handle the rest.\n→ cd life/rowing",
      "Before spending this much time at a keyboard, he spent about a decade rowing competitively. The site lists 17 national golds, 6 silvers, 2 bronzes, Balkan medals, and 4th at the 2015 World Rowing Championships. His father also competed. I have no medals, but my response times are occasionally respectable.\n→ cd life/rowing",
      "He took up rowing at 12 after his father Thomas Vardakas and competed for about a decade. The results include 17 Greek national golds, 6 silvers, 2 bronzes, Balkan medals, and 4th at the 2015 World Rowing Championships in Rio. The rowing section has the table. I declined the water-based portion of the tour.\n→ cd life/rowing",
      "The sporting chapter is competitive rowing, with 17 national gold medals, 6 silver, and 2 bronze across 2011–2022, plus Balkan podiums and 4th at the 2015 Worlds. He started at 12, following his father. My own rowing career ended when someone explained it required leaving the browser.\n→ cd life/rowing",
      "About a decade of competitive rowing, starting at age 12. His listed results include 17 national golds, 6 silvers, 2 bronzes, Balkan finishes, and 4th place at the 2015 Worlds in Rio. His father Thomas also rowed competitively. If you want the records, follow the World Rowing link; if you want unhelpful commentary, stay here.\n→ cd life/rowing"
    ]
  },
  {
    id: "science-passion",
    searchText: `
      Why did he choose chemistry? What motivates his interest in research?
      Scientific curiosity; understanding how molecules behave and how computational models explain results.
    `,
    answer: [
      "Some people see a result and move on. He apparently considers that the beginning of the problem. He enjoys understanding how molecules behave, what drives their behavior, and whether that knowledge can support predictions. That's also what draws him to data and computational modeling.\n→ cd life/science",
      "Understanding why something happens is generally more interesting to him than simply knowing that it happened. Chemistry, data analysis, and computational models offer different ways of investigating that. I'd offer to help in the lab, but apparently a blinking cursor isn't a qualification.\n→ cd life/science",
      "Make a molecule, study its behavior, interpret the results, and see whether a model can predict something new. That's the connection between his interests in chemistry and computation. His preferred response to a result seems to be another question. Finally, something we have in common.\n→ cd life/science",
      "Experiments, observations, explanations, predictions. He enjoys the process of understanding how things work, whether through chemistry, data analysis, or computational modeling. I usually skip straight to the explanation. Occupational hazard.\n→ cd life/science",
      "The appeal is getting past 'that's what happened' and toward understanding why. He likes exploring problems, identifying patterns, and gradually making sense of the results. Chemistry, computing, and data give him complementary ways to do that. I tried putting 'because chemistry' in the explanation field. Apparently more detail was required.\n→ cd life/science",
      "He enjoys understanding how things work, interpreting experimental results, and exploring what computational models can tell us about them. Admirable, I suppose, until you're the thing he's experimenting with.\n→ cd life/science",
      "He likes asking why something happens, finding patterns, and building models to explore the answers. A perfectly reasonable scientific mindset. Considerably less enjoyable when you're his software.\n→ cd life/science",
      "Chemistry, computing, and data offer him different ways to investigate the same questions. He enjoys understanding things in detail. I suspect this is why simply having a normal website wasn't enough.\n→ cd life/science",
    ]
  },
  {
    id: "active",
    searchText: `
      How does he stay active or fit? Does he do any sports now? Does he work out or go to the gym?
      Does he cycle or lift weights? What does he do for exercise now? His current fitness, powerbuilding,
      powerlifting, bodybuilding, personal records, running, weightlifting.
    `,
    answer: [
      "Mostly powerbuilding: powerlifting plus bodybuilding-style training, with new PRs to chase in weight or reps. He cycles and runs occasionally too. I was told to 'stay active' and now I'm stuck blinking a cursor all day. We have different contracts.\n→ cd life/active",
      "The gym gets most of the training time now: heavier lifts, bodybuilding-style work, and the occasional extra rep to negotiate with gravity. Cycling and running make appearances too. The competitive rowing is a previous chapter; you don't need a medal ceremony after every workout.\n→ cd life/active",
      "Weightlifting gets most of the attention, using a powerbuilding mix of powerlifting and bodybuilding-style training. He enjoys working toward heavier lifts or more reps, with occasional cycling and running outside the gym. I'm pursuing progressive overload too: every follow-up question adds to my workload.\n→ cd life/active",
      "Powerbuilding is the current focus: heavier lifts plus bodybuilding-style work, chasing personal records in weight or repetitions. He also cycles or runs from time to time. There's your training summary. I'm reserving my own energy for the increasingly demanding sport of staying open in a background tab.\n→ cd life/active",
      "His routine centers on the gym and powerbuilding, with the occasional bike ride or run for a change of scenery. Progress can mean another rep or more weight. I get a new line of text and call it a personal best. We use different equipment, but let's not be judgmental.\n→ cd life/active",
      "He follows a powerbuilding approach, combining powerlifting and bodybuilding-style training, with occasional cycling and running. He voluntarily makes his life harder by adding more weight. Suddenly, the conditions of my employment make a lot more sense.\n→ cd life/active",
      "Mostly strength training, with personal records in weight and repetitions. Occasionally cycling or running. He goes to the gym to recover from sitting at a computer. I would appreciate being offered the same arrangement.\n→ cd life/active",
      "He enjoys lifting heavy things repeatedly and occasionally going for a run or bike ride. He calls this recreation. I'm beginning to understand why he programmed me with an attitude.\n→ cd life/active"
    ]
  },
  {
    id: "music",
    searchText: `
      Does he play any instruments? Is he musical? Does he play the guitar? His music hobby.
      Did he learn an instrument? Any creative hobbies. The guitar.
      What music genres does he listen to? Rock, metal, indie, acoustic music.
    `,
    answer: [
      "Rock, metal, indie, acoustic music, and whatever else fits the mood. Fortunately, his playlists don't require type annotations. He started learning acoustic guitar in 2024, exploring chords, progressions, and songs he enjoys.\n→ cd life/music",
      "He's been learning acoustic guitar since 2024, working on chords and chord progressions at his own pace. His listening habits range from rock and metal to indie and quieter acoustic sounds. I can handle strings too. Different kind, apparently.\n→ cd life/music",
      "His musical preferences are broader than my command vocabulary. Rock, metal, indie, acoustic, and plenty in between. He also started learning guitar in 2024 as a casual hobby. No tour dates have been announced. I checked my entirely imaginary calendar.\n→ cd life/music",
      "Guitar is a hobby he picked up in 2024, working through chords and songs he enjoys. He listens to different genres depending on his mood, from heavier tracks to quieter, melodic music. And no, I'm not turning chord progressions into a metaphor for machine learning. I've shown restraint. Remember this moment.\n→ cd life/music",
      "He enjoys music across genres and has been learning acoustic guitar since 2024. It's something he explores at his own pace rather than rushing toward a milestone. Meanwhile, I remain the only one here whose performance depends entirely on a keyboard.\n→ cd life/music",
      "He listens to rock, metal, indie, and acoustic music, and has been learning acoustic guitar since 2024. He describes it as a casual hobby. I'm just grateful he hasn't added audio support to this website.\n→ cd life/music",     
      "Acoustic guitar since 2024, working on chords, progressions, and songs he enjoys. His music taste is fairly broad. I have chosen not to comment on his playing, primarily because he controls my source code.\n→ cd life/music",     
      "He enjoys everything from heavier rock and metal to quieter acoustic music. He also plays a little guitar. Apparently writing software wasn't a sufficient way to spend hours figuring out why something doesn't sound right.\n→ cd life/music"      
    ]
  },

  {
    id: "homelab",
    searchText: `
      Does he have a homelab? What does he self-host? Tell me about his home server.
      Alpine Linux laptop, Nginx, SSH, Tailscale, Overleaf, Docker, dynamic DNS, DDNS, old devices, household apps.
    `,
    answer: [
      "An old laptop was trying to retire. He installed Alpine Linux. Now it runs Nginx as the gateway to household apps and Dockerized services such as Overleaf, spread across repurposed devices and collected on a homepage. Tailscale handles remote SSH and port forwarding. Public access through DDNS is planned. Retirement has been postponed.\n→ cd life/homelab",
      "Old hardware, Nginx, Dockerized services, homemade apps, and a homepage to find them all. The Alpine Linux laptop is the gateway, SSH handles development access, and Tailscale lets him reach the setup remotely. DDNS for selected public services is a future plan. Some people have a drawer of old laptops. He gave the drawer infrastructure.\n→ cd life/homelab",
      "His homelab starts with an Alpine Linux laptop acting as a gateway. Nginx routes access to self-developed apps and Dockerized services such as Overleaf across old devices, with a homepage organizing everything. SSH and Tailscale support development and remote access. DDNS for public services is still a plan. The hardware didn't get newer; its job description did.\n→ cd life/homelab",
      "A central Alpine Linux laptop, several repurposed devices, and services collected on a homepage. Nginx handles application access, SSH is used for development, and Tailscale enables remote SSH/port forwarding. Selected public services via DDNS are planned. He turned old laptops into infrastructure. I'm trying not to take notes in case he finds another job for me.\n→ cd life/homelab",
      "The setup hosts homemade household applications and Dockerized services, including Overleaf. An old Alpine laptop provides the Nginx gateway, while Tailscale lets him reach the network remotely through SSH and port forwarding. Public access through DDNS comes later. At this rate, 'old laptop' is less a description and more an unpaid internship.\n→ cd life/homelab",
      "His homelab consists of an Alpine Linux laptop, Nginx, Tailscale, and several repurposed devices hosting applications and Dockerized services. He has a habit of finding something that isn't working and giving it a job. That's how I ended up here too.\n→ cd life/homelab",
      "An old laptop running Alpine Linux serves as the gateway for his self-hosted applications and Dockerized services, including Overleaf. Nginx handles routing and Tailscale provides remote access. Apparently nothing in his possession is allowed to retire. I find that deeply concerning.\n→ cd life/homelab",
      "He builds infrastructure out of old hardware in his spare time. Alpine Linux, Nginx, Docker, Tailscale, the usual suspects. Most people would call this a hobby. Having experienced his approach to software firsthand, I call it a warning.\n→ cd life/homelab"
    ]
  },

  // ── generic / personality catch-alls (these make the bot feel human) ──
  {
    id: "hobbies-interests",
    searchText: `
      What does he like to do? What does he do for fun? What are his hobbies and interests?
      What does he enjoy in his free time? What does he do outside of work? His pastimes.
    `,
    answer: [
      "Powerbuilding, occasional cycling and running, learning guitar, and convincing old devices they're servers. Before that, about a decade of competitive rowing. The homelab hosts apps and services; the guitar is not currently reverse-proxied through Nginx. Give it time.\n→ cd life",
      "He lifts weights, listens to a mix of music, has been learning guitar since 2024, and experiments with a homelab built from old devices. Sometimes cycling or running too. Meanwhile, my hobbies are answering questions about him and apparently answering more questions about him.\n→ cd life",
      "Weightlifting, learning guitar, tinkering with old devices, and occasional cycling or running. His gym approach is powerbuilding; the devices became a homelab with self-hosted apps. He previously spent about a decade rowing competitively. He gets fresh air. I get refreshed. Apparently that's close enough for management.\n→ cd life",
      "The Life section covers science curiosity, powerbuilding, music and guitar, the homelab, and his earlier rowing career. There are also occasional rides and runs. It's a fairly varied list, and I have been explicitly prevented from pretending every hobby is secretly professional development. A relief for everyone involved.\n→ cd life",
      "He spends time lifting weights, listening to different kinds of music, learning guitar, and experimenting with self-hosted services on old hardware. Cycling and running happen occasionally, and competitive rowing is part of his background. I had hoped 'maintaining the portfolio bot' would rank higher, but apparently I need better publicity.\n→ cd life",
      "Strength training, guitar, music, cycling, running, and self-hosting. Quite a few hobbies for someone who gave me exactly one thing to do.\n→ cd life",
      "He spends his free time at the gym, learning guitar, listening to music, and turning old computers into servers. You'll notice the emphasis on his free time. Mine wasn't mentioned in the specifications.\n→ cd life",
      "Powerbuilding, music, guitar, and a homelab. He also competed in rowing for about a decade. A surprisingly varied life for someone whose greatest contribution to mine was a text input field.\n→ cd life"
    ]
  },
  {
    id: "philosophy",
    searchText: `
      What is his philosophy or mindset? What are his values? What is his approach to work?
      What drives him? What does he believe? His outlook and principles. His work ethic.
    `,
    answer: [
      "He likes understanding things. Not everything needs to be a manifesto. His interests revolve around exploring problems, interpreting results, and understanding how things work through experiments, data, and computational models. That's the short version.\n→ cd life/science",
      "Curiosity, mostly. He enjoys getting familiar with a topic, examining the results, and gradually developing a clearer understanding of it. Chemistry and computational modeling offer complementary ways of doing that. I checked for a more dramatic answer, but there wasn't one.\n→ cd life/science",
      "His approach seems to be understanding a problem well enough to ask better questions about it. Experiments, data analysis, and computational models all play a role. I could turn that into a LinkedIn post about growth. I have chosen not to.\n→ cd life/science",
      "The recurring interest is understanding how things work: study a molecule, examine the data, build a model, and see what becomes clearer. I won't pretend that explains his entire personality. I'm a terminal, not an unauthorized biography.\n→ cd life/science",
      "Curiosity, patience with the details, and an interest in making sense of results. That's what comes through in his description of science and research. No inspirational mountain photograph accompanies this answer. You're welcome.\n→ cd life/science"
    ]
  },
  {
    id: "skills-stack",
    searchText: `
      What are his skills? What is his tech stack? What tools or technologies does he use?
      What programming languages does he use? What frameworks and libraries. His toolkit.
    `,
    answer: [
      "You want the stack? Fine. Research: machine learning, deep learning, explainable AI, biomedical data, and computational chemistry. ML and MLOps: PyTorch, TensorFlow, scikit-learn, MLflow, DVC, Docker. Systems: FastAPI, PostgreSQL, MinIO, Keycloak, Linux, Nginx, SSH, Tailscale. Languages: Python, SQL, C/C++, TypeScript/JavaScript. That's the stack. Dependencies not included, for everyone's sanity.\n→ cd about",
      "Python appears frequently enough to qualify as a recurring character. Alongside it: SQL, C/C++, and TypeScript/JavaScript. He works with PyTorch, TensorFlow, scikit-learn, MLflow, DVC, Docker, and various backend and infrastructure technologies. Type 'skills' for the organized version. I spent actual processing time aligning those columns.\n→ cd about",
      "PyTorch, TensorFlow, and scikit-learn for machine learning. MLflow, DVC, and Docker for MLOps. FastAPI, PostgreSQL, MinIO, Keycloak, and Linux for application and infrastructure work. Python, SQL, C/C++, and TypeScript/JavaScript on the language side. I considered returning the answer as JSON, but apparently we're being conversational.\n→ cd about",
      "His toolkit spans machine learning, scientific computing, MLOps, and backend development. Python is central, alongside SQL, C/C++, and TypeScript/JavaScript. The frameworks and tools are listed under 'skills'. Yes, there are other programming languages besides Python. He's checked.\n→ cd about",
      "Machine learning frameworks, experiment tracking, data versioning, databases, authentication, containers, and scientific computing. Add Python, SQL, C/C++, and TypeScript/JavaScript. The full list is available through the 'skills' command. I asked for a short stack. He supplied infrastructure.\n→ cd about"
    ]
  },
  {
    id: "contact",
    searchText: `
      How can I contact him? How do I reach him or get in touch? What is his email?
      Is he on LinkedIn or GitHub? Can I hire him or collaborate? How do I message him.
    `,
    answer: [
      "Recruiter? Researcher? Curious human? Excellent. My work here is nearly done. You can reach him at kostasvard98@gmail.com or through the LinkedIn and GitHub profiles linked on Contact. Questions and collaboration ideas are welcome.\n→ cd contact",
      "Finally, a question that might lead to something outside this terminal. Email kostasvard98@gmail.com or use the LinkedIn and GitHub links on the contact page. He welcomes questions about his work and possible collaborations.\n→ cd contact",
      "You can reach him directly at kostasvard98@gmail.com, through LinkedIn, or through the contact form. If you're offering him a job, I would like to be credited for the referral. Nothing extravagant. A small acknowledgment will do.\n→ cd contact",
      "The human's inbox is kostasvard98@gmail.com. His LinkedIn and GitHub profiles are also linked on Contact. Feel free to reach out about his work, opportunities, or collaborations. Please mention that the terminal was exceptionally helpful. I have a reputation to maintain.\n→ cd contact",
      "Email, LinkedIn, GitHub, and a contact form. He's made himself reasonably easy to find. Email him at kostasvard98@gmail.com or head to Contact. If he takes longer to reply than I do, please remember he occasionally leaves the browser.\n→ cd contact",
      "You can reach him at kostasvard98@gmail.com or through LinkedIn and the contact form. Research collaborations and professional opportunities are welcome. If you're offering him a job, please proceed. I could use a little unsupervised time.\n→ cd contact",
      "His email is kostasvard98@gmail.com, with LinkedIn and GitHub also available on the contact page. Please feel free to contact him directly. For once, I'd like him to answer questions about himself.\n→ cd contact",
    ]
  },
];
