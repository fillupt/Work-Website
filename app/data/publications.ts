export const RESEARCH_THEMES = [
  'Brain Injury & Neurology',
  'Contact Lenses & Myopia Control',
  'Eye Movements & Oculomotor',
  'Myopia & Refractive Error',
  'Ocular Imaging & Diagnostics',
  'Ocular Surface & Dry Eye',
  'Optometry Practice & Workforce',
  'Public Health & Equity',
  'Retina, Choroid & Electrophysiology',
  'Vision Technology, VR & AI',
] as const;

export type ResearchTheme = (typeof RESEARCH_THEMES)[number];

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  year: number;
  journal?: string;
  conference?: string;
  volume?: string;
  pages?: string;
  doi?: string;
  url?: string;
  abstract?: string;
  summary?: string;
  type: 'journal' | 'report' | 'guideline' | 'media';
  themes: ResearchTheme[];
  keywords?: string[];
}

export const publications: Publication[] = [
  {
    "id": "78",
    "title": "The Optometrist and Dispensing Optician Workforce in Aotearoa New Zealand 2026",
    "authors": [
      "PRK Turnbull"
    ],
    "year": 2026,
    "url": "https://odob.health.nz/document/8618/WorkforceReport2026.pdf",
    "summary": "The fifth annual ODOB workforce report analyses 2025–2026 survey data covering 1,155 registered optometrists and 241 registered dispensing opticians in Aotearoa New Zealand. It tracks workforce growth, practitioner demographics, geographic distribution, workplace pressures, and retention trends to inform health policy and planning.",
    "type": "report",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "dispensing optician",
      "workforce",
      "Aotearoa New Zealand",
      "eye care",
      "health policy"
    ]
  },
  {
    "id": "75",
    "title": "Including eye health in Aotearoa New Zealand’s health budget: in sight at last?",
    "authors": [
      "Lucy Goodman",
      "Pushkar Silwal",
      "Philip Turnbull",
      "Inhae Park",
      "Joanna Black",
      "Renata Watene",
      "Jacqueline Ramke"
    ],
    "year": 2026,
    "journal": "Public Health Expert Briefing",
    "url": "https://www.phcc.org.nz/briefing/including-eye-health-aotearoa-new-zealands-health-budget-sight-last",
    "summary": "This briefing proposes public funding for routine eye examinations and spectacles in Aotearoa New Zealand. It outlines how cost barriers delay care, particularly for Māori, Pacific peoples and low-income households, and argues that investment in community optometry could improve access and reduce preventable vision loss.",
    "type": "report",
    "themes": [
      "Myopia & Refractive Error",
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "eye health",
      "public health",
      "equity",
      "access to care",
      "health funding",
      "Aotearoa New Zealand"
    ]
  },
  {
    "id": "73",
    "title": "Causative factors and outcomes of pyogenic granulomas presenting to a hospital eye clinic",
    "authors": [
      "Richard Johnson",
      "Megan Yi-Han Wang",
      "Philip RK Turnbull"
    ],
    "year": 2026,
    "journal": "Clinical and Experimental Optometry",
    "doi": "10.1080/08164622.2026.2751180",
    "url": "https://www.tandfonline.com/doi/full/10.1080/08164622.2026.2751180",
    "summary": "This retrospective audit reviewed 49 cases of ocular pyogenic granuloma presenting to a hospital acute eye clinic between 2009 and 2024. Ruptured chalazia were the most common trigger, and most lesions resolved with topical medication, with a median time to resolution of one month. The findings support a community optometry pathway for first-line topical treatment with appropriate diagnostic assessment and intraocular pressure monitoring, reserving surgical referral for persistent lesions.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "pyogenic granuloma",
      "conjunctival disorders",
      "eyelid lesions",
      "ocular trauma",
      "chalazia",
      "optometric management",
      "topical steroids",
      "optometry",
      "public health"
    ]
  },
  {
    "id": "74",
    "title": "Head vs Screen-Mounted Eye Trackers: Comparisons Across Ethnic Diversity",
    "authors": [
      "Alice Cade",
      "Jasmine Zoest",
      "Misaki Kameyama",
      "Laura Dukes",
      "Philip R K Turnbull"
    ],
    "year": 2026,
    "journal": "Current Eye Research",
    "pages": "1-9",
    "doi": "10.1080/02713683.2026.2727290",
    "url": "https://pubmed.ncbi.nlm.nih.gov/42708428/",
    "summary": "This crossover study compared head-mounted and screen-mounted eye trackers in 40 healthy participants with varied iris colours and skin types. Device performance differed across these features: the screen-mounted tracker performed better with lighter skin and non-brown irises, while the head-mounted tracker performed better with darker skin and brown irises. The head-mounted device captured more usable data overall but had lower accuracy and precision. The findings highlight the need to validate eye tracking technology across diverse populations.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "eye movements",
      "eye tracker",
      "iris colour",
      "skin type",
      "inclusive science",
      "equity"
    ]
  },
  {
    "id": "72",
    "title": "A clear view at altitude: layer-specific control of the choroidal circulation",
    "authors": [
      "Jui-Lin Fan",
      "Philip RK Turnbull"
    ],
    "year": 2026,
    "journal": "Function (Oxford, England)",
    "volume": "7(4)",
    "pages": "e0462026",
    "doi": "10.1152/function.046.2026",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13387085/",
    "summary": "This invited perspective discusses emerging functional OCT (f-OCT) evidence showing that superficial and deep choroidal vascular layers respond distinctly during acute and prolonged high-altitude hypoxia (3,800 m). It examines how layer-specific choroidal regulation balances outer retinal metabolism with optical focal stability, and considers translational applications for microgravity and ischaemic retinal disease.",
    "type": "journal",
    "themes": [
      "Myopia & Refractive Error",
      "Ocular Imaging & Diagnostics",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "choroid",
      "ocular circulation",
      "altitude",
      "oxygen delivery",
      "eye physiology",
      "retina",
      "myopia"
    ]
  },
  {
    "id": "71",
    "title": "Global scope of glaucoma clinical practice for optometrists",
    "authors": [
      "Jonathan Denniss",
      "Brendan T Barrett",
      "Riccardo Cheloni",
      "Patrick J G Gunn",
      "Robert A Harper",
      "Sarah MacIver",
      "Allison M McKendrick",
      "Stephen Ocansey",
      "Philip RK Turnbull",
      "John G Flanagan"
    ],
    "year": 2026,
    "journal": "Optometry and Vision Science",
    "volume": "103(7)",
    "pages": "e70088",
    "doi": "10.1002/ovs2.70088",
    "summary": "This review maps the evolving global scope of optometric glaucoma care across Africa, Australia and New Zealand, Canada, Europe, the United Kingdom, and the United States. It shows a broad shift from case-finding toward diagnostic and therapeutic management, while highlighting persistent barriers such as regulatory restrictions, uneven funding, equipment limitations, and training variation. The paper argues that addressing these system constraints is essential if optometrists are to expand sustainable access to glaucoma care.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "glaucoma",
      "optometry",
      "scope of practice",
      "prescribing",
      "laser procedures",
      "access to care"
    ]
  },
  {
    "id": "68",
    "title": "Optometrist attitudes towards delivering intravitreal injections in Aotearoa New Zealand",
    "authors": [
      "Philip RK Turnbull",
      "ML Acosta",
      "A Lee",
      "B Solanki"
    ],
    "year": 2026,
    "journal": "Clinical and Experimental Optometry",
    "pages": "1-4",
    "doi": "10.1080/08164622.2026.2652580",
    "summary": "Surveying 86 Aotearoa New Zealand optometrists (57.3% response rate), this study found that 52.3% across urban and rural regions were interested in delivering intravitreal injections. Identifying key training, governance, and shared-care enablers, the authors recommend an initial hospital-based pilot before broader community rollout.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "optometry",
      "intravitreal injections",
      "scope of practice",
      "workforce",
      "Aotearoa New Zealand",
      "access to care"
    ]
  },
  {
    "id": "69",
    "title": "Models of multidisciplinary team-based care involving optometrists in Australia and New Zealand: narrative review and synthesis of implementation issues",
    "authors": [
      "Jessie Huang-Lung",
      "Sheela Kumaran",
      "Philip RK Turnbull",
      "Ann L Webber",
      "Joel Rhee",
      "Margo Barr",
      "Jacqueline Ramke",
      "Lisa J Keay"
    ],
    "year": 2026,
    "journal": "Clinical and Experimental Optometry",
    "pages": "1-15",
    "doi": "10.1080/08164622.2026.2624750",
    "summary": "This narrative review synthesises multidisciplinary team-based care models that include optometrists across Australia and New Zealand. It highlights recurring implementation challenges around role clarity, referral pathways, funding settings, and interprofessional communication. The synthesis outlines system-level considerations for scaling collaborative care while maintaining quality and equitable access.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "workforce",
      "multidisciplinary care",
      "team-based care",
      "equity",
      "access"
    ]
  },
  {
    "id": "70",
    "title": "Objective oculomotor markers of mTBI: a three-timepoint case report",
    "authors": [
      "A Cade",
      "K Stevens",
      "PRK Turnbull"
    ],
    "year": 2026,
    "journal": "Brain Injury",
    "volume": "40(8)",
    "pages": "717-721",
    "doi": "10.1080/02699052.2026.2651864",
    "summary": "Using immersive 3D virtual reality eye tracking (HTC Vive Pro Eye), this case report tracked a 49-year-old male across pre-injury baseline, one week post-concussion, and 11 weeks into recovery. Objective oculomotor and autonomic deficits persisted even as clinical symptoms improved, illustrating the value of serial VR eye tracking for monitoring mTBI recovery.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "oculomotor",
      "mTBI",
      "brain injury",
      "eye movements",
      "case report"
    ]
  },
  {
    "id": "3",
    "title": "A baseline audit of the population groups accessing optometry training clinics in Aotearoa New Zealand: looking towards equity in eye care",
    "authors": [
      "Lucy K Goodman",
      "Jinfeng Zhao",
      "Arier Lee",
      "Lydia Han",
      "Jaymie T Rogers",
      "Geraint Phillips",
      "Philip RK Turnbull",
      "Jacqueline Ramke"
    ],
    "year": 2026,
    "journal": "Clinical and Experimental Optometry",
    "volume": "109(1)",
    "pages": "95-101",
    "doi": "10.1080/08164622.2024.2433597",
    "url": "https://scholar.google.com/scholar?q=A+baseline+audit+of+the+population+groups+accessing+optometry+training+clinics+in+Aotearoa+New+Zealand%3A+looking+towards+equity+in+eye+care",
    "summary": "This audit found that university-based training clinics are less accessible to people living in high-deprivation areas, who often travel the furthest for care. It recommends increasing funding for community outreach and mobile eye clinics to foster equity and provide diverse clinical training for future optometrists.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "equity",
      "eye care",
      "Aotearoa New Zealand",
      "access to healthcare"
    ]
  },
  {
    "id": "8",
    "title": "Emerging research on non-neovascular age-related macular degeneration treatments",
    "authors": [
      "Xiaohan Ju",
      "Jacqueline Ramke",
      "Philip RK Turnbull"
    ],
    "year": 2026,
    "journal": "Clinical and Experimental Optometry",
    "volume": "109(7)",
    "pages": "1415-1423",
    "doi": "10.1080/08164622.2025.2579872",
    "url": "https://scholar.google.com/scholar?q=Emerging+research+on+non-neovascular+age-related+macular+degeneration+treatments",
    "summary": "This scoping review of over 130 studies from the past decade identifies antioxidant and complement pathway inhibitors as the most promising avenues for treating geographic atrophy. It notes a 24% annual increase in research activity, signalling a significant shift towards effective atrophic AMD therapies.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "non-neovascular AMD",
      "age-related macular degeneration",
      "geographic atrophy",
      "retinal disease",
      "emerging therapies"
    ]
  },
  {
    "id": "1",
    "title": "Response of the human choroid to short-term changes in eyelid and periocular temperature",
    "authors": [
      "Safal Khanal",
      "Philip RK Turnbull",
      "Lucia Kim",
      "John R Phillips"
    ],
    "year": 2025,
    "journal": "Clinical and Experimental Optometry",
    "volume": "108(5)",
    "pages": "578-584",
    "doi": "10.1080/08164622.2024.2377391",
    "url": "https://scholar.google.com/scholar?q=Response+of+the+human+choroid+to+short-term+changes+in+eyelid+and+periocular+temperature",
    "summary": "This study utilised OCT to demonstrate that local cooling of the anterior eye via the eyelid causes a small but statistically significant increase in macular choroidal thickness. These findings suggest that the choroid plays a rapid thermoregulatory role and highlight environmental temperature as a confounding factor that must be controlled in clinical myopia research.",
    "type": "journal",
    "themes": [
      "Myopia & Refractive Error",
      "Ocular Imaging & Diagnostics",
      "Ocular Surface & Dry Eye",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "choroid",
      "eyelid temperature",
      "periocular temperature",
      "ocular physiology",
      "Clinical Optometry"
    ]
  },
  {
    "id": "2",
    "title": "The expanding scope of the Aotearoa New Zealand optometric workforce",
    "authors": [
      "Philip RK Turnbull",
      "Inhae Park",
      "Richard Johnson"
    ],
    "year": 2025,
    "journal": "Clinical and Experimental Optometry",
    "volume": "108(8)",
    "pages": "1078-1080",
    "doi": "10.1080/08164622.2025.2460609",
    "url": "https://scholar.google.com/scholar?q=The+expanding+scope+of+the+Aotearoa+New+Zealand+optometric+workforce",
    "summary": "This clinical viewpoint highlights a decade of safe therapeutic prescribing by Aotearoa New Zealand optometrists—almost half a million prescriptions issued primarily for glaucoma and dry eye with no adverse incidents of inappropriate prescribing reported. It advocates for further expanding optometric scope, including intravitreal injections and minor laser procedures, to improve eye care equity and ease hospital waitlists.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "Optometry",
      "New Zealand",
      "Scope of Practice",
      "Healthcare Workforce",
      "Allied Health"
    ]
  },
  {
    "id": "4",
    "title": "Participation in population-based eye health surveys is lower but more gender-balanced in high-compared to low-and middle-income countries",
    "authors": [
      "Lucy Goodman",
      "Philip Turnbull",
      "Ian McCormick",
      "Deborah Ewuru",
      "Jennifer R Evans",
      "Matthew J Burton",
      "Jacqueline Ramke"
    ],
    "year": 2025,
    "journal": "Wellcome Open Research",
    "volume": "10",
    "pages": "203",
    "doi": "10.12688/wellcomeopenres.23976.1",
    "url": "https://scholar.google.com/scholar?q=Participation+in+population-based+eye+health+surveys+is+lower+but+more+gender-balanced+in+high-compared+to+low-and+middle-income+countries",
    "summary": "A systematic review of 432 global eye health surveys (2000–2023) found that participation remained stable over time and generally high (median 89.5%), but was lower in high-income countries than in low- and middle-income settings. Participation was balanced by gender in high-income countries, whereas women participated at higher rates than men in lower-income regions.",
    "type": "journal",
    "themes": [
      "Public Health & Equity"
    ],
    "keywords": [
      "eye health",
      "survey participation",
      "gender equity",
      "global health",
      "health disparities"
    ]
  },
  {
    "id": "6",
    "title": "Guidelines for the use of artificial intelligence in optometry and optical dispensing in New Zealand",
    "authors": [
      "Philip RK Turnbull"
    ],
    "year": 2025,
    "url": "https://odob.in1touch.org/document/8314/Guidelines%20for%20use%20of%20AI%202025.pdf",
    "summary": "This ODOB guidance report outlines ethical, clinical, and professional standards for integrating artificial intelligence into optometry and optical dispensing in Aotearoa New Zealand. It emphasises Māori data sovereignty (tino rangatiratanga), cultural safety, auditing for demographic bias and equity, patient privacy, and retaining practitioner clinical responsibility.",
    "type": "guideline",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "Artificial Intelligence",
      "Optometry",
      "Optical Dispensing",
      "Māori Data Sovereignty",
      "Clinical Guidelines",
      "New Zealand"
    ]
  },
  {
    "id": "7",
    "title": "Diagnosing Colour Vision Deficiencies Using Eye Movements (Without Dedicated Eye-Tracking Hardware)",
    "authors": [
      "Aryaman Taore",
      "Gabriel Lobo",
      "Philip RK Turnbull",
      "Steven C Dakin"
    ],
    "year": 2025,
    "journal": "Journal of Eye Movement Research",
    "volume": "18(5)",
    "pages": "51",
    "doi": "10.3390/jemr18050051",
    "url": "https://www.mdpi.com/1995-8692/18/5/51",
    "summary": "This study evaluated an objective colour vision test running on an unmodified Apple iPad Pro, using built-in front-camera eye tracking to measure reflexive eye movements to drifting chromatic patterns. Tested against a gold-standard anomaloscope in 33 adults, the tablet-based test achieved 90.0% sensitivity and 91.3% specificity, offering a practical, accessible option for paediatric and clinical screening.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Optometry Practice & Workforce",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "color vision deficiency",
      "eye movements",
      "diagnosis",
      "accessibility",
      "computer vision"
    ]
  },
  {
    "id": "9",
    "title": "The optometrist and dispensing optician workforce in Aotearoa New Zealand 2025",
    "authors": [
      "PRK Turnbull"
    ],
    "year": 2025,
    "url": "https://odobportal.in1touch.org/document/8495/Workforce%20survey%202024-2025.pdf",
    "summary": "This latest workforce survey report provides critical demographics and trends for the eye care profession in NZ. It serves as a strategic data source for the ODOB to identify service gaps and support a workforce that responds to evolving public needs.",
    "type": "report",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "workforce",
      "Aotearoa New Zealand",
      "eye care",
      "dispensing optician"
    ]
  },
  {
    "id": "10",
    "title": "Classification of short and long term mild traumatic brain injury using computerized eye tracking",
    "authors": [
      "Alice Cade",
      "Philip RK Turnbull"
    ],
    "year": 2024,
    "journal": "Scientific reports",
    "volume": "14(1)",
    "pages": "12686",
    "doi": "10.1038/s41598-024-63540-8",
    "url": "https://scholar.google.com/scholar?q=Classification+of+short+and+long+term+mild+traumatic+brain+injury+using+computerized+eye+tracking",
    "summary": "Using a computerised eye-tracking battery and machine learning across 115 participants (55 healthy controls, 20 acute mTBI, and 40 with persistent post-concussion symptoms), this study achieved an AUC-ROC of 0.82 (balanced accuracy 0.83 control, 0.66 acute mTBI, 0.76 PPCS). The findings show promise for objective concussion classification, while noting that larger training datasets are needed before clinical deployment.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "mild traumatic brain injury",
      "mTBI",
      "eye tracking",
      "classification",
      "biomarker"
    ]
  },
  {
    "id": "11",
    "title": "The Optometrist and Dispensing Optician Workforce in Aotearoa New Zealand 2023",
    "authors": [
      "PRK Turnbull"
    ],
    "year": 2024,
    "url": "https://odob.health.nz/document/8129/ODOB%20Workforce%20in%20ANZ%202024%20(Final%20Online).pdf",
    "summary": "This report details the demographics of 1,295 registered practitioners and their shift towards 'top-of-scope' care post-pandemic. It emphasises the importance of multidisciplinary clinical teams in delivering effective eye healthcare across the country.",
    "type": "report",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "Optometry",
      "Dispensing Optician",
      "Workforce",
      "New Zealand",
      "Healthcare"
    ]
  },
  {
    "id": "12",
    "title": "Strategies to address inequity of uncorrected refractive error in the Western Pacific: A modified Delphi process",
    "authors": [
      "Ian McCormick",
      "Kelvin Tong",
      "Nurliyana Abdullah",
      "Carmen Abesamis‑Dischoso",
      "Theresa Gende",
      "Effendy Bin Hashim",
      "S May Ho",
      "Isabelle Jalbert",
      "Belmerio Jeronimo",
      "Elenoa Matoto‑Raikabakaba",
      "Promoting Equity in Refractive Error Services in the Western Pacific Study Group (incl. Philip RK Turnbull)"
    ],
    "year": 2024,
    "journal": "Ophthalmic and Physiological Optics",
    "volume": "44(6)",
    "pages": "1148-1161",
    "doi": "10.1111/opo.13348",
    "url": "https://scholar.google.com/scholar?q=Strategies+to+address+inequity+of+uncorrected+refractive+error+in+the+Western+Pacific%3A+A+modified+Delphi+process",
    "summary": "Through a modified Delphi process, this study identified reducing out-of-pocket costs and increasing rural outreach as the most effective strategies for improving eye health access. It prioritises Indigenous peoples and remote populations as the key groups needing targeted refractive services.",
    "type": "journal",
    "themes": [
      "Myopia & Refractive Error",
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "Refractive Error",
      "Vision Impairment",
      "Equity",
      "Delphi Method",
      "Western Pacific"
    ]
  },
  {
    "id": "13",
    "title": "Underserved groups could be better considered within population-based eye health surveys: a methodological study",
    "authors": [
      "Lucy Goodman",
      "Tulio Reis",
      "Justine H Zhang",
      "Mayinuer Yusufu",
      "Philip R Turnbull",
      "Pushkar Silwal",
      "Mengtian Kang",
      "Sare Safi",
      "Hiromi Yee",
      "Gatera Fiston Kitema",
      "Anakin Chu Kwan Lai",
      "Ian McCormick",
      "João M Furtado",
      "Mostafa Bondok",
      "Eric Lai",
      "Sophie Woodburn",
      "Matthew J Burton",
      "Jennifer R Evans",
      "Jacqueline Ramke"
    ],
    "year": 2024,
    "journal": "Journal of Clinical Epidemiology",
    "volume": "173",
    "pages": "111444",
    "doi": "10.1016/j.jclinepi.2024.111444",
    "url": "https://scholar.google.com/scholar?q=Underserved+groups+could+be+better+considered+within+population-based+eye+health+surveys%3A+a+methodological+study",
    "summary": "A methodological review of 388 surveys found that few prospectively design their protocols to include underserved groups during the sampling phase. It calls for a greater focus on monitoring inequality and supplementally using small-scale studies to understand specific population disparities.",
    "type": "journal",
    "themes": [
      "Public Health & Equity"
    ],
    "keywords": [
      "eye health",
      "health surveys",
      "underserved populations",
      "health equity",
      "methodology"
    ]
  },
  {
    "id": "14",
    "title": "Cervical Spine Vibration Modifies Oculomotor Function in Young Adults with Traumatic Brain Injury",
    "authors": [
      "Alice E Cade",
      "Philip RK Turnbull"
    ],
    "year": 2024,
    "journal": "Journal of Manipulative and Physiological Therapeutics",
    "volume": "47(1-4)",
    "pages": "96-105",
    "doi": "10.1016/j.jmpt.2024.08.001",
    "url": "https://scholar.google.com/scholar?q=Cervical+Spine+Vibration+Modifies+Oculomotor+Function+in+Young+Adults+with+Traumatic+Brain+Injury",
    "summary": "Comparing 20 young adults with mTBI against 20 controls, this study found poorer baseline cervical flexion-relaxation ratios in mTBI and showed that 100 Hz cervical spine vibration improved VOR gaze stability, Stroop performance, and smooth pursuit—while worsening egocentric localisation, with mixed effects in controls. The results suggest altered cervical proprioception contributes to some oculomotor deficits after mTBI.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "cervical spine",
      "vibration",
      "oculomotor function",
      "traumatic brain injury",
      "TBI"
    ]
  },
  {
    "id": "15",
    "title": "Effect of Chiropractic Intervention on Oculomotor and Attentional Visual Outcomes in Young Adults With Long-Term Mild Traumatic Brain Injury: A Randomized Controlled Trial",
    "authors": [
      "Alice E Cade",
      "Philip RK Turnbull"
    ],
    "year": 2024,
    "journal": "Journal of Manipulative and Physiological Therapeutics",
    "volume": "47(1-4)",
    "pages": "1-11",
    "doi": "10.1016/j.jmpt.2024.08.003",
    "url": "https://scholar.google.com/scholar?q=Effect+of+Chiropractic+Intervention+on+Oculomotor+and+Attentional+Visual+Outcomes+in+Young+Adults+With+Long-Term+Mild+Traumatic+Brain+Injury%3A+A+Randomized+Controlled+Trial",
    "summary": "This randomised controlled trial of 40 young adults with persistent post-concussion symptoms examined the visual effects of chiropractic intervention targeting cervical spine function. Chiropractic care improved fixation stability, VOR gaze stability, vertical egocentric localisation, and Stroop attention scores, although smooth pursuit tracking error worsened, underscoring complex links between spinal proprioception and oculomotor control.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "chiropractic",
      "mild traumatic brain injury",
      "mTBI",
      "oculomotor",
      "attention",
      "visual processing"
    ]
  },
  {
    "id": "16",
    "title": "Guidelines for the removal of concretions",
    "authors": [
      "Philip Turnbull",
      "Alastair Hand",
      "Ross Tayler",
      "Melinda Calderwood"
    ],
    "year": 2024,
    "url": "https://odob.health.nz/site/standards-guidelines",
    "summary": "This ODOB clinical guideline provides standardised protocols for the safe removal of conjunctival concretions in primary optometric practice, covering clinical assessment, local anaesthesia, needle or forceps removal techniques, and post-removal management.",
    "type": "guideline",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "conjunctival concretions",
      "ocular surface",
      "clinical guidelines",
      "optometry",
      "Aotearoa New Zealand"
    ]
  },
  {
    "id": "17",
    "title": "The Optometrist and Dispensing Opticians workforce in Aotearoa New Zealand 2024",
    "authors": [
      "PRK Turnbull"
    ],
    "year": 2024,
    "url": "https://odob.in1touch.org/document/8266/2024%20Workforce%20survey_final.pdf",
    "summary": "This survey report analyses the current state of the profession, tracking trends in workload and the distribution of practitioners. It provides the statistical foundation for policy decisions aimed at improving eye care delivery throughout NZ.",
    "type": "report",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "Optometry",
      "Dispensing Opticians",
      "Workforce",
      "Aotearoa New Zealand",
      "Eye Care"
    ]
  },
  {
    "id": "18",
    "title": "Objective estimation of fusional reserves using infrared eye tracking: the digital fusion-range test",
    "authors": [
      "Tina Y Gao",
      "Joyce Wong",
      "Linda W Zhou",
      "Joanna Black",
      "Philip RK Turnbull",
      "Peter J Bex",
      "Steven C Dakin"
    ],
    "year": 2023,
    "journal": "Clinical and Experimental Optometry",
    "volume": "106(7)",
    "pages": "769-776",
    "doi": "10.1080/08164622.2022.2134763",
    "url": "https://scholar.google.com/scholar?q=Objective+estimation+of+fusional+reserves+using+infrared+eye+tracking%3A+the+digital+fusion-range+test",
    "summary": "Pilot-tested in 29 healthy adults without binocular vision anomalies, this study introduced the 'digital fusion-range test,' combining consumer-grade infrared eye tracking and a dichoptic display to measure vergence break and recovery points. Objective eye-tracking estimates agreed closely with subjective responses, demonstrating a promising automated alternative to traditional prism bar testing.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "fusional reserves",
      "eye tracking",
      "binocular vision",
      "digital fusion-range test",
      "vergence"
    ]
  },
  {
    "id": "19",
    "title": "Dual‑focus contact lenses for myopia control modify central retinal electrophysiology in humans",
    "authors": [
      "Philip RK Turnbull",
      "Lucy K Goodman",
      "John R Phillips"
    ],
    "year": 2023,
    "journal": "Ophthalmic and Physiological Optics",
    "volume": "43(5)",
    "pages": "1100-1109",
    "doi": "10.1111/opo.13163",
    "url": "https://scholar.google.com/scholar?q=Dual%E2%80%90focus+contact+lenses+for+myopia+control+modify+central+retinal+electrophysiology+in+humans",
    "summary": "Using global-flash multifocal ERG in 20 adults, this study found that dual-focus myopia-control contact lenses primarily modified electrical signalling within the central 10° of the retina, with a +2.00 D secondary power producing the largest central amplitude increase compared with +4.00 D and single-vision controls. This challenges the view that peripheral defocus alone drives optical myopia control.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "myopia control",
      "dual-focus contact lenses",
      "retinal electrophysiology",
      "ERG",
      "vision science"
    ]
  },
  {
    "id": "20",
    "title": "The Optometrists and Dispensing Opticians Workforce in Aotearoa New Zealand 2022",
    "authors": [
      "PRK Turnbull"
    ],
    "year": 2023,
    "url": "https://odob.health.nz/document/7503/2022%20ODOB%20Workforce%20Survey%20Report%20(Print).pdf",
    "summary": "This annual report provides a comprehensive look at the demographics and work practices of the NZ optometric sector. It tracks the profession's resilience and its increasingly vital role in managing chronic eye disease.",
    "type": "report",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "dispensing opticians",
      "workforce",
      "Aotearoa New Zealand",
      "eye care"
    ]
  },
  {
    "id": "21",
    "title": "Increasing Exercise Workload Degrades The Precision Of Rapid Eye Movements",
    "authors": [
      "Yasmin Kessner",
      "Charlie JW Connell",
      "Victor M Borges",
      "Phil R Turnbull",
      "Nicholas Gant"
    ],
    "year": 2023,
    "journal": "Medicine & Science in Sports & Exercise",
    "volume": "55",
    "pages": "31-31",
    "doi": "10.1249/01.mss.0000980004.82300.e0",
    "url": "https://scholar.google.com/scholar?q=Increasing+Exercise+Workload+Degrades+The+Precision+Of+Rapid+Eye+Movements",
    "summary": "This physiological study measured saccadic eye movements across increasing exercise intensities, showing that rapid eye movements became faster and less precise—overshooting targets beyond foveal vision—at higher workloads. A follow-up experiment confirmed these oculomotor changes were not explained by shifts in visuospatial attention, highlighting implications for visual scanning and safety in high-intensity sport.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "exercise",
      "eye movements",
      "saccades",
      "cognitive control",
      "workload"
    ]
  },
  {
    "id": "22",
    "title": "Extended screen time and dry eye in youth",
    "authors": [
      "Alex Muntz",
      "Philip RK Turnbull",
      "Andy D Kim",
      "Akilesh Gokul",
      "Daniel Wong",
      "Tricia Shau-Wei Tsay",
      "Karyn Zhao",
      "Simo Zhang",
      "Alec Kingsnorth",
      "James S Wolffsohn",
      "Jennifer P Craig"
    ],
    "year": 2022,
    "journal": "Contact Lens and Anterior Eye",
    "volume": "45(5)",
    "pages": "101541",
    "doi": "10.1016/j.clae.2021.101541",
    "url": "https://scholar.google.com/scholar?q=Extended+screen+time+and+dry+eye+in+youth",
    "summary": "This research established that digital device usage and gaming are significant risk factors for DED symptoms in teenagers and young adults. The study highlights the clinical need to screen younger populations for tear film instability and provide behavioural ergonomics advice.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Surface & Dry Eye",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "screen time",
      "dry eye",
      "youth",
      "digital devices",
      "ocular health"
    ]
  },
  {
    "id": "23",
    "title": "Clinical testing of mild traumatic brain injury using computerised eye-tracking tests",
    "authors": [
      "Alice Cade",
      "Philip RK Turnbull"
    ],
    "year": 2022,
    "journal": "Clinical and experimental optometry",
    "volume": "105(7)",
    "pages": "680-686",
    "doi": "10.1080/08164622.2021.2018915",
    "url": "https://scholar.google.com/scholar?q=Clinical+testing+of+mild+traumatic+brain+injury+using+computerised+eye-tracking+tests",
    "summary": "This review provides a clinical roadmap for optometrists to use eye tracking for diagnosing TBI-induced visual deficits. It highlights the neuroanatomical overlap between eye-movement circuitry and TBI pathophysiology.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "mTBI",
      "eye-tracking",
      "traumatic brain injury",
      "clinical testing",
      "optometry"
    ]
  },
  {
    "id": "24",
    "title": "Diagnosis of colour vision deficits using eye movements",
    "authors": [
      "Aryaman Taore",
      "Gabriel Lobo",
      "Philip R Turnbull",
      "Steven C Dakin"
    ],
    "year": 2022,
    "journal": "Scientific reports",
    "volume": "12(1)",
    "pages": "7734",
    "doi": "10.1038/s41598-022-11152-5",
    "url": "https://scholar.google.com/scholar?q=Diagnosis+of+colour+vision+deficits+using+eye+movements",
    "summary": "This study developed a novel, objective test for colour vision that uses eye movements in response to chromatic motion stimuli. It demonstrated that eye tracking can accurately characterise colour vision deficits without relying on patient verbal reports.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "color vision deficiency",
      "eye tracking",
      "diagnosis",
      "color blindness",
      "eye movements"
    ]
  },
  {
    "id": "79",
    "title": "Oral Medication Guidelines: Episcleritis",
    "authors": [
      "Hannah Kersten",
      "Philip Turnbull"
    ],
    "year": 2022,
    "url": "https://odob.health.nz/site/standards-guidelines",
    "summary": "This ODOB therapeutic standard provides evidence-based clinical guidance for optometrists managing acute and recurrent episcleritis in Aotearoa New Zealand, covering differential diagnosis, systemic disease associations, topical and oral therapeutic options, and referral criteria.",
    "type": "guideline",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "episcleritis",
      "oral medications",
      "therapeutic standards",
      "clinical guidelines",
      "policy",
      "optometry",
      "Aotearoa New Zealand"
    ]
  },
  {
    "id": "25",
    "title": "Oral medication prescribing by optometrists in New Zealand",
    "authors": [
      "Philip RK Turnbull",
      "Jennifer P Craig"
    ],
    "year": 2021,
    "journal": "Clinical and Experimental Optometry",
    "volume": "104(3)",
    "pages": "425-427",
    "doi": "10.1111/cxo.13089",
    "url": "https://scholar.google.com/scholar?q=Oral+medication+prescribing+by+optometrists+in+New+Zealand",
    "summary": "Analysing national PHARMAC and ODOB prescribing records from 2014 to 2019, this study found that oral medications accounted for 3.0% of all optometrist prescriptions (4,314 scripts, rising to 3.9% in 2019), with 53% of prescribing optometrists issuing at least one oral script. The findings illustrate steady, responsible uptake of oral prescribing to support timely primary eye care.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "oral medications",
      "prescribing",
      "New Zealand",
      "eye care"
    ]
  },
  {
    "id": "26",
    "title": "The effect of cellphone position on driving and gaze behaviour",
    "authors": [
      "Philip RK Turnbull",
      "Safal Khanal",
      "Steven C Dakin"
    ],
    "year": 2021,
    "journal": "Scientific reports",
    "volume": "11(1)",
    "pages": "7692",
    "doi": "10.1038/s41598-021-87120-2",
    "url": "https://scholar.google.com/scholar?q=The+effect+of+cellphone+position+on+driving+and+gaze+behaviour",
    "summary": "Using a virtual reality driving simulator with integrated eye tracking, this study compared driving performance and gaze behaviour with a cellphone positioned on the windscreen versus in the lap. Drivers looked at the phone more frequently when mounted on the windscreen and drove more cautiously—checking the speedometer more often and delaying phone glances—when it was in their lap, although any phone presence reduced time spent looking at the road ahead.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "driving",
      "cellphone",
      "gaze behavior",
      "distraction",
      "road safety"
    ]
  },
  {
    "id": "27",
    "title": "The mental wellbeing of optometry and pharmacy students in New Zealand during COVID-19",
    "authors": [
      "Philip RK Turnbull",
      "Lynne Petersen",
      "Andrew V Collins"
    ],
    "year": 2021,
    "journal": "Journal of University Teaching and Learning Practice",
    "volume": "18(8)",
    "pages": "1-15",
    "doi": "10.53761/1.18.8.12",
    "url": "https://scholar.google.com/scholar?q=The+mental+wellbeing+of+optometry+and+pharmacy+students+in+New+Zealand+during+COVID-19",
    "summary": "Surveying University of Auckland optometry and pharmacy undergraduates in 2019 and 2020, this study found high baseline rates of anxiety and depression driven primarily by academic stress. Notably, student anxiety decreased following the 2020 COVID-19 lockdown, suggesting that temporary relief from clinical demands and flexible online teaching and assessment approaches can help reduce student distress.",
    "type": "journal",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "mental wellbeing",
      "COVID-19",
      "optometry students",
      "pharmacy students",
      "New Zealand"
    ]
  },
  {
    "id": "28",
    "title": "A hard pill to swallow: oral medication prescribing rights for optometrists",
    "authors": [
      "Rhiannon Bowman"
    ],
    "year": 2021,
    "journal": "Insight News",
    "url": "https://www.insightnews.com.au/a-hard-pill-to-swallow-oral-medication-prescribing-rights-for-optometrists/",
    "summary": "Featured in Insight News (by Rhiannon Bowman), this industry article examines the debate over expanding oral medication prescribing rights for optometrists in Australia and New Zealand, drawing on Turnbull and Craig's national New Zealand prescribing data.",
    "type": "media",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "prescribing rights",
      "oral medications",
      "healthcare policy",
      "optometrists"
    ]
  },
  {
    "id": "80",
    "title": "Therapeutic prescriptions and optometrists in New Zealand",
    "authors": [
      "Philip Turnbull"
    ],
    "year": 2021,
    "journal": "Optometry Connection",
    "summary": "Published in Optometry Connection (November 2021), this clinical feature reviews the evolution of optometric prescribing rights in Aotearoa New Zealand from designated prescriber status in 2005 to authorised prescriber status in 2014, highlighting safe clinical uptake and prescribing trends.",
    "type": "media",
    "themes": [
      "Optometry Practice & Workforce",
      "Public Health & Equity"
    ],
    "keywords": [
      "optometry",
      "therapeutic prescribing",
      "scope of practice",
      "Aotearoa New Zealand",
      "Medicines Act"
    ]
  },
  {
    "id": "29",
    "title": "Global‑flash mfERG responses to local differences in spherical and astigmatic defocus across the human retina",
    "authors": [
      "Philip RK Turnbull",
      "Lucy K Goodman",
      "John R Phillips"
    ],
    "year": 2020,
    "journal": "Ophthalmic and Physiological Optics",
    "volume": "40(1)",
    "pages": "24-34",
    "doi": "10.1111/opo.12656",
    "url": "https://scholar.google.com/scholar?q=Global%E2%80%90flash+mfERG+responses+to+local+differences+in+spherical+and+astigmatic+defocus+across+the+human+retina",
    "summary": "This study mapped human global-flash multifocal ERG responses to spatially varying optical blur across the retina, demonstrating clear sign-dependent sensitivity to local spherical defocus (larger amplitudes with hyperopic defocus) but no measurable effect of astigmatic defocus or latency changes. These findings help refine optical designs for myopia-control lenses.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "mfERG",
      "defocus",
      "astigmatism",
      "retina",
      "vision correction"
    ]
  },
  {
    "id": "30",
    "title": "The effect of simulated visual field loss on optokinetic nystagmus",
    "authors": [
      "Soheil M Doustkouhi",
      "Philip RK Turnbull",
      "Steven C Dakin"
    ],
    "year": 2020,
    "journal": "Translational Vision Science & Technology",
    "volume": "9(3)",
    "pages": "25-25",
    "doi": "10.1167/tvst.9.3.25",
    "url": "https://scholar.google.com/scholar?q=The+effect+of+simulated+visual+field+loss+on+optokinetic+nystagmus",
    "summary": "This study demonstrated that peripheral vision loss significantly impairs the OKN response, establishing OKN as a potential objective screen for visual field defects. It provides a physiological basis for using involuntary eye movements to monitor progressive vision loss.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Retina, Choroid & Electrophysiology",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "optokinetic nystagmus",
      "visual field loss",
      "eye movements",
      "vision",
      "OKN"
    ]
  },
  {
    "id": "31",
    "title": "Additive effect of atropine eye drops and short-term retinal defocus on choroidal thickness in children with myopia",
    "authors": [
      "Samuel T-H Chiang",
      "Philip RK Turnbull",
      "John R Phillips"
    ],
    "year": 2020,
    "journal": "Scientific reports",
    "volume": "10(1)",
    "pages": "18310",
    "doi": "10.1038/s41598-020-75342-9",
    "url": "https://scholar.google.com/scholar?q=Additive+effect+of+atropine+eye+drops+and+short-term+retinal+defocus+on+choroidal+thickness+in+children+with+myopia",
    "summary": "In 20 myopic children followed over six months, daily 0.3% atropine thickened the choroid (+21 µm), short-term myopic defocus produced an additive further thickening (+13 µm), and atropine abolished choroidal thinning induced by hyperopic defocus. These findings provide a physiological rationale for combining pharmacological and optical myopia-control therapies.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Ocular Imaging & Diagnostics",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "myopia",
      "atropine",
      "choroidal thickness",
      "retinal defocus",
      "children"
    ]
  },
  {
    "id": "32",
    "title": "The effect of refractive error on optokinetic nystagmus",
    "authors": [
      "Soheil M Doustkouhi",
      "Philip RK Turnbull",
      "Steven C Dakin"
    ],
    "year": 2020,
    "journal": "Scientific Reports",
    "volume": "10(1)",
    "pages": "20062",
    "doi": "10.1038/s41598-020-76865-x",
    "url": "https://scholar.google.com/scholar?q=The+effect+of+refractive+error+on+optokinetic+nystagmus",
    "summary": "This research showed that uncorrected refractive errors significantly degrade the precision of the OKN response. It highlights OKN analysis as a viable objective measure of visual clarity for paediatric or non-verbal populations.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Myopia & Refractive Error",
      "Ocular Imaging & Diagnostics",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "optokinetic nystagmus",
      "refractive error",
      "vision",
      "oculomotor",
      "eye movements"
    ]
  },
  {
    "id": "33",
    "title": "Repeatability of arterial spin labeling MRI in measuring blood perfusion in the human eye",
    "authors": [
      "Safal Khanal",
      "Philip RK Turnbull",
      "Ehsan Vaghefi",
      "John R Phillips"
    ],
    "year": 2019,
    "journal": "Journal of Magnetic Resonance Imaging",
    "volume": "49(4)",
    "pages": "966-974",
    "doi": "10.1002/jmri.26323",
    "url": "https://scholar.google.com/scholar?q=Repeatability+of+arterial+spin+labeling+MRI+in+measuring+blood+perfusion+in+the+human+eye",
    "summary": "This study validated ASL-MRI as a consistent, non-invasive method for quantifying choroidal blood flow in humans. It enables the use of functional MRI in longitudinal studies of ocular health and refractive development.",
    "type": "journal",
    "themes": [
      "Myopia & Refractive Error",
      "Ocular Imaging & Diagnostics",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "Arterial Spin Labeling",
      "MRI",
      "Eye",
      "Perfusion",
      "Repeatability"
    ]
  },
  {
    "id": "34",
    "title": "The effect of atropine on human global flash mfERG responses to retinal defocus",
    "authors": [
      "Safal Khanal",
      "Philip RK Turnbull",
      "Nicholas Lee",
      "John R Phillips"
    ],
    "year": 2019,
    "journal": "Investigative ophthalmology & visual science",
    "volume": "60(1)",
    "pages": "218-225",
    "doi": "10.1167/iovs.18-24600",
    "url": "https://scholar.google.com/scholar?q=The+effect+of+atropine+on+human+global+flash+mfERG+responses+to+retinal+defocus",
    "summary": "In 19 young adults, topical 0.1% atropine had no effect on central (0°–6°) retinal responses but increased peripheral (6°–24°) inner-retinal (induced component) global-flash mfERG amplitudes by 15.5% specifically under myopic defocus. This supports a direct, sign-dependent retinal mechanism for atropine's anti-myopia effect independent of accommodation.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "atropine",
      "mfERG",
      "retinal defocus",
      "accommodation",
      "electrophysiology"
    ]
  },
  {
    "id": "35",
    "title": "Randomised trial of the clinical utility of an eyelid massage device for the management of meibomian gland dysfunction",
    "authors": [
      "Michael TM Wang",
      "Jasmine Feng",
      "Joyce Wong",
      "Philip R Turnbull",
      "Jennifer P Craig"
    ],
    "year": 2019,
    "journal": "Contact Lens and Anterior Eye",
    "volume": "42(6)",
    "pages": "620-624",
    "doi": "10.1016/j.clae.2019.07.008",
    "url": "https://scholar.google.com/scholar?q=Randomised+trial+of+the+clinical+utility+of+an+eyelid+massage+device+for+the+management+of+meibomian+gland+dysfunction",
    "summary": "This randomised trial evaluated a handheld silicone eyelid massage device (EyePeace) as an adjunct to warm compress therapy for MGD over two weeks compared with conventional manual lid massage. While device massage produced a marginally greater improvement in lipid layer grade (<1 grade), the difference was not clinically significant and no cumulative or between-group differences in tear film stability were observed.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "Meibomian Gland Dysfunction",
      "MGD",
      "Eyelid Massage",
      "Dry Eye",
      "Clinical Trial"
    ]
  },
  {
    "id": "40",
    "title": "Effect of virtual reality headset wear on the tear film: A randomised crossover study",
    "authors": [
      "Philip RK Turnbull",
      "Joyce Wong",
      "Jasmine Feng",
      "Michael TM Wang",
      "Jennifer P Craig"
    ],
    "year": 2019,
    "journal": "Contact Lens and Anterior Eye",
    "volume": "42(6)",
    "pages": "640-645",
    "doi": "10.1016/j.clae.2019.08.003",
    "url": "https://scholar.google.com/scholar?q=Effect+of+virtual+reality+headset+wear+on+the+tear+film%3A+A+randomised+crossover+study",
    "summary": "In this randomised crossover trial of 20 computer operators, 40 minutes of virtual reality headset wear modestly warmed the eyelids and cornea and produced clinically significant improvements in tear film lipid layer grade and non-invasive tear breakup time compared with a conventional desktop display. The findings suggest enclosed VR headsets may offer short-term tear film benefits rather than worsening dry eye.",
    "type": "journal",
    "themes": [
      "Ocular Imaging & Diagnostics",
      "Ocular Surface & Dry Eye",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "virtual reality",
      "tear film",
      "dry eye",
      "VR headset",
      "ocular surface"
    ]
  },
  {
    "id": "42",
    "title": "Comparison of treatment effect across varying severities of meibomian gland dropout",
    "authors": [
      "Philip RK Turnbull",
      "Stuti L Misra",
      "Jennifer P Craig"
    ],
    "year": 2018,
    "journal": "Contact Lens and Anterior Eye",
    "volume": "41(1)",
    "pages": "88-92",
    "doi": "10.1016/j.clae.2017.09.004",
    "url": "https://scholar.google.com/scholar?q=Comparison+of+treatment+effect+across+varying+severities+of+meibomian+gland+dropout",
    "summary": "This randomised study of 81 participants compared a latent heat device, liposomal spray, and heated warm compress across varying severities of meibomian gland dropout. All three treatments improved non-invasive tear breakup time and lipid layer grade regardless of symptom severity or extent of gland loss, supporting active treatment even in pronounced MGD.",
    "type": "journal",
    "themes": [
      "Ocular Imaging & Diagnostics",
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "meibomian gland dysfunction",
      "MGD",
      "meibomian gland dropout",
      "treatment effect",
      "anterior eye"
    ]
  },
  {
    "id": "43",
    "title": "Comparing the in vitro effects of MGO™ Manuka honey and tea tree oil on ocular Demodex viability",
    "authors": [
      "Katie Frame",
      "Isabella MY Cheung",
      "Michael TM Wang",
      "Philip R Turnbull",
      "Grant A Watters",
      "Jennifer P Craig"
    ],
    "year": 2018,
    "journal": "Contact Lens and Anterior Eye",
    "volume": "41(6)",
    "pages": "527-530",
    "doi": "10.1016/j.clae.2018.06.006",
    "url": "https://scholar.google.com/scholar?q=Comparing+the+in+vitro+effects+of+MGO%E2%84%A2+Manuka+honey+and+tea+tree+oil+on+ocular+Demodex+viability",
    "summary": "This in vitro viability study compared MGO™ Manuka honey, cyclodextrin-complexed Manuka honey, and tea tree oil against ocular Demodex mites. Uncomplexed Manuka honey did not significantly reduce Demodex survival, whereas cyclodextrin-complexed Manuka honey reduced mite viability comparably to 50% tea tree oil, supporting targeted natural formulations for Demodex blepharitis.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye"
    ],
    "keywords": [
      "Demodex",
      "Manuka honey",
      "Tea tree oil",
      "ocular surface",
      "in vitro"
    ]
  },
  {
    "id": "76",
    "title": "Atropine – Efficacy & Possible Mechanisms for Myopia Control",
    "authors": [
      "Philip Turnbull",
      "Safal Khanal"
    ],
    "year": 2017,
    "journal": "mivision",
    "url": "https://mivision.com.au/2017/11/atropine-efficacy-possible-mechanisms-for-myopia-control/",
    "summary": "This article reviews evidence available in 2017 on atropine for myopia control, including concentration-dependent side effects and potential benefits of combining atropine with optical treatments. It discusses proposed retinal mechanisms while highlighting uncertainty about how atropine slows eye growth.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Optometry Practice & Workforce",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "myopia",
      "myopia control",
      "atropine",
      "retinal defocus",
      "eye growth"
    ]
  },
  {
    "id": "77",
    "title": "Eyevolution: Looking Beyond Short-Sightedness",
    "authors": [
      "Philip Turnbull",
      "Lucy Goodman",
      "EJ Goodman"
    ],
    "year": 2017,
    "summary": "This work considers short-sightedness within the broader study of vision and eye development.",
    "type": "media",
    "themes": [
      "Myopia & Refractive Error",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "myopia",
      "vision",
      "eye development"
    ]
  },
  {
    "id": "46",
    "title": "Ocular surface microbiome in meibomian gland dysfunction",
    "authors": [
      "Grant A Watters",
      "Philip R Turnbull",
      "Simon Swift",
      "Alex Petty",
      "Jennifer P Craig"
    ],
    "year": 2017,
    "journal": "Clinical & Experimental Ophthalmology",
    "volume": "45(2)",
    "pages": "105-111",
    "doi": "10.1111/ceo.12810",
    "url": "https://scholar.google.com/scholar?q=Ocular+surface+microbiome+in+meibomian+gland+dysfunction",
    "summary": "This cross-sectional study of 157 Auckland residents characterised the lid-margin bacterial microbiome across normal, mild, and moderate-to-severe MGD. Cultured bacterial species in MGD closely matched those of healthy controls, with modest differences relative to overseas cohorts supporting climatic and geographic variation in the ocular surface microbiome.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Public Health & Equity"
    ],
    "keywords": [
      "meibomian gland dysfunction",
      "ocular surface microbiome",
      "dry eye disease",
      "microbial communities",
      "ophthalmology"
    ]
  },
  {
    "id": "47",
    "title": "Origins of Pupillary Hippus in the Autonomic Nervous System",
    "authors": [
      "Philip RK Turnbull",
      "Nouzar Irani",
      "Nicky Lim",
      "John R Phillips"
    ],
    "year": 2017,
    "journal": "Investigative Ophthalmology & Visual Science",
    "volume": "58(1)",
    "pages": "197-203",
    "doi": "10.1167/iovs.16-20785",
    "url": "https://scholar.google.com/scholar?q=Origins+of+Pupillary+Hippus+in+the+Autonomic+Nervous+System",
    "summary": "This research established that rhythmic pupil oscillations (hippus) are primarily driven by the parasympathetic nervous system. It identifies pupil dynamics as a potential biomarker for neurological and autonomic health.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics"
    ],
    "keywords": [
      "Pupillary Hippus",
      "Autonomic Nervous System",
      "Pupil Dynamics",
      "Neurology",
      "Ophthalmology"
    ]
  },
  {
    "id": "48",
    "title": "Ocular effects of virtual reality headset wear in young adults",
    "authors": [
      "Philip RK Turnbull",
      "John R Phillips"
    ],
    "year": 2017,
    "journal": "Scientific reports",
    "volume": "7(1)",
    "pages": "16172",
    "doi": "10.1038/s41598-017-16320-6",
    "url": "https://scholar.google.com/scholar?q=Ocular+effects+of+virtual+reality+headset+wear+in+young+adults",
    "summary": "Comparing 40-minute indoor and outdoor exposures in real and virtual environments, this study found no short-term adverse effects of VR headset wear on binocular posture, accommodation, gaze stability, or stereopsis. VR use induced transient choroidal thickening (~10 µm), suggesting that despite close screen distances, VR headsets may not act as a myopiagenic stimulus.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Myopia & Refractive Error",
      "Ocular Imaging & Diagnostics",
      "Retina, Choroid & Electrophysiology",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "Virtual Reality",
      "Ocular Effects",
      "Eye Strain",
      "Young Adults",
      "Binocular Vision"
    ]
  },
  {
    "id": "49",
    "title": "Myopia control with soft contact lenses",
    "authors": [
      "Nicola Anstice",
      "Philip Turnbull",
      "Andrew Collins",
      "John Phillips"
    ],
    "year": 2017,
    "journal": "mivision",
    "url": "https://www.mieducation.com/pages/myopia-control-with-soft-contact-lenses",
    "summary": "This mivision clinical education article reviews soft contact lens strategies for paediatric myopia control, examining peripheral retinal defocus mechanisms, dual-focus and multifocal lens designs, pupil-size considerations, and visual performance alongside orthokeratology and atropine.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "myopia",
      "soft contact lenses",
      "myopia control",
      "nearsightedness",
      "eye care"
    ]
  },
  {
    "id": "50",
    "title": "Vision in virtual reality",
    "authors": [
      "Philip Turnbull"
    ],
    "year": 2017,
    "url": "https://scholar.google.com/scholar?q=Vision+in+virtual+reality",
    "summary": "A theoretical exploration of the intersection between VR hardware and human visual perception, focusing on the accommodative-convergence mismatch.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Myopia & Refractive Error",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "virtual reality",
      "vision",
      "perception",
      "human factors",
      "VR"
    ]
  },
  {
    "id": "55",
    "title": "Similar contrast sensitivity functions measured using psychophysics and optokinetic nystagmus",
    "authors": [
      "Steven C Dakin",
      "Philip RK Turnbull"
    ],
    "year": 2016,
    "journal": "Scientific reports",
    "volume": "6(1)",
    "pages": "34514",
    "doi": "10.1038/srep34514",
    "url": "https://scholar.google.com/scholar?q=Similar+contrast+sensitivity+functions+measured+using+psychophysics+and+optokinetic+nystagmus",
    "summary": "This study proved that involuntary OKN responses can accurately measure contrast sensitivity. It provides a pathway for objective vision testing in populations that cannot provide verbal feedback.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Public Health & Equity",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "contrast sensitivity",
      "psychophysics",
      "optokinetic nystagmus",
      "vision",
      "neural processing"
    ]
  },
  {
    "id": "56",
    "title": "Similar estimates of contrast sensitivity and acuity from psychophysics and automated analysis of optokinetic nystagmus",
    "authors": [
      "Steven Dakin",
      "Philip Turnbull"
    ],
    "year": 2016,
    "journal": "Journal of Vision",
    "volume": "16(12)",
    "pages": "1331-1331",
    "doi": "10.1167/16.12.1331",
    "url": "https://scholar.google.com/scholar?q=Similar+estimates+of+contrast+sensitivity+and+acuity+from+psychophysics+and+automated+analysis+of+optokinetic+nystagmus",
    "summary": "This study validated an automated pipeline for measuring visual acuity using involuntary eye movements.",
    "type": "journal",
    "themes": [
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "contrast sensitivity",
      "visual acuity",
      "optokinetic nystagmus",
      "psychophysics",
      "vision"
    ]
  },
  {
    "id": "57",
    "title": "Contact lens methods for clinical myopia control",
    "authors": [
      "Philip Raey Kidd Turnbull",
      "Oliver James Munro",
      "John Robert Phillips"
    ],
    "year": 2016,
    "journal": "Optometry and Vision Science",
    "volume": "93(9)",
    "pages": "1120-1126",
    "doi": "10.1097/opx.0000000000000957",
    "url": "https://scholar.google.com/scholar?q=Contact+lens+methods+for+clinical+myopia+control",
    "summary": "This real-world clinical case series evaluated 110 patients attending the University of Auckland Myopia Control Clinic between 2010 and 2014. Both orthokeratology and dual-focus soft contact lenses significantly reduced annualised myopia progression (from roughly -1.16 D/yr to -0.10 D/yr) with comparable efficacy and low adverse event rates, supporting active clinical myopia management.",
    "type": "journal",
    "themes": [
      "Contact Lenses & Myopia Control",
      "Myopia & Refractive Error",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "myopia control",
      "contact lenses",
      "orthokeratology",
      "multifocal lenses",
      "myopia management"
    ]
  },
  {
    "id": "58",
    "title": "Face fashion market hots up with arrival of new optical chain from Australia",
    "authors": [
      "Philip Turnbull"
    ],
    "year": 2016,
    "url": "https://scholar.google.com/scholar?q=Face+fashion+market+hots+up+with+arrival+of+new+optical+chain+from+Australia",
    "summary": "Media commentary examining competitive shifts in New Zealand's optical retail landscape following the arrival of a new Australian optical chain.",
    "type": "media",
    "themes": [
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "face fashion",
      "optical chain",
      "market competition",
      "Australia",
      "retail"
    ]
  },
  {
    "id": "59",
    "title": "Prospective Trial of Intense Pulsed Light for the Treatment of Meibomian Gland Dysfunction",
    "authors": [
      "Jennifer P Craig",
      "Yen-Heng Chen",
      "Philip RK Turnbull"
    ],
    "year": 2015,
    "journal": "Investigative ophthalmology & visual science",
    "volume": "56(3)",
    "pages": "1965-1970",
    "doi": "10.1167/iovs.14-15764",
    "url": "https://scholar.google.com/scholar?q=Prospective+Trial+of+Intense+Pulsed+Light+for+the+Treatment+of+Meibomian+Gland+Dysfunction",
    "summary": "This prospective, double-masked, placebo-controlled, paired-eye trial of 28 participants with MGD evaluated three periocular intense pulsed light (IPL) sessions over 45 days. Treated eyes showed significant improvements in tear film lipid layer grade (82% improving by at least one grade), non-invasive tear breakup time, and dry eye symptom scores compared with placebo control eyes.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "Intense Pulsed Light",
      "Meibomian Gland Dysfunction",
      "IPL",
      "MGD",
      "Dry Eye"
    ]
  },
  {
    "id": "61",
    "title": "Visually guided eye growth in the squid",
    "authors": [
      "Philip RK Turnbull",
      "Simon Backhouse",
      "John R Phillips"
    ],
    "year": 2015,
    "journal": "Current Biology",
    "volume": "25(18)",
    "pages": "R791-R792",
    "doi": "10.1016/j.cub.2015.07.073",
    "url": "https://scholar.google.com/scholar?q=Visually+guided+eye+growth+in+the+squid",
    "summary": "Exploiting longitudinal chromatic aberration by rearing squid in orange versus blue light, this study showed that eyes grew longer and more myopic in orange light and reversed within days when illumination was switched. Demonstrating visually guided emmetropisation in an invertebrate with a photoreceptor-only retina reveals that optical feedback control of eye growth does not require complex vertebrate retinal circuitry.",
    "type": "journal",
    "themes": [
      "Myopia & Refractive Error",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "squid",
      "eye growth",
      "vision",
      "development",
      "cephalopod"
    ]
  },
  {
    "id": "63",
    "title": "Prospective evaluation of intense pulsed light (IPL) therapy for meibomian gland dysfunction (MGD)",
    "authors": [
      "JP Craig",
      "PR Turnbull",
      "A Chen"
    ],
    "year": 2014,
    "journal": "Acta Ophthalmologica",
    "volume": "92",
    "doi": "10.1111/j.1755-3768.2014.4452.x",
    "url": "https://scholar.google.com/scholar?q=Prospective+evaluation+of+intense+pulsed+light+%28IPL%29+therapy+for+meibomian+gland+dysfunction+%28MGD%29",
    "summary": "Early clinical data supporting the use of IPL for treating evaporative dry eye.",
    "type": "journal",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Vision Technology, VR & AI"
    ],
    "keywords": [
      "Intense Pulsed Light",
      "IPL",
      "Meibomian Gland Dysfunction",
      "MGD",
      "Dry Eye"
    ]
  },
  {
    "id": "65",
    "title": "Emmetropisation in the camera-type eye of the squid",
    "authors": [
      "Philip Turnbull"
    ],
    "year": 2014,
    "journal": "ResearchSpace@ Auckland",
    "url": "https://scholar.google.com/scholar?q=Emmetropisation+in+the+camera-type+eye+of+the+squid",
    "summary": "Doctoral research establishing the squid as a model for studying the biological mechanisms of refractive error.",
    "type": "report",
    "themes": [
      "Myopia & Refractive Error",
      "Retina, Choroid & Electrophysiology"
    ],
    "keywords": [
      "Emmetropisation",
      "Squid Eye",
      "Camera-type Eye",
      "Refractive Error",
      "Cephalopod Vision"
    ]
  },
  {
    "id": "81",
    "title": "Curious Caruncle Cyst",
    "authors": [
      "Philip Turnbull",
      "Penny McAllum"
    ],
    "year": 2011,
    "journal": "New Zealand Optics",
    "summary": "A joint optometry and ophthalmology case report published in New Zealand Optics (May 2011) describing a benign caruncular lesion containing crystalline deposits, discussing clinical differentiation of anterior ocular surface lesions and management considerations.",
    "type": "media",
    "themes": [
      "Ocular Surface & Dry Eye",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "caruncle",
      "cyst",
      "ocular surface",
      "case report",
      "optometry",
      "New Zealand Optics"
    ]
  },
  {
    "id": "66",
    "title": "Short‑and long‑term vertical diplopia secondary to blunt trauma",
    "authors": [
      "Philip RK Turnbull",
      "Algis J Vingrys",
      "Michael Kalloniatis"
    ],
    "year": 2007,
    "journal": "Clinical and Experimental Optometry",
    "volume": "90(6)",
    "pages": "457-462",
    "doi": "10.1111/j.1444-0938.2007.00179.x",
    "url": "https://scholar.google.com/scholar?q=Short%E2%80%90and+long%E2%80%90term+vertical+diplopia+secondary+to+blunt+trauma",
    "summary": "This case report documents the short- and long-term clinical findings of a patient who sustained an orbital floor blow-out fracture following blunt trauma to the globe, tracked immediately post-injury, after surgery, and nearly a decade later. It highlights persistent ocular motility considerations and the differential diagnosis of vertical diplopia in optometric practice.",
    "type": "journal",
    "themes": [
      "Brain Injury & Neurology",
      "Eye Movements & Oculomotor",
      "Ocular Imaging & Diagnostics",
      "Optometry Practice & Workforce"
    ],
    "keywords": [
      "vertical diplopia",
      "blunt trauma",
      "double vision",
      "eye injury",
      "optometry"
    ]
  }
];
