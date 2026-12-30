// ===== Alo program data =====
// Edit this list to add, change or remove programs. Every entry should be checked against
// its official source before launch, and "verified" updated to the date you checked it.
//
// cat:      university | scholarship | diploma | skill
// cost:     free | low | varies | paid | stipend   (stipend = the program pays the student)
// device:   none | phone | laptop | provided
// earnSoon: true if it can lead to income within about a year
// minGpa:   minimum HSC GPA if one applies (null = no fixed minimum / check circular)
// groups:   HSC groups that can apply: ["any"] or any of "science", "humanities", "business"
// relocate: true if most students must move away from home
// field:    sector shown as a tag, e.g. Health, IT and digital, Trades
// when:     optional, when applications usually open
// link:     official website, or null when it varies by institute

window.ALO_PROGRAMS = [
  // ---------- Universities ----------
  { id: "uni-public", cat: "university", field: "General", title: "Public university admission", provider: "DU, RU, JU, GST cluster and other public universities",
    duration: "4 years", cost: "low", costText: "Low tuition", mode: "On campus", device: "none", earnSoon: false, minGpa: 3.5, groups: ["any"], relocate: true,
    summary: "Highly competitive, but very affordable. Alo tracks each university's form dates, units and admission test schedule.", link: null },
  { id: "uni-nu", cat: "university", field: "General", title: "Honours at National University colleges", provider: "National University affiliated government colleges",
    duration: "4 years", cost: "low", costText: "Low fees", mode: "On campus, in your district", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: false,
    summary: "Large capacity and colleges in every district, so you can study close to home at a low cost.", link: "https://www.nu.ac.bd" },
  { id: "uni-bou", cat: "university", field: "General", title: "Bachelor's at Bangladesh Open University", provider: "Bangladesh Open University",
    duration: "3–4 years", cost: "low", costText: "Low fees", mode: "Distance learning with weekend tutorials", device: "phone", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Study while you work or after marriage. Classes are mostly self-study with tutorial centres across the country.", link: "https://www.bou.ac.bd" },
  { id: "uni-auw", cat: "university", field: "General", title: "Asian University for Women", provider: "AUW, Chattogram",
    duration: "4–5 years", cost: "free", costText: "Substantial scholarships", mode: "Residential, Chattogram", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: true,
    summary: "A women's university that offers substantial scholarships to students from low-income families. Teaching is in English.", link: "https://www.auw.edu.bd" },
  { id: "uni-private-waiver", cat: "university", field: "General", title: "Private university with waiver", provider: "Private universities with merit, need or female-student waivers",
    duration: "4 years", cost: "varies", costText: "Partial to full waiver", mode: "On campus", device: "none", earnSoon: false, minGpa: 4.0, groups: ["any"], relocate: false,
    summary: "Many private universities reduce or waive tuition for strong results, low family income, or female students. Ask each university for its waiver policy.", link: null },
  { id: "uni-nursing-bsc", cat: "university", field: "Health", title: "BSc in Nursing", provider: "Government and private nursing colleges",
    duration: "4 years", cost: "low", costText: "Low at government colleges", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["science"], relocate: true,
    summary: "A respected profession with steady demand at hospitals in Bangladesh and abroad.", link: "https://www.dgnm.gov.bd" },

  // ---------- Scholarships ----------
  { id: "sch-pmeat", cat: "scholarship", field: "General", title: "Education Assistance Trust stipend", provider: "Prime Minister's Education Assistance Trust",
    duration: "Yearly", cost: "stipend", costText: "Pays you", mode: "Online application", device: "phone", earnSoon: false, minGpa: null, groups: ["any"], relocate: false,
    summary: "Stipends and admission assistance for students from low-income families, up to bachelor's level. Payment is through a Nagad account in your name.", link: null },
  { id: "sch-board", cat: "scholarship", field: "General", title: "HSC board scholarship", provider: "Education boards",
    duration: "During degree", cost: "stipend", costText: "Pays you", mode: "Awarded on results", device: "none", earnSoon: false, minGpa: 4.5, groups: ["any"], relocate: false,
    summary: "Awarded to students with high HSC results. Check your board's scholarship list after results are published.", link: null },
  { id: "sch-mext", cat: "scholarship", field: "General", title: "MEXT scholarship, Japan", provider: "Government of Japan, via the Embassy in Dhaka",
    duration: "4–5 years", cost: "free", costText: "Fully funded", mode: "Study in Japan", device: "laptop", earnSoon: false, minGpa: 4.5, groups: ["any"], relocate: true,
    summary: "Covers tuition, a monthly allowance and flights, with a year of Japanese language training. The Ministry of Education usually advertises it in April; for the 2027 round, students sitting HSC in 2026 could also apply.", when: "Usually opens in April (Ministry of Education)", link: "https://www.bd.emb-japan.go.jp/en/education/scholarshipNotice.html" },
  { id: "sch-gks", cat: "scholarship", field: "General", title: "Global Korea Scholarship (undergraduate)", provider: "Government of Korea",
    duration: "5 years incl. Korean language", cost: "free", costText: "Fully funded", mode: "Study in Korea", device: "laptop", earnSoon: false, minGpa: 4.0, groups: ["any"], relocate: true,
    summary: "Covers tuition, living allowance and flights for undergraduate study in Korea.", link: "https://www.studyinkorea.go.kr" },
  { id: "sch-turkiye", cat: "scholarship", field: "General", title: "Türkiye Bursları", provider: "Government of Türkiye",
    duration: "Degree length + language year", cost: "free", costText: "Fully funded", mode: "Study in Türkiye", device: "laptop", earnSoon: false, minGpa: 4.0, groups: ["any"], relocate: true,
    summary: "Full scholarship with accommodation, health insurance, a monthly stipend and a one-year Turkish course.", when: "Usually 10 January to 20 February", link: "https://www.turkiyeburslari.gov.tr" },
  { id: "sch-hungary", cat: "scholarship", field: "General", title: "Stipendium Hungaricum", provider: "Government of Hungary",
    duration: "Degree length", cost: "free", costText: "Fully funded", mode: "Study in Hungary", device: "laptop", earnSoon: false, minGpa: 4.0, groups: ["any"], relocate: true,
    summary: "Tuition-free study with a monthly stipend and housing support, taught in English.", link: "https://stipendiumhungaricum.hu" },
  { id: "sch-usa", cat: "scholarship", field: "General", title: "Need-based aid at US colleges", provider: "US colleges, free advice from EducationUSA",
    duration: "4 years", cost: "varies", costText: "Up to full aid", mode: "Study in the USA", device: "laptop", earnSoon: false, minGpa: 4.5, groups: ["any"], relocate: true,
    summary: "Some US colleges meet full financial need for international students. EducationUSA advisers in Dhaka help for free.", link: "https://educationusa.state.gov" },

  // ---------- Diplomas ----------
  { id: "dip-nursing", cat: "diploma", field: "Health", title: "Diploma in Nursing Science and Midwifery", provider: "Government and private nursing institutes",
    duration: "3 years", cost: "low", costText: "Low at government institutes", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: true,
    summary: "Leads to work as a nurse in hospitals and clinics. Admission is through a common MCQ test for nursing and midwifery courses. Check the current circular for group and GPA rules.", when: "Circular on bnmc.gov.bd, usually after HSC results", link: "https://www.bnmc.gov.bd" },
  { id: "dip-midwifery", cat: "diploma", field: "Health", title: "Diploma in Midwifery", provider: "Government nursing and midwifery institutes",
    duration: "3 years", cost: "low", costText: "Low fees", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: true,
    summary: "Midwives are needed at upazila health complexes and NGO clinics across the country. Uses the same admission test as nursing.", when: "Circular on bnmc.gov.bd, usually after HSC results", link: "https://www.bnmc.gov.bd" },
  { id: "dip-medtech", cat: "diploma", field: "Health", title: "Diploma in Medical Technology", provider: "Institutes of Health Technology and approved private institutes",
    duration: "3–4 years", cost: "varies", costText: "Varies", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["science"], relocate: true,
    summary: "Specialise in laboratory, radiology, physiotherapy, pharmacy or dental technology.", link: null },
  { id: "dip-engineering", cat: "diploma", field: "Engineering", title: "Diploma in Engineering", provider: "Government polytechnics and BTEB-affiliated institutes",
    duration: "4 years", cost: "low", costText: "Low at government polytechnics", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: false,
    summary: "Computer, civil, electrical, textile, architecture and more. Leads to technician and sub-assistant engineer jobs.", link: "https://www.bteb.gov.bd" },
  { id: "dip-agri", cat: "diploma", field: "Agriculture", title: "Diploma in Agriculture", provider: "Agricultural Training Institutes",
    duration: "4 years", cost: "low", costText: "Low fees", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: true,
    summary: "Leads to agricultural extension work and agribusiness jobs.", link: null },

  // ---------- Skills ----------
  { id: "sk-herpower", cat: "skill", field: "IT and digital", title: "Her Power freelancing training", provider: "ICT Division, Government of Bangladesh",
    duration: "About 6 months", cost: "free", costText: "Free", mode: "In person", device: "provided", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Graphic design, web development and digital marketing for women. Some phases have provided laptops. Check the current call for eligibility.", when: "Watch for new batches by upazila", link: "https://herpower.gov.bd" },
  { id: "sk-computer", cat: "skill", field: "IT and digital", title: "Computer basics and office skills", provider: "Department of Youth Development, BTEB short courses",
    duration: "3–6 months", cost: "low", costText: "Free or low cost", mode: "In person, district centres", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "MS Office, typing in Bangla and English, email and internet. Opens office assistant and data entry jobs.", link: "https://www.dyd.gov.bd" },
  { id: "sk-graphics", cat: "skill", field: "IT and digital", title: "Graphic design", provider: "Government programs and accredited institutes",
    duration: "3–6 months", cost: "varies", costText: "Free to paid", mode: "In person or online", device: "laptop", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Photoshop, Illustrator and Canva. Work for local shops and brands, then freelance.", link: null },
  { id: "sk-web", cat: "skill", field: "IT and digital", title: "Web development", provider: "Government programs, BASIS Institute and accredited institutes",
    duration: "4–6 months", cost: "varies", costText: "Free to paid", mode: "In person or online", device: "laptop", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "HTML, CSS, WordPress and basic JavaScript. Leads to junior web jobs and freelance projects.", link: null },
  { id: "sk-marketing", cat: "skill", field: "IT and digital", title: "Digital marketing", provider: "Government programs and accredited institutes",
    duration: "3 months", cost: "varies", costText: "Free to paid", mode: "In person or online", device: "phone", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Facebook ads, social media management and SEO. Many local businesses need help with their pages.", link: null },
  { id: "sk-video", cat: "skill", field: "IT and digital", title: "Video editing", provider: "Accredited institutes and online courses",
    duration: "2–4 months", cost: "varies", costText: "Free to paid", mode: "In person or online", device: "laptop", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Edit videos for YouTube channels, shops and agencies.", link: null },
  { id: "sk-ecommerce", cat: "skill", field: "Business", title: "Start an online shop", provider: "Government programs, SME Foundation",
    duration: "1–3 months", cost: "low", costText: "Free or low cost", mode: "In person or online", device: "phone", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Run a Facebook shop: product photos, pricing, orders and delivery. Possible with only a smartphone.", link: null },
  { id: "sk-muktopaath", cat: "skill", field: "General", title: "Free online courses on Muktopaath", provider: "a2i, Government of Bangladesh",
    duration: "Self-paced", cost: "free", costText: "Free", mode: "Online, in Bangla", device: "phone", earnSoon: false, minGpa: null, groups: ["any"], relocate: false,
    summary: "Start learning while you wait for admission or a training seat. Courses give certificates.", link: "https://muktopaath.gov.bd" },
  { id: "sk-nsda", cat: "skill", field: "Trades", title: "NSDA-certified skills courses", provider: "Registered training organisations",
    duration: "3–6 months", cost: "varies", costText: "Varies", mode: "In person", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Nationally recognised certificates that employers trust, in many trades.", link: "https://www.nsda.gov.bd" },
  { id: "sk-dwa", cat: "skill", field: "Trades", title: "Tailoring, beauty and food processing", provider: "Department of Women Affairs, Jatiyo Mohila Sangstha",
    duration: "3–6 months", cost: "free", costText: "Free", mode: "In person, upazila level", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Practical trades for a home-based business or local job, close to home.", link: "https://www.dwa.gov.bd" },

  // ---------- Added December 2026 ----------
  // Scholarships
  { id: "sch-cgs", cat: "scholarship", field: "General", title: "Chinese Government Scholarship (CGS)", provider: "Government of China, via the Chinese Embassy in Dhaka",
    duration: "Degree length + language year", cost: "free", costText: "Fully funded", mode: "Study in China", device: "laptop", earnSoon: false, minGpa: 4.0, groups: ["any"], relocate: true,
    summary: "Covers tuition, housing and a monthly stipend for bachelor's, master's and PhD study. The embassy track for 2027–28 opened in November 2026; many Chinese universities also run their own CGS intake.", when: "Embassy track usually opens November; university track December to April", link: "https://www.campuschina.org" },
  { id: "sch-albukhary", cat: "scholarship", field: "General", title: "Albukhary International University scholarship", provider: "Albukhary International University, Malaysia",
    duration: "3–4 years", cost: "free", costText: "Fully funded", mode: "Residential, Malaysia", device: "laptop", earnSoon: false, minGpa: null, groups: ["any"], relocate: true,
    summary: "A fully funded undergraduate scholarship aimed at students from low-income families, including international students. Taught in English.", when: "2026 round closed on 31 July", link: "https://aiu.edu.my" },
  { id: "sch-bc-stem", cat: "scholarship", field: "Science and technology", title: "British Council Women in STEM (master's)", provider: "British Council",
    duration: "1 year", cost: "free", costText: "Fully funded", mode: "Study in the UK", device: "laptop", earnSoon: false, minGpa: null, groups: ["science"], relocate: true,
    summary: "For later, after your bachelor's: a fully funded UK master's for women in science, technology, engineering and maths. Covers tuition, living costs, travel, visa and English support.", when: "2026 round closed on 30 April; usually reopens in spring", link: "https://www.britishcouncil.org.bd" },

  // Diplomas
  { id: "dip-textile", cat: "diploma", field: "Garments and textiles", title: "Diploma in Textile Engineering", provider: "Textile Engineering Institutes, Department of Textiles",
    duration: "4 years", cost: "low", costText: "Low at government institutes", mode: "On campus", device: "none", earnSoon: false, minGpa: null, groups: ["any"], relocate: true,
    summary: "Garments is Bangladesh's biggest industry. Leads to jobs in production, quality control and merchandising.", when: "Admission after SSC results; check the circular", link: null },
  { id: "dip-hospitality", cat: "diploma", field: "Hospitality and tourism", title: "Hotel and tourism courses", provider: "National Hotel and Tourism Training Institute (Bangladesh Parjatan Corporation) and approved institutes",
    duration: "6 months – 2 years", cost: "varies", costText: "Varies", mode: "On campus", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Front office, housekeeping, food and beverage service and cooking. Leads to work in hotels, resorts, airlines and restaurants.", link: null },

  // Skills
  { id: "sk-sicip", cat: "skill", field: "Trades", title: "SICIP skills training", provider: "Skills for Industry Competitiveness and Innovation Program, Government of Bangladesh",
    duration: "3–6 months", cost: "free", costText: "Free, check for stipend", mode: "In person, partner institutes", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "The successor to SEIP, training people for growing industries. It runs special courses for women, including green skills. Ask partner institutes about current courses and allowances.", when: "Batches open through the year", link: "https://www.sicip.gov.bd" },
  { id: "sk-bhtpa-women", cat: "skill", field: "IT and digital", title: "IT skill training for women", provider: "Bangladesh Hi-Tech Park Authority (BHTPA)",
    duration: "Varies", cost: "free", costText: "Free", mode: "In person", device: "laptop", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Advanced IT training for women, from networking and DevOps to blockchain. Best for women who already know computer basics.", when: "Check the website for new cohorts", link: "https://deied.bhtpa.gov.bd/training-for-women-it-skill" },
  { id: "sk-brac-star", cat: "skill", field: "Trades", title: "BRAC apprenticeship (STAR)", provider: "BRAC Skills Development Programme",
    duration: "About 6 months", cost: "free", costText: "Free", mode: "On the job, with local businesses", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Learn a trade by working alongside a skilled master craftsperson, with job placement support. Many women train in non-traditional trades.", link: "https://www.brac.net/program/skills-development/" },
  { id: "sk-brac-retail", cat: "skill", field: "Retail and sales", title: "Retail sales apprenticeship", provider: "BRAC with 20 retail companies",
    duration: "About 1 month", cost: "free", costText: "Free", mode: "Boot camp, then work at a shop", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "A two-day boot camp on customer service and communication, then a month of hands-on work at a partner shop. One of the fastest routes to a first job.", link: "https://www.brac.net/program/skills-development/" },
  { id: "sk-ilo-coxs", cat: "skill", field: "Trades", title: "Skills training in Cox's Bazar", provider: "ILO ISEC project and partner training providers",
    duration: "360 hours", cost: "free", costText: "Free, with travel allowance", mode: "In person, Cox's Bazar", device: "none", earnSoon: true, minGpa: null, groups: ["any"], relocate: false,
    summary: "Free training for women in Cox's Bazar in trades such as housekeeping, with a BTEB-recognised certificate. Centres have women-only facilities.", link: "https://www.ilo.org/cxb" }
];

window.ALO_CATEGORIES = {
  university: "Study further",
  scholarship: "Scholarships",
  diploma: "Diplomas",
  skill: "Skills to earn"
};

window.findProgram = id => window.ALO_PROGRAMS.find(p => p.id === id);
