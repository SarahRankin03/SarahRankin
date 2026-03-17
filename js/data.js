/**
 * New Brunswick career sectors and experiential learning data
 */

const NB_CAREER_DATA = {
    sectors: {
        "technology": {
            name: "Technology & Cybersecurity",
            description: "New Brunswick is a growing tech hub, especially in Fredericton and Moncton, with companies in cybersecurity, software development, and IT services.",
            careers: [
                "Software Developer",
                "Cybersecurity Analyst",
                "Data Analyst",
                "IT Support Specialist",
                "Network Administrator",
                "UX/UI Designer",
                "Game Developer"
            ],
            employers: ["IBM", "Siemens", "Introhive", "Sonrai Security", "Cisco", "Q1 Labs", "Mariner", "Akiri"],
            skills: ["Problem solving", "Coding", "Critical thinking", "Collaboration", "Communication", "Data literacy"],
            connections: {
                "math": "Algorithms, data analysis, logic, statistics",
                "science": "Scientific computing, data collection, experimentation",
                "english": "Technical writing, communication, UX writing",
                "social_studies": "Digital citizenship, ethics in technology, global connectivity",
                "art": "UX/UI design, digital media, game art",
                "french": "Bilingual tech support, translation technology"
            }
        },
        "healthcare": {
            name: "Healthcare & Life Sciences",
            description: "Healthcare is one of New Brunswick's largest employers, with hospitals, research centres, and a growing need for professionals across the province.",
            careers: [
                "Registered Nurse",
                "Paramedic",
                "Lab Technician",
                "Pharmacist",
                "Mental Health Counsellor",
                "Personal Support Worker",
                "Physiotherapist",
                "Medical Researcher"
            ],
            employers: ["Horizon Health Network", "Vitalité Health Network", "NB Heart Centre", "Ambulance NB"],
            skills: ["Empathy", "Critical thinking", "Communication", "Attention to detail", "Teamwork", "Problem solving"],
            connections: {
                "math": "Dosage calculations, data analysis, health statistics",
                "science": "Biology, chemistry, anatomy, lab skills",
                "english": "Patient communication, medical documentation, health literacy",
                "social_studies": "Public health policy, social determinants of health, ethics",
                "art": "Art therapy, health communication design",
                "french": "Bilingual patient care, francophone health services",
                "physical_education": "Kinesiology, rehabilitation, wellness promotion"
            }
        },
        "trades": {
            name: "Skilled Trades & Construction",
            description: "New Brunswick has strong demand for skilled tradespeople. The province offers apprenticeship programs and ongoing infrastructure projects.",
            careers: [
                "Electrician",
                "Plumber",
                "Carpenter",
                "Welder",
                "Heavy Equipment Operator",
                "HVAC Technician",
                "Millwright",
                "Automotive Technician"
            ],
            employers: ["Irving", "Maricor", "Bird Construction", "EllisDon", "Local contractors"],
            skills: ["Hands-on problem solving", "Math application", "Blueprint reading", "Safety awareness", "Precision", "Teamwork"],
            connections: {
                "math": "Measurement, geometry, estimation, budgeting",
                "science": "Physics, electricity, materials science, thermodynamics",
                "english": "Safety documentation, workplace communication, contracts",
                "social_studies": "Labour history, economics, community development",
                "art": "Design, drafting, spatial reasoning",
                "physical_education": "Physical fitness, safety, ergonomics"
            }
        },
        "natural_resources": {
            name: "Natural Resources & Environment",
            description: "Forestry, fishing, mining, and agriculture are foundational to NB's economy. Environmental stewardship and sustainability are growing priorities.",
            careers: [
                "Forester",
                "Fish & Wildlife Biologist",
                "Environmental Technician",
                "Farmer / Agricultural Technologist",
                "Aquaculture Technician",
                "Conservation Officer",
                "Geologist",
                "Marine Biologist"
            ],
            employers: ["J.D. Irving", "Cooke Aquaculture", "NB Department of Natural Resources", "Atlantic Salmon Federation", "Potash Corporation"],
            skills: ["Observation", "Data collection", "Environmental awareness", "Problem solving", "Outdoor skills", "Scientific thinking"],
            connections: {
                "math": "Data analysis, measurement, resource management calculations",
                "science": "Ecology, biology, chemistry, earth science, climate",
                "english": "Environmental reports, persuasive writing, research",
                "social_studies": "Indigenous land stewardship, resource economics, geography, sustainability",
                "art": "Nature illustration, environmental communication, photography",
                "french": "Bilingual conservation programs, francophone communities"
            }
        },
        "energy": {
            name: "Energy & Utilities",
            description: "NB has a diverse energy sector including nuclear (Point Lepreau), hydro, wind, and the growing small modular reactor (SMR) industry.",
            careers: [
                "Power Engineer",
                "Nuclear Technician",
                "Wind Turbine Technician",
                "Electrical Engineer",
                "Energy Auditor",
                "Solar Panel Installer",
                "Linesperson"
            ],
            employers: ["NB Power", "Point Lepreau Nuclear", "Natural Forces", "Vestas", "ARC Clean Technology"],
            skills: ["Technical aptitude", "Safety consciousness", "Math", "Problem solving", "Attention to detail"],
            connections: {
                "math": "Energy calculations, electrical formulas, statistics",
                "science": "Physics, nuclear science, renewable energy, chemistry",
                "english": "Technical reports, safety communication",
                "social_studies": "Energy policy, climate action, economics, community impact",
                "art": "Infographic design, public awareness campaigns"
            }
        },
        "tourism_culture": {
            name: "Tourism, Hospitality & Culture",
            description: "Tourism is vital to NB's economy, featuring the Bay of Fundy, Acadian culture, and vibrant arts communities.",
            careers: [
                "Tourism Operator",
                "Chef / Culinary Professional",
                "Event Planner",
                "Hotel Manager",
                "Museum Curator",
                "Outdoor Adventure Guide",
                "Performing Artist",
                "Cultural Interpreter"
            ],
            employers: ["Parks Canada (Fundy, Kouchibouguac)", "Kingsbrae Garden", "Delta Hotels", "Pays de la Sagouine", "NB Tourism"],
            skills: ["Communication", "Creativity", "Cultural awareness", "Customer service", "Organization", "Language skills"],
            connections: {
                "math": "Budgeting, pricing, event planning logistics",
                "science": "Food science, ecology (eco-tourism), marine biology",
                "english": "Storytelling, marketing copy, reviews, communication",
                "social_studies": "Acadian history, Indigenous culture, geography, economics",
                "art": "Visual arts, performing arts, culinary arts, design",
                "french": "Bilingual tourism, Acadian cultural heritage",
                "physical_education": "Outdoor recreation, adventure tourism, wellness"
            }
        },
        "business_government": {
            name: "Business, Government & Public Service",
            description: "As the provincial capital, Fredericton hosts many government roles. NB also has a strong entrepreneurial ecosystem and bilingual service sector.",
            careers: [
                "Public Administrator",
                "Entrepreneur / Small Business Owner",
                "Accountant",
                "Human Resources Specialist",
                "Social Worker",
                "Policy Analyst",
                "Marketing Specialist",
                "Translator / Interpreter"
            ],
            employers: ["Government of New Brunswick", "Opportunities NB", "Credit Unions", "BDC", "Local businesses"],
            skills: ["Communication", "Leadership", "Analytical thinking", "Organization", "Bilingualism", "Collaboration"],
            connections: {
                "math": "Accounting, statistics, financial literacy, budgeting",
                "science": "Research methodology, evidence-based policy",
                "english": "Professional writing, public speaking, media literacy",
                "social_studies": "Government, civics, economics, law, Indigenous governance",
                "art": "Marketing design, branding, communications",
                "french": "Bilingual services, francophone governance, translation"
            }
        },
        "manufacturing": {
            name: "Advanced Manufacturing & Transportation",
            description: "NB has a strong manufacturing sector, including food processing, pulp and paper, and the Port of Saint John.",
            careers: [
                "Industrial Mechanic",
                "Quality Control Technician",
                "Logistics Coordinator",
                "Process Engineer",
                "Food Processing Technician",
                "Truck Driver / Transport",
                "Supply Chain Manager"
            ],
            employers: ["Irving (Pulp & Paper, Oil)", "McCains Foods", "Ganong", "Port of Saint John", "Covered Bridge Chips"],
            skills: ["Technical skills", "Quality awareness", "Math", "Teamwork", "Time management", "Safety"],
            connections: {
                "math": "Measurement, quality metrics, efficiency calculations",
                "science": "Chemistry, food science, engineering principles, materials",
                "english": "Safety protocols, technical writing, workplace communication",
                "social_studies": "Economics, trade, globalization, labour",
                "art": "Packaging design, product design"
            }
        }
    }
};

