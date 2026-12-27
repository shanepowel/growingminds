// content/site.ts: the whole CMS. Sam edits this in GitHub's web editor; every save deploys.
// [SQUARE BRACKETS] mark data still to come from Sam. Do not invent values.

export type Status = "accepting" | "waitlist" | "paused";

export const site = {
  /** The pause switch. accepting = normal. waitlist = form live, copy changes. paused = form hidden. */
  status: "accepting" as Status,

  business: {
    name: "Growing Minds Tutoring",
    tagline: "KS1 specialist tutoring in Waterlooville and online",
    // No phone number in v1: email is the only direct channel. Do not reintroduce one.
    credentialLine: "Qualified teacher, Enhanced DBS",
    deliveryLine: "Online and face to face",
    safeguardingLine:
      "Enhanced DBS certificate, registered on the DBS Update Service. Annual safeguarding training. Happy to show both at our first session.",
    dbsLine: "Enhanced DBS checked, registered on the DBS Update Service.",
    emailNote: "I reply within one working day",
    email: "hello@growingmindstutoring.co",
    facebookUrl: "https://www.facebook.com/profile.php?id=61589817217653&sk=about",
    facebookPageName: "Growing Minds Tutoring",
    instagramUrl: "https://www.instagram.com/sbgrowing.minds.tutoring",
    instagramHandle: "@sbgrowing.minds.tutoring",
    // The live host. Used for canonical URLs, the sitemap, OG and structured data.
    domain: "www.growingmindstutoring.co",
    // Sam is based in Waterlooville. Still to confirm with her which of these she travels to.
    areasCovered: [
      "Waterlooville", "Portsmouth", "Southsea", "Cosham", "Drayton",
      "Farlington", "Havant", "Gosport", "Fareham", "Portchester",
    ],
  },

  tutor: {
    name: "Sam",
    fullName: "Sam Bryson",
    role: "Qualified Primary School Teacher",
    yearsExperience: 15,
    dbs: { enhanced: true, updateService: true },
    qualifications: [
      "Qualified Teacher Status (QTS)",
      "Over 15 years teaching in Key Stage 1",
      "Enhanced DBS certificate, registered on the DBS Update Service",
      "Annual safeguarding and child protection training",
      "Trained in Little Wandle and Letters and Sounds systematic synthetic phonics",
    ],
    bio: [
      "I have spent my career in Key Stage 1 classrooms, which means I know exactly where children tend to wobble in Reception, Year 1 and Year 2, and how quickly that wobble can turn into confidence with a bit of one to one attention.",
      "Sessions are calm, practical and personalised. We use the same phonics scheme and methods your child's school uses, so nothing I do contradicts their teacher. I keep parents in the loop after every session with a short note on what we covered and what to practise.",
    ],
    safeguarding: [
      "I hold an Enhanced DBS certificate and keep it on the DBS Update Service, so you can check it is current yourself. I complete annual safeguarding training as part of my teaching practice.",
      "For sessions at your home, a parent or carer stays in the property throughout. I never transport children. Online sessions happen in a shared space you can see and hear at any time, and nothing is recorded without your written consent.",
    ],
    // Draft wording for now; Sam can replace it with her own before launch.
    whyITutor:
      "After fifteen years in the classroom, the part I loved most was never the big results day. It was the quiet moment a child who had decided they were no good at reading, or maths, or writing suddenly realised they could do it after all. Tutoring lets me chase that moment for one child at a time, at their pace, without a class of thirty to keep moving. I set up Growing Minds so children near me could have calm, patient, one to one help early, while a wobble is still just a wobble, and grow the confidence to carry on by themselves.",
  },

  brand: {
    tagline: "Little steps. Growing confidence. Growing minds.",
  },

  /** Nav is parent questions: what I teach, costs, about Sam, FAQs, then the chat button. */
  nav: [
    { href: "/", label: "Home" },
    { href: "/curriculum", label: "What I teach" },
    { href: "/costs", label: "Costs" },
    { href: "/about", label: "About Sam" },
    { href: "/faqs", label: "FAQs" },
  ],
  navCta: { href: "/contact", label: "Book a free chat" },

  footer: {
    explore: [
      { href: "/", label: "Home" },
      { href: "/curriculum", label: "What I teach" },
      { href: "/costs", label: "Costs" },
      { href: "/about", label: "About Sam" },
      { href: "/faqs", label: "FAQs" },
      { href: "/insights", label: "Notes for parents" },
      { href: "/contact", label: "Book a free chat" },
      { href: "/tutoring-waterlooville", label: "Tutoring in Waterlooville" },
      { href: "/pupil-area", label: "Pupil area" },
    ],
    legal: [
      { href: "/policies", label: "Privacy notice" },
      { href: "/policies?tab=terms", label: "Tutoring terms" },
    ],
    credentials: ["KS1 Specialist Tutoring", "Qualified Primary Teacher", "15+ Years' Experience", "Enhanced DBS"],
    areaLine: ["Waterlooville and surrounding areas", "Face-to-face and online sessions"],
    areasHeading: "Tutoring across Waterlooville and surrounding areas",
    copyright: "Growing Minds Tutoring. Sole trader, Waterlooville.",
  },

  /** Short practical notes for parents. Sanity is the eventual CMS for the note
   *  bodies; this array is the shape to model there, and the fallback until it
   *  is wired. */
  insights: [
    { slug: "phonics-screening-check", tag: "Phonics", read: "4 minute read",
      title: "What the Year 1 phonics screening check actually asks",
      blurb: "What the check is, why it uses nonsense words, and the three things worth practising at home in the term before it." },
    { slug: "number-bonds", tag: "Maths", read: "3 minute read",
      title: "Number bonds: the ten minutes a week that changes Year 2",
      blurb: "Why bonds to 10 and 20 sit underneath almost every KS1 maths worry, and how to practise them without it feeling like homework." },
    { slug: "choosing-books", tag: "Reading", read: "5 minute read",
      title: "Choosing books your child can nearly read",
      blurb: "The nine in ten rule, what to do with the tenth word, and why rereading the same page is not a waste of time." },
    { slug: "handwriting-grip", tag: "Handwriting", read: "4 minute read",
      title: "Grip, posture and why neat writing is not about trying harder",
      blurb: "Untidy writing is usually mechanical. Here is what to look at before you ask a six year old to slow down again." },
  ],

  hero: {
    heading: "A calm place for young minds to grow.",
    lead: "Kind, individual support in maths, reading, phonics and early writing for KS1 children in Waterlooville, the surrounding areas and online.",
    primaryCta: "Book a free 15 minute chat",
    secondaryCta: "Email Sam",
    scriptNote: "Little steps. Growing confidence. Growing minds.",
    imageAlt: "Sam smiling at her tutoring desk with a tablet, phonics and maths books, and counting cubes",
  },

  trust: [
    { icon: "graduation-cap", title: "Qualified primary school teacher", body: "Over 15 years of teaching experience in KS1, including KS1 leadership and leading maths in a primary school." },
    { icon: "shield-check", title: "Enhanced DBS checked", body: "Your child's safety and wellbeing is my priority." },
    { icon: "monitor", title: "Online and home tutoring", body: "Flexible sessions online or face to face." },
  ],

  // `session` is one or more paragraphs.
  subjects: [
    {
      slug: "maths",
      title: "Maths",
      icon: "plus",
      blurb: "Number, place value and the methods their school uses.",
      long: "Most KS1 maths worries start with shaky number sense. We use cubes, cards and other practical resources so your child understands the idea before we write it down.",
      outcomes: [
        "Counting, place value and number bonds to 10 and 20",
        "Addition and subtraction, including the missing number puzzles that catch children out",
        "Times tables groundwork: counting in 2s, 5s and 10s",
        "Shape, measure and telling the time",
        "Word problems, and how to work out what is actually being asked",
      ],
      session: [
        "A short warm-up game, then a practical activity with cubes, cards or counters. We finish with a slightly more independent task, so your child leaves feeling they can do it.",
      ],
    },
    {
      slug: "early-reading",
      title: "Early Reading",
      icon: "book-open",
      blurb: "Decoding, fluency and actually enjoying a book.",
      long: "Reading in KS1 is two jobs at once: decoding the words, and understanding them. We build both, with books that are pitched to the phonics phase your child is currently working on.",
      outcomes: [
        "Blending and decoding unfamiliar words",
        "Common exception words on sight",
        "Reading with expression rather than word by word",
        "Retelling and answering questions about what they read",
        "Building the habit of choosing to read",
      ],
      session: [
        "We look at the title and pictures, recap the sounds they are likely to meet, then read together. I help them break tricky words down, and we chat about the story so reading stays enjoyable.",
      ],
    },
    {
      slug: "phonics",
      title: "Phonics",
      icon: "type",
      blurb: "Systematic phonics, matched to your school's scheme.",
      long: "I have an extensive understanding of a range of phonics programmes, including Little Wandle and Letters and Sounds, so I can work alongside whatever programme your child is currently using at school. I will ask which scheme the school uses before the first session.",
      outcomes: [
        "Phases 2 to 5 sounds, in order, with gaps filled",
        "Digraphs, trigraphs and alternative spellings",
        "Segmenting for spelling as well as blending for reading",
        "Preparation for the Year 1 phonics screening check",
        "Nonsense word practice, because the check uses them",
      ],
      session: [
        "Sound review with flashcards, a new sound taught, reading and writing words with it, then a short game to make it stick.",
      ],
    },
    {
      slug: "handwriting",
      title: "Handwriting",
      icon: "pencil",
      blurb: "Letter formation, posture and comfortable stamina.",
      long: "Inconsistent writing is usually a grip and formation problem, not carelessness. Fixing it early saves years of frustration and makes every other subject easier. I am trained in a range of handwriting schemes, including Kinetic Letters, which many schools are now using.",
      outcomes: [
        "Correct letter formation and starting points",
        "Pencil grip, paper position and posture",
        "Consistent size and sitting letters on the line",
        "Joining letters when they are ready",
        "Writing for longer without aching hands",
      ],
      session: [
        "A short physical warm up for the hands, focused practice on one letter family, then applying it to real writing so it transfers.",
      ],
    },
    {
      slug: "writing",
      title: "Writing",
      icon: "pen-line",
      blurb: "Sentences, spelling and getting ideas onto paper.",
      long: "Plenty of KS1 children have brilliant ideas and freeze when asked to write them down. We work on the gap between the two.",
      outcomes: [
        "Full sentences with capital letters and full stops",
        "Spelling patterns and the tricky common words",
        "Adjectives and conjunctions to stretch a sentence",
        "Planning a short story or recount before writing it",
        "Rereading and improving their own work",
      ],
      session: [
        "A short warm-up to get ideas flowing, then one writing skill: a sentence, a spelling pattern, or getting a story started.",
        "I show the skill first, then we try it together with pictures, talk or a game. Your child always leaves with something they have written and can feel pleased about.",
      ],
    },
  ],

  // `title` is the short label (home cards, tabs); `heading` and `body` fill the
  // "How a session works" tab on /curriculum.
  modes: [
    {
      id: "online",
      icon: "monitor",
      title: "Online",
      short: "A shared whiteboard, a tablet or laptop, and 45 focused minutes.",
      heading: "How does an online session work?",
      body: [
        "We meet on a secure video call, from your home. Your child needs a tablet, laptop or computer with a camera and microphone, a reliable connection, and a quiet place to sit.",
        "Before the first session I send the joining details and anything we will need. We use a shared whiteboard, games and short activities, with plenty of talking. If your child needs a movement break, we take one.",
        "At the end I tell you what we covered and anything worth a few minutes of practice.",
      ],
      image: "/brand/whiteboard-task.webp",
      imageAlt: "Illustration of a completed maths task, 7 + 3 = 10, on the shared whiteboard",
    },
    {
      id: "at-mine",
      icon: "house",
      title: "At my home in Waterlooville",
      short: "A calm, quiet and safe learning environment for your child to learn in. Off street parking is available.",
      heading: "At my home in Waterlooville",
      body: [
        "We work at my desk in Waterlooville. It is quiet, the books and resources are ready, and there is off street parking. You are welcome to stay.",
        "Before the first session we talk about what would help. I provide the books, cubes and cards. School books are welcome if you want to bring them.",
        "Sessions are calm and practical, matched to the methods your child's school uses. At the end I tell you what we covered.",
      ],
      image: "/brand/tutoring-space.webp",
      imageAlt: "Phonics, Early Reading, Maths and Handwriting books, a tablet and an Aa Bb notebook on Sam's desk",
    },
    {
      id: "at-yours",
      icon: "car",
      title: "At your home",
      short: "I will bring all the learning resources needed for a fun and engaging tutoring session in the comfort of your own home.",
      heading: "At your home",
      body: [
        "I come to you, and I bring everything we need. All I ask is a table and a quiet spot. A parent or carer stays in the property throughout. I never transport children.",
        "Before the first session we talk about what would help. School books nearby are useful if you have them.",
        "Sessions are calm and practical, matched to your child. At the end I tell you what we covered and anything worth a few minutes of practice.",
      ],
      showAreas: true,
      image: "/brand/home-session.webp",
      imageAlt: "Illustration of counting cubes and a phonics flashcard on a kitchen table",
    },
  ],

  gettingStartedLead: "Four steps. The first chat is free, and there is no contract.",

  gettingStarted: [
    { n: "01", title: "Send a few details", body: "Use the short form, email me, or message me on Facebook or Instagram. Year group is enough to begin." },
    { n: "02", title: "A free 15 minute chat", body: "We talk about how your child is getting on, what would help, and whether I am the right fit. There is no obligation." },
    { n: "03", title: "A first session", body: "The first session is about getting to know your child. Short activities and games, not a formal test." },
    { n: "04", title: "A regular weekly slot", body: "If it feels right, we keep a weekly time that suits your family. You can stop or change whenever you need to." },
  ],

  /** Where every "ask for a quote" button points. The contact form pre-fills its
   *  message from `form.prefill` using the `enquiry` query parameter. */
  blockQuoteHref: "/contact?enquiry=block-quote",

  // All prices are for a 45 minute session.
  pricing: [
    { label: "Online", price: "£27", note: "Secure video call, from home.", cta: "Ask about online", href: "/contact?mode=online" },
    { label: "At my home (face to face)", price: "£35", note: "In Waterlooville, off street parking available.", cta: "Ask about my home", href: "/contact?mode=at-mine" },
    { label: "At your home (face to face)", price: "£40", note: "For longer distances, an additional travel fee of £5 may apply.", cta: "Ask about your home", href: "/contact?mode=at-yours" },
    { label: "Block of six", price: "Ask in the chat", note: "Six 45 minute sessions that hold your regular weekly slot. We agree the price when we talk.", cta: "Ask for a quote", href: "/contact?enquiry=block-quote" },
    { label: "Introductory chat", price: "Free", note: "15 minutes to talk about your child's needs, interests and learning goals.", cta: "Book a free chat", href: "/contact?enquiry=chat" },
  ],

  // Short pricing card on the home page. Full pricing lives on /costs.
  pricingSummary: {
    heading: "Tutoring prices, based on 45 minute sessions",
    prices: [
      { price: "£27", label: "Online" },
      { price: "£35", label: "At my home (face to face)" },
      { price: "£40", label: "At your home (face to face)", note: "For longer distances, an additional travel fee of £5 may apply." },
    ],
    note: "Blocks of six sessions are also available. We agree the price in the free chat. No joining fee, no minimum commitment, and the first 15 minute chat is free.",
    fullCta: "See full pricing",
    quoteCta: "Ask for a block quote",
  },

  costs: {
    lead: "No joining fee and no contract. Pay for the sessions you have. All prices are for a 45 minute session.",
  },

  policies: [
    { title: "Travel", body: "For longer distances, an additional travel fee of £5 per session may apply. Online sessions have no travel charge." },
    { title: "Cancellations", body: "24 hours notice and there is nothing to pay. Inside 24 hours the session is charged, because the slot cannot be filled. If your child is unwell, just tell me and we will rearrange." },
    { title: "How to pay", body: "Bank transfer, after each session or in advance for a block. I send a simple invoice. No card fees, no subscriptions, no automatic renewals." },
  ],

  // Nothing here ships until Sam has written permission for each quote.
  // Entries still holding a [QUOTE] placeholder are hidden, not shown as gaps.
  testimonials: [
    {
      quote: "Sam has been fantastic at supporting our child with phonics and helping to develop his reading skills. She makes learning fun, builds confidence and explains things in a way that really clicks. We have already seen such a difference. Thank you!",
      byline: "Shane Powell, parent",
    },
  ],

  /** /tutoring-waterlooville, the local landing page. */
  localPage: {
    metaTitle: "KS1 tutoring in Waterlooville",
    metaDescription: "A Waterlooville based qualified primary school teacher offering KS1 tutoring, online or face to face across Waterlooville and surrounding areas.",
    eyebrow: "Waterlooville and surrounding areas",
    heading: "KS1 tutoring in Waterlooville",
    intro: "I am a qualified primary school teacher with over 15 years' experience in Key Stage 1, offering one-to-one tutoring for children aged 5 to 7. Sessions take place at my home in Waterlooville, at your home within Waterlooville and surrounding areas, or online.",
    cta: "Book a free 15 minute chat",
    imageAlt: "Sam, a qualified primary school teacher based in Waterlooville, at her desk",
    areasHeading: "Areas I cover around Waterlooville",
    areasLead: "Face to face sessions at your home in any of these areas. Anywhere further afield, online works just as well and there is no travel to pay for.",
    optionsHeading: "Options and prices",
    options: [
      { icon: "monitor", title: "Online", price: "£27", note: "Secure video call, from home." },
      { icon: "house", title: "At my home in Waterlooville", price: "£35", note: "Off street parking available." },
      { icon: "car", title: "At your home", price: "£40", note: "For longer distances, an additional travel fee of £5 may apply." },
    ],
    optionsNote: "All sessions are 45 minutes.",
    safeguardingHeading: "Safeguarding",
    safeguarding: "Enhanced DBS certificate, registered on the DBS Update Service, with annual safeguarding training.",
    contactHeading: "Get in touch",
    contactLead: "Email me, or send an enquiry through the contact form. I reply within one working day.",
  },

  // FAQ answers are a list of blocks: a string is a paragraph, an array is a bulleted list.
  faqs: [
    {
      group: "Getting started",
      items: [
        { q: "What ages do you tutor?", a: ["I specialise in Key Stage 1, so mainly children aged 5 to 7 in Reception, Year 1 and Year 2. We start from where your child is, not from a set programme for their age."] },
        { q: "What subjects do you cover?", a: [["Phonics and early reading", "Writing and spelling", "Maths", "Handwriting", "Building confidence and independence"]] },
        { q: "Who will be tutoring my child?", a: ["I tutor every session myself. I am a qualified primary school teacher with over 15 years in Key Stage 1, including KS1 leadership and leading maths in a primary school."] },
        { q: "How do I get started?", a: ["Send a few details on the form, or email me, or message me on Facebook or Instagram. I reply within one working day and we arrange a free 15 minute chat."] },
        {
          q: "What happens in the first session?",
          a: [
            "The first session is for getting to know your child. We talk about what they enjoy and what feels hard, then play a few short activities so I can see how they learn.",
            "It will not feel like a test. Afterwards I tell you what I noticed and what I would work on next.",
          ],
        },
        {
          q: "How many sessions will my child need?",
          a: [
            "There is no set number. Some children need a short burst of help. Others do better with a regular weekly slot.",
            "I will be honest about whether tutoring is still helping. You can stop whenever you need to.",
          ],
        },
        { q: "How often should my child have tutoring?", a: ["For most KS1 children, once a week is a good start. Regular short sessions usually help more than occasional long ones."] },
        { q: "How long is each session?", a: ["Sessions are 45 minutes. That is long enough to do real work, and short enough for a five, six or seven year old."] },
      ],
    },
    {
      group: "Sessions",
      items: [
        { q: "Where do tutoring sessions take place?", a: ["At my home in Waterlooville, at your home in Waterlooville and the surrounding areas, or online."] },
        { q: "Are sessions tailored to my child?", a: ["Yes. I plan each session around your child, what they can already do, and what they are finding hard."] },
        { q: "Do you follow what my child is learning at school?", a: ["Yes. I follow the Key Stage 1 curriculum and the phonics scheme and methods your child's school uses, so nothing I do contradicts their teacher. If their teacher has mentioned a particular gap, we can work on that too."] },
        {
          q: "Can I stay during the sessions?",
          a: [
            "Yes. You are welcome to stay, especially at the start if that helps your child settle.",
            "Some children like a parent nearby. Others work more freely with a bit of space. We can try both and see what suits them. You can always check in with me before or after the session.",
          ],
        },
      ],
    },
    {
      group: "Online sessions",
      items: [
        {
          q: "What do we need for an online session?",
          a: [
            "A laptop, desktop or tablet with a camera and microphone, a reliable internet connection, and a quiet place to sit.",
            "I send the joining details before the session, and we agree any resources in advance.",
          ],
        },
        {
          q: "Do you record sessions?",
          a: [
            "I do not routinely record sessions. That keeps the lesson private and comfortable.",
            "If there were ever a reason to record, I would talk to you first and only record with your written consent. Anything recorded would be kept securely and deleted when it is no longer needed.",
          ],
        },
        {
          q: "Will a five-year-old really concentrate on a screen?",
          a: [
            "Many five year olds can manage an online session when it is planned for their age. We keep it interactive: talking, games, pictures and short activities, with a movement break if they need one.",
            "I get to know your child and change the pace if they need it.",
          ],
        },
      ],
    },
    {
      group: "Supporting your child",
      items: [
        { q: "Can you help if my child has fallen behind at school?", a: ["Yes. We find the gaps and fill them in small, manageable steps, so your child can use the skill on their own."] },
        { q: "Can you support a child who lacks confidence?", a: ["Yes. Sessions are calm and encouraging. Mistakes are part of learning, and we look for chances for your child to succeed."] },
        { q: "My child is shy or reluctant to work. Is that a problem?", a: ["Not at all. Getting to know your child comes first. Sessions should feel warm and doable, not like extra school."] },
        {
          q: "Do you work with children with additional needs?",
          a: [
            "I work with children with a range of additional needs. I take time to understand your child's strengths, needs and what helps them learn, and I adapt the session.",
            "If other professionals are already supporting your child, I am happy to talk about how tutoring can sit alongside that.",
          ],
        },
        { q: "Can you help prepare my child for the Year 1 Phonics Screening Check?", a: ["Yes. We can practise recognising sounds, blending, reading real words and nonsense words, and having a go with confidence. The check uses nonsense words, so we practise those too."] },
      ],
    },
    {
      group: "Progress and homework",
      items: [
        { q: "Will I know how my child is progressing?", a: ["Yes. After every session I send a short note on what we covered and what to practise."] },
        {
          q: "Do you set homework?",
          a: [
            "I do not usually set homework. I may suggest a few minutes of practice between sessions if it would help.",
            "It should feel achievable, and it should fit around the rest of family life. I talk any practice through with you first.",
          ],
        },
      ],
    },
    {
      group: "Safeguarding and data",
      items: [
        { q: "Can I see your DBS certificate?", a: ["Yes. I hold an Enhanced DBS certificate on the Update Service, and I am happy to show you. You can also check it yourself."] },
        {
          q: "What information do you need about my child?",
          a: [
            "On the enquiry form, your name, email and your child's year group are enough. Once we start, it helps to know a little more, and only what is relevant:",
            [
              "Their year group",
              "The subjects they would like help with",
              "Anything that feels hard at the moment",
              "What they enjoy",
              "Any useful note from school, if you want to share it",
              "Any additional needs or support that would help me plan",
              "Any important medical, communication or safeguarding information",
            ],
            "Please do not send your child's surname, date of birth or address. I keep what you share private, and I only use it to plan sessions.",
          ],
        },
      ],
    },
  ],

  // Short questions teased on the home page; full set in `faqs`.
  faqTeaser: [
    { q: "What ages do you tutor?", a: "I specialise in Key Stage 1, mainly supporting children aged 5 to 7." },
    { q: "How do we get started?", a: "Send a few details and I will reply within one working day. The first 15 minute chat is free, and there is no obligation." },
    { q: "Can I stay during the session?", a: "Yes. You are welcome to stay, especially at the start if that helps your child settle. We can work out what suits them best." },
    { q: "Will I know how my child is getting on?", a: "Yes. After every session I send a short note on what we covered and what to practise." },
  ],

  /** /pupil-area. Signposting only in v1: no auth on this site, Google Classroom is the login. */
  pupilArea: {
    enabled: true,
    // When appEnabled is true, sign in affordances point at the pupil app (appUrl).
    // When false, they point at Google Classroom directly (links[0].href or its fallback).
    appEnabled: false,
    appUrl: "https://pupils.growingmindstutoring.co",
    intro: "If we already work together, start here. Sign in to Google Classroom with the Google account you gave me. Homework, notes and your weekly links live there.",
    note: "There is nothing for your child to remember. Parents sign in. Your classroom is private to your family, and only you and I can see it.",
    links: [
      { icon: "graduation-cap", title: "Google Classroom", body: "Homework, marked work, my comments and the class stream. One classroom per child, private to your family.", cta: "Sign in with Google", href: "[GOOGLE CLASSROOM URL]", fallback: "https://classroom.google.com" },
      { icon: "pen-line", title: "Session whiteboard", body: "The shared board we draw on together. Every page from every session is saved here for revision.", cta: "Open your board", href: "[BITPAPER URL]", fallback: "https://bitpaper.io" },
      { icon: "monitor", title: "Join your session", body: "The video link for your slot. It is the same link every week, and it is also pinned in your Classroom.", cta: "Join the call", href: "[GOOGLE MEET URL]", fallback: "https://meet.google.com" },
    ],
    records: [
      "Homework, marked work and my comments stay in your Google Classroom, which doubles as your child's record of achievement. Whiteboard pages from each session are saved so we can pick up where we left off.",
      "Recordings, if you have consented to them, are short whiteboard clips in a Google Drive folder shared only with your family. You can ask me to delete anything at any time.",
    ],

    /** The single sign in funnel at the top of /pupil-area. The button needs
     *  Google's official "Sign in with Google" asset before launch; the letter
     *  mark in the design reference is a placeholder only. */
    signIn: {
      eyebrow: "Step one, every week",
      title: "Sign in to your child's classroom",
      body: "One tap with the Google account you already use. Your child's homework, marked work, whiteboard pages and session notes are all waiting inside, along with the video link for your slot.",
      cta: "Sign in with Google",
      reassurance: "Parents sign in, not children. Your child never needs an account.",
      onceInHeading: "Also pinned in Classroom",
    },

    safety: {
      heading: "Keeping your child's information safe",
      lead: "This is the part I am strictest about. The safest data is the data I never collect, so the list below is deliberately short.",
      cards: [
        { h: "No account for your child", p: "The parent signs in with their own Google account. Children under 13 do not get logins, so there is nothing for a child to lose or share." },
        { h: "What I hold, in full", p: "Your name, email and phone, your child's first name and year group, and my session notes. No surname, no date of birth, no home address on file." },
        { h: "No child faces, no video", p: "By default I record the whiteboard and my voice only, and only if you have said yes in writing. Consent can be withdrawn at any time." },
        { h: "UK or EU storage, then deleted", p: "Anything saved is stored in the UK or EU, shared by a revocable link with your family alone, and deleted after 12 months or when tutoring ends." },
      ],
      footnote: "Anything here can be deleted on request, and asking will never affect your child's tutoring. The full detail is in the privacy notice.",
    },
  },

  form: {
    accepting: {
      title: "Tell me a little about your child",
      lead: "Name, email and year group are enough. I reply within one working day. The first 15 minutes are free, and there is no contract.",
      submit: "Send and I will reply",
    },
    waitlist: {
      title: "Join the waitlist",
      lead: "I am full at the moment, but leave your details and you will be first to hear when a slot opens up.",
      submit: "Join the waitlist",
    },
    paused: {
      title: "Enquiries are closed for now",
      lead: "I am not taking on new pupils at the moment. The best thing to do is follow the Facebook page, where I post as soon as slots open up again.",
    },
    success: {
      title: "Thank you, that is with me",
      lead: "I will reply within one working day to arrange your free 15 minute chat. If you have not heard by then, check your junk folder, or email me or message me on Facebook.",
    },
    yearGroups: ["Reception", "Year 1", "Year 2", "Other"],
    modeOptions: [
      { id: "online", label: "Online" },
      { id: "at-mine", label: "At Sam's home in Waterlooville" },
      { id: "at-yours", label: "At our home" },
    ],
    consent: "I am happy for Sam to use these details to reply to my enquiry, as described in the privacy notice.",
    /** Pre-filled "How can I help?" text, keyed by the `enquiry` query parameter. */
    prefill: {
      "block-quote": "I'd like a quote for a block of six sessions.",
      chat: "I would like a free 15 minute chat about tutoring.",
      waterlooville: "I am looking for KS1 tutoring in or around Waterlooville.",
    } as Record<string, string>,
    childDataHint: "Please do not include your child's name or anything sensitive. Year group is all I need to begin.",
    messageOptional: "Optional. A sentence is enough, or leave this blank and I will still reply.",
    defaultMessage: "I would like a free 15 minute chat about tutoring.",
  },

  /** Keyed by status so <StatusBanner> can index it directly. */
  statusBanner: {
    accepting: null as string | null,
    waitlist: "I am currently full. Join the waitlist and I will be in touch as soon as a slot opens up.",
    paused: "Tutoring is paused for now. Follow the Facebook page for news of new slots.",
  },

  booking: {
    enabled: true,
    title: "Book a free 15 minute chat",
    body: "A short, friendly chat about how your child is getting on and what would help most. No commitment either way.",
    calUrl: "[CAL.COM URL]",
    nextHeading: "What happens after you send this",
    chatEyebrow: "The free chat",
    nextSteps: [
      "I read your message and reply within one working day.",
      "We arrange a free 15 minute chat, at a time that suits you.",
      "If it feels right, we book a first session. There is no contract.",
    ],
    chatHeading: "What we cover in the chat",
    chatPoints: [
      "How your child is getting on in Reception, Year 1 or Year 2",
      "What would help most, and which subject to start with",
      "Whether online, my home or your home would suit your family",
    ],
  },

  space: {
    eyebrow: "At my home",
    heading: "A quiet desk in Waterlooville",
    body: "If we meet at my home, we work here. The books and resources are ready, it is calm enough for a young child to settle, and there is off street parking. You are welcome to stay.",
    image: "/brand/tutoring-space.webp",
    imageAlt: "Sam's tutoring desk with phonics, early reading, maths and handwriting books, a tablet, coloured pencils and an Aa Bb notebook",
    caption: "The desk we use for sessions at my home in Waterlooville",
    cta: "Ask about sessions at my home",
    href: "/contact?mode=at-mine",
  },

  /** The one dark band a page is allowed, and the pale band directly above the
   *  footer. Both draw on this single set of fields. */
  footerCta: {
    kicker: "Not sure where to start?",
    body: "Send a few details and I will come back to you within one working day. The first 15 minute chat is free and there is no obligation.",
    primary: "Book a free 15 minute chat",
  },

  legal: {
    privacy: {
      title: "Privacy notice",
      updated: "October 2026",
      sections: [
        {
          h: "Who I am",
          p: "Growing Minds Tutoring is run by Sam Bryson, a self employed qualified teacher based in Waterlooville. I am the data controller for the information described here. You can reach me at hello@growingmindstutoring.co.",
        },
        {
          h: "What I collect",
          p: "From the enquiry form: your name, email address, optional phone number, your child's year group, the subjects and session type you are interested in, and your message. Once tutoring starts: your child's first name and my session notes. Please do not send me anything more than that. I do not collect dates of birth, medical records or school reports unless you choose to share something relevant, in which case I keep only what I need.",
        },
        {
          h: "Why I collect it, and my lawful basis",
          p: "To reply to your enquiry and to deliver tutoring. My lawful basis is legitimate interests for responding to an enquiry, and contract for delivering sessions you have booked. Recordings rely on your consent, which is separate and optional.",
        },
        {
          h: "Children's data",
          p: "My pupils are under 13, so the ICO Children's Code applies and I keep collection to the minimum described above. There is no profiling, no advertising and no sharing with third parties for their own purposes.",
        },
        {
          h: "Recordings",
          p: "Sessions are only recorded with your written consent. By default I record the whiteboard and my voice, not video of your child. Recordings are stored in the UK or EU, shared only with your family through a link that can be revoked, and deleted after 12 months or when tutoring ends.",
        },
        {
          h: "How long I keep things",
          p: "Enquiries that do not lead to tutoring are deleted within six months. Pupil records and session notes are deleted 12 months after tutoring ends. Invoices are kept for six years because HMRC requires it.",
        },
        {
          h: "Who else sees it",
          p: "Only the services that run the website and my email: the enquiry form provider, my email provider and, if you book a call, the booking tool. Each processes data on my instructions only. No one buys or receives your details for marketing.",
        },
        {
          h: "Your rights",
          p: "You can ask me for a copy of what I hold, ask me to correct or delete it, or withdraw consent for recordings at any time. Email me and I will respond within one month. If you are not happy with how I have handled it you can complain to the Information Commissioner's Office at ico.org.uk.",
        },
      ],
    },
    terms: {
      title: "Tutoring terms",
      updated: "October 2026",
      sections: [
        {
          h: "1. Booking a session",
          p: "Sessions are agreed directly between us, by message, email or phone. A regular weekly slot is held for your child as long as sessions continue. There is no contract and no minimum commitment.",
        },
        {
          h: "2. Payment",
          p: "Payment is by bank transfer, either after each session or in advance for a block of six. Details are on the invoice I send. Block prices are available on request, and I will confirm how long a block is valid for when I send your quote.",
        },
        {
          h: "3. Cancellations",
          p: "Please give 24 hours notice where you can and there is nothing to pay. Cancellations inside 24 hours are charged in full, because the slot cannot be filled. If your child is unwell, tell me and we will rearrange, no charge. If I have to cancel, the session is rescheduled or refunded.",
        },
        {
          h: "4. Face to face sessions",
          p: "For sessions at your home, a parent or carer must be in the property throughout. I do not transport children under any circumstances. For sessions at my home, you are welcome to stay and the address is shared once we have spoken.",
        },
        {
          h: "5. Safeguarding",
          p: "I hold an Enhanced DBS certificate on the Update Service and follow the safeguarding practice expected of a qualified teacher. If I ever have a concern about a child's welfare I have a duty to raise it with the appropriate local authority service, and I would normally discuss it with you first.",
        },
        {
          h: "6. Recordings",
          p: "Nothing is recorded without your written consent, which you can withdraw at any time without affecting the tutoring. Recordings are whiteboard and audio by default, shared only with your family through a link I can revoke, and deleted after 12 months or at the end of tutoring, whichever comes first.",
        },
        {
          h: "7. Progress",
          p: "I will be honest about progress, including when I think tutoring is no longer needed or when your child would be better served by a specialist. I cannot guarantee a particular outcome, level or test result.",
        },
      ],
    },
  },
} as const;

export type Site = typeof site;
