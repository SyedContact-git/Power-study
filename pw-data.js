/**
 * Power Study - PW (Physics Wallah) batches catalog.
 *
 * This file is the single source of truth for the batches rendered on
 * `cmsoon.html` (the PW landing page inside the Power Study app).  Each batch
 * lists its metadata, subjects and links into the existing subject pages in
 * this repo.  Those pages in turn point at the real CloudFront HLS streams
 * that Videoplayer.html / pwplayer.html / nsplayer.html already know how to
 * play, so adding a new lecture only ever requires editing one of the
 * subject HTML files or adding a new entry to the `subjects` array below.
 *
 * Schema:
 *   {
 *     id:          string   - stable slug used in URLs / localStorage keys
 *     title:       string   - display name of the batch
 *     tagline:     string   - short marketing line on the batch card
 *     image:       string   - thumbnail URL (https, any CDN)
 *     classLevel:  string   - "9" | "10" | "11" | "12" | "Foundation"
 *     stream:      string   - "Science" | "Commerce" | "Arts" | "Foundation"
 *     exam:        string[] - ["JEE","NEET","Boards","Foundation"]
 *     teachers:    number   - rough teacher count used in stat-box
 *     lectures:    number   - rough lecture count used in stat-box
 *     page:        string   - primary landing page (existing html file)
 *     subjects: [
 *       { name, icon, page }  // each page is an existing subject html file
 *     ]
 *   }
 */
window.PW_BATCHES = [
  {
    id: "pw-11-science-prarambh",
    title: "PRARAMBH 11TH JEE / NEET",
    tagline: "Complete 11th Science foundation for JEE & NEET aspirants",
    image: "https://dxixtlyravvxx.cloudfront.net/540/admin_v1/bundle_management/course/202309028610_11th%20prarambh%20sc%20app%20final%203499.jpg",
    classLevel: "11",
    stream: "Science",
    exam: ["JEE", "NEET", "Boards"],
    teachers: 12,
    lectures: 350,
    page: "Prarambhsc.html",
    subjects: [
      { name: "Physics",   icon: "⚛️", page: "Psphysics.html"   },
      { name: "Chemistry", icon: "🧪", page: "Pschemistry.html" },
      { name: "Mathematics", icon: "➗", page: "Psmaths.html"   },
      { name: "Biology",   icon: "🧬", page: "Psbiology.html"   }
    ]
  },
  {
    id: "pw-11-commerce-prarambh",
    title: "PRARAMBH COMMERCE 11TH",
    tagline: "Complete 11th Commerce stream with top PW educators",
    image: "https://dxixtlyravvxx.cloudfront.net/540/admin_v1/bundle_management/course/202309028610_11th%20prarambh%20comm%20app%20final%203499.jpg",
    classLevel: "11",
    stream: "Commerce",
    exam: ["Boards"],
    teachers: 10,
    lectures: 240,
    page: "Prarambhcm.html",
    subjects: [
      { name: "Accounts",        icon: "🧾", page: "Pcaccounts.html"  },
      { name: "Business Studies",icon: "📊", page: "Pcbussiness.html" },
      { name: "Economics",       icon: "💹", page: "Pceconomics.html" }
    ]
  },
  {
    id: "pw-11-arts-prarambh",
    title: "PRARAMBH ARTS 11TH",
    tagline: "Humanities made engaging with expert PW faculty",
    image: "https://dxixtlyravvxx.cloudfront.net/540/admin_v1/bundle_management/course/202309028610_11th%20prarambh%20arts%20app%20final%203499.jpg",
    classLevel: "11",
    stream: "Arts",
    exam: ["Boards"],
    teachers: 8,
    lectures: 180,
    page: "Prarambharts.html",
    subjects: [
      { name: "All Humanities Subjects", icon: "🎨", page: "Prarambharts.html" }
    ]
  },
  {
    id: "pw-10-abhay",
    title: "ABHAY 10TH BATCH",
    tagline: "Class 10 board mastery with full NCERT coverage",
    image: "https://ik.imagekit.io/frwzww85g/images%20(2).png?updatedAt=1749136032106",
    classLevel: "10",
    stream: "Foundation",
    exam: ["Boards", "Foundation"],
    teachers: 8,
    lectures: 220,
    page: "Abhay10.html",
    subjects: [
      { name: "Mathematics",      icon: "➗", page: "Abmaths.html"   },
      { name: "Science",          icon: "🔬", page: "Abscience.html" },
      { name: "Social Science",   icon: "🌏", page: "Absst.html"     },
      { name: "English",          icon: "📖", page: "Abenglish.html" }
    ]
  },
  {
    id: "pw-9-aarambh",
    title: "AARAMBH 9TH BATCH",
    tagline: "Strong 9th foundation with board-focused curriculum",
    image: "https://ik.imagekit.io/frwzww85g/images%20(3)%20(18).jpeg?updatedAt=1749136031866",
    classLevel: "9",
    stream: "Foundation",
    exam: ["Boards", "Foundation"],
    teachers: 7,
    lectures: 190,
    page: "Aarambh9th.html",
    subjects: [
      { name: "Mathematics",    icon: "➗", page: "Ab9maths.html"   },
      { name: "Science",        icon: "🔬", page: "Ab9science.html" },
      { name: "Social Science", icon: "🌏", page: "Ab9sst.html"     }
    ]
  },
  {
    id: "pw-arjuna-maths",
    title: "ARJUNA MATHS SPECIAL",
    tagline: "Advanced math batch focused on JEE problem solving",
    image: "https://dxixtlyravvxx.cloudfront.net/540/admin_v1/bundle_management/course/202309028610_arjuna%20maths%20special.jpg",
    classLevel: "11",
    stream: "Science",
    exam: ["JEE"],
    teachers: 4,
    lectures: 120,
    page: "Apmaths.html",
    subjects: [
      { name: "Mathematics", icon: "➗", page: "Apmaths.html" }
    ]
  }
];

/**
 * Quick lookup helpers used by cmsoon.html and any future pages.
 */
window.PW_UTIL = {
  /** Return the batch with the given id, or null. */
  getBatch(id) {
    return (window.PW_BATCHES || []).find(b => b.id === id) || null;
  },
  /** Return all batches for a given class level (as string). */
  byClass(classLevel) {
    if (!classLevel || classLevel === "all") return window.PW_BATCHES.slice();
    return window.PW_BATCHES.filter(b => b.classLevel === String(classLevel));
  },
  /** Return all batches matching an exam tag. */
  byExam(exam) {
    if (!exam || exam === "all") return window.PW_BATCHES.slice();
    return window.PW_BATCHES.filter(b => (b.exam || []).includes(exam));
  }
};