const SUBJECT_AREAS = [
    { id: "math", label: "Mathematics" },
    { id: "science", label: "Science" },
    { id: "english", label: "English Language Arts" },
    { id: "social_studies", label: "Social Studies" },
    { id: "french", label: "French / FSL" },
    { id: "art", label: "Visual & Performing Arts" },
    { id: "physical_education", label: "Physical Education & Health" },
    { id: "technology_ed", label: "Technology Education" },
    { id: "other", label: "Other / Cross-Curricular" }
];

const GRADE_LEVELS = [
    { id: "k_2", label: "K\u20132 (Early Elementary)" },
    { id: "3_5", label: "3\u20135 (Upper Elementary)" },
    { id: "6_8", label: "6\u20138 (Middle School)" },
    { id: "9_10", label: "9\u201310 (Early High School)" },
    { id: "11_12", label: "11\u201312 (Senior High School)" }
];

const EXPERIENTIAL_APPROACHES = [
    {
        id: "project_based",
        name: "Project-Based Learning",
        short: "Students work on a real-world project over time, producing a tangible product or solution.",
        description: "Students investigate and respond to an authentic, engaging, and complex problem or challenge. They produce a public product that addresses the problem.",
        steps: [
            "Introduce a driving question connected to the real-world problem",
            "Students research the topic and explore NB career connections",
            "Teams plan and develop their project/solution",
            "Students create, test, and refine their product",
            "Public presentation or showcase of final work",
            "Reflection on learning and career connections"
        ],
        suitableFor: ["k_2", "3_5", "6_8", "9_10", "11_12"]
    },
    {
        id: "service_learning",
        name: "Service Learning",
        short: "Students apply skills by serving a real community need in New Brunswick.",
        description: "Students learn through active participation in organized service experiences that meet actual community needs. This connects academic learning to civic responsibility.",
        steps: [
            "Identify a community need in your local NB area",
            "Connect the need to curriculum learning goals",
            "Plan the service project with students",
            "Execute the service while documenting learning",
            "Reflect on the experience and its impact",
            "Celebrate and share results with the community"
        ],
        suitableFor: ["3_5", "6_8", "9_10", "11_12"]
    },
    {
        id: "simulation",
        name: "Simulation / Role-Play",
        short: "Students simulate a real workplace or professional scenario.",
        description: "Students take on professional roles and work through realistic scenarios that mirror NB career contexts. This builds empathy, problem-solving, and career awareness.",
        steps: [
            "Set the scenario based on a real NB workplace context",
            "Assign roles connected to actual career positions",
            "Provide background materials and constraints",
            "Run the simulation with guided facilitation",
            "Debrief the experience as a class",
            "Reflect on skills used and career connections"
        ],
        suitableFor: ["3_5", "6_8", "9_10", "11_12"]
    },
    {
        id: "inquiry",
        name: "Inquiry-Based Investigation",
        short: "Students investigate a question using real-world data and methods.",
        description: "Students develop questions, gather and analyze data, and draw conclusions\u2014mirroring the investigative process used in NB careers and research.",
        steps: [
            "Present a phenomenon or provocation to spark curiosity",
            "Students develop their own inquiry questions",
            "Plan an investigation using real-world methods",
            "Collect and analyze data (real NB data when possible)",
            "Draw conclusions and present findings",
            "Reflect on the inquiry process and career parallels"
        ],
        suitableFor: ["k_2", "3_5", "6_8", "9_10", "11_12"]
    },
    {
        id: "design_challenge",
        name: "Design Challenge",
        short: "Students use the design thinking process to solve a real problem.",
        description: "Students empathize with users, define problems, ideate solutions, prototype, and test\u2014applying the same design process used by NB professionals.",
        steps: [
            "Empathize: Understand the user/problem (NB context)",
            "Define: Clearly state the problem to solve",
            "Ideate: Brainstorm multiple solutions",
            "Prototype: Build a testable model or mock-up",
            "Test: Get feedback and iterate",
            "Reflect on the process and career connections"
        ],
        suitableFor: ["k_2", "3_5", "6_8", "9_10", "11_12"]
    },
    {
        id: "field_experience",
        name: "Field Experience / Guest Speaker",
        short: "Students learn from a real NB professional or visit a workplace.",
        description: "Bringing NB professionals into the classroom or visiting workplaces gives students direct exposure to careers and real-world applications of their learning.",
        steps: [
            "Identify a local NB professional or workplace to connect with",
            "Prepare students with background knowledge and questions",
            "Conduct the visit or host the guest speaker",
            "Students complete an active learning task during the experience",
            "Follow-up activity applying what was learned",
            "Reflection on career awareness and curriculum connections"
        ],
        suitableFor: ["k_2", "3_5", "6_8", "9_10", "11_12"]
    },
    {
        id: "case_study",
        name: "Case Study (NB-Based)",
        short: "Students analyze a real New Brunswick scenario or challenge.",
        description: "Students examine a real or realistic NB case, analyzing the situation, identifying issues, and proposing solutions\u2014building analytical and critical thinking skills.",
        steps: [
            "Present a real NB case or scenario",
            "Students identify the key issues and stakeholders",
            "Research background information and context",
            "Analyze the case using curriculum concepts",
            "Propose and defend solutions or recommendations",
            "Reflect on what professionals in this field actually did"
        ],
        suitableFor: ["6_8", "9_10", "11_12"]
    },
    {
        id: "community_partnership",
        name: "Community Partnership Project",
        short: "Students collaborate with a local NB organization on a real task.",
        description: "Students work alongside a community partner (business, non-profit, government) on a genuine task, gaining authentic work experience while contributing to their community.",
        steps: [
            "Establish a partnership with a local NB organization",
            "Define the project scope and learning goals together",
            "Students meet with the community partner",
            "Work on the project with ongoing partner feedback",
            "Deliver the final product or presentation to the partner",
            "Reflect on the experience, skills gained, and career insights"
        ],
        suitableFor: ["9_10", "11_12"]
    }
];

const NB_CASE_STUDIES = {
    "technology": [
        "How Fredericton became a cybersecurity hub and what that means for the local economy",
        "Designing an app to help NB seniors access health services",
        "Using data to track and protect Atlantic salmon populations"
    ],
    "healthcare": [
        "Addressing healthcare access in rural NB communities",
        "How Horizon and Vitalité provide bilingual health services",
        "Mental health support programs for NB youth"
    ],
    "trades": [
        "Building sustainable housing in NB's climate",
        "The skilled trades shortage in NB and what it means for young people",
        "Renovating heritage buildings in Saint John's uptown"
    ],
    "natural_resources": [
        "Balancing forestry and conservation in the Acadian forest",
        "The future of aquaculture in the Bay of Fundy",
        "Restoring wetlands along the Petitcodiac River"
    ],
    "energy": [
        "NB Power's path toward net-zero: challenges and opportunities",
        "Small modular reactors (SMRs) at Point Lepreau: the future of nuclear in NB",
        "Wind energy development in northern New Brunswick"
    ],
    "tourism_culture": [
        "Marketing the Bay of Fundy as a world-class destination",
        "Preserving Acadian culture while growing tourism",
        "How Kouchibouguac National Park balances ecology and visitors"
    ],
    "business_government": [
        "Growing NB's population: the immigration strategy",
        "Supporting entrepreneurship in rural New Brunswick",
        "Bilingual service delivery in the NB government"
    ],
    "manufacturing": [
        "How McCain Foods connects NB farmers to global markets",
        "The Port of Saint John: gateway to Atlantic trade",
        "Food safety and quality control in NB's food processing industry"
    ]
};

const REFLECTION_PROMPTS = [
    "What skills did you use during this activity that a professional in this career would also use?",
    "How does what we learned in class connect to real work being done in New Brunswick?",
    "What surprised you about this career or industry?",
    "Would you consider a career in this area? Why or why not?",
    "What questions do you still have about this topic or career?",
    "How could the work done by professionals in this field affect your community?",
    "What was the most challenging part of this activity, and how did you work through it?",
    "If you could talk to a professional in this field, what would you ask them?"
];
