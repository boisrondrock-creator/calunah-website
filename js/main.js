/* ============================================================
   CALUNAH Website, main.js  v3.0
   Club des Alumni de l'Université Adventiste d'Haïti
   501(c)(3) Non-Profit Organization
   ============================================================ */

'use strict';

/* ============================================================
   CALUNAH_CONFIG, Edit all site content here
   ============================================================ */
const CALUNAH_CONFIG = {

  /* ---------- Social Media Links ---------- */
  social: {
    facebook:  'https://www.facebook.com/calunah',
    instagram: 'https://www.instagram.com/calunah',
    twitter:   'https://twitter.com/calunah',
    youtube:   'https://www.youtube.com/channel/UCGtzefrtPJdErdghKKA2E8g'
  },

  /* ---------- Hero Stats ---------- */
  stats: [
    { value: 1993, label: 'Founded',            suffix: '',  icon: 'fas fa-calendar-alt'      },
    { value: window.CALUNAH_YEARS || 33, label: 'Years of Service',   suffix: '+', icon: 'fas fa-history'           },
    { value: 500,  label: 'Active Members',     suffix: '+', icon: 'fas fa-users'             },
    { value: 6,    label: 'Active Chapters',     suffix: '',  icon: 'fas fa-globe'             },
    { value: 100,  label: 'Projects Funded',    suffix: '+', icon: 'fas fa-hand-holding-heart'}
  ],

  /* ---------- Executive Committee ---------- */
  committee: [
    {
      name:     'Lynouse D. Saint Louis',
      role:     'Chairwoman and Co-Founder',
      icon:     'fa-gavel',
      bio:      'Providing leadership and governance oversight for CALUNAH, guiding the organization\'s strategic vision and institutional integrity.',
      photo:    'images/team/2027/chairwoman.webp',
      email:    'editor@calunah.org',
      initials: 'LS'
    },
    {
      name:     'Nadine Benoit',
      role:     'Executive President',
      icon:     'fa-crown',
      bio:      'Leading CALUNAH\'s mission to unite and empower UNAH alumni worldwide through education, fellowship, and dedicated service.',
      photo:    'images/team/2027/president.webp',
      email:    'president@calunah.org',
      initials: 'NB'
    },
    {
      name:     'Ethny Obas',
      role:     'Executive Vice President',
      icon:     'fa-shield-halved',
      bio:      'Supporting organizational leadership, coordinating chapter development, and ensuring CALUNAH\'s vision is executed across all regions.',
      photo:    'images/team/2027/vice-president.webp',
      email:    'vp@calunah.org',
      initials: 'EO'
    },
    {
      name:     'Yannick Nozil',
      role:     'Executive Secretary',
      icon:     'fa-file-pen',
      bio:      'Managing official records, correspondence, and the organizational calendar to maintain operational excellence across all CALUNAH initiatives.',
      photo:    'images/team/secretary.avif',
      email:    'secretary@calunah.org',
      initials: 'YN'
    },
    {
      name:     'Valentine Bossous',
      role:     'Assistant Secretary',
      icon:     'fa-file-lines',
      bio:      'Assisting in the management of organizational records, meeting minutes, and administrative communications.',
      photo:    'images/team/2027/asst-secretary.webp',
      email:    'asst.secretary@calunah.org',
      initials: 'VB'
    },
    {
      name:     'Jacquelin Germian',
      role:     'Executive Treasurer',
      icon:     'fa-coins',
      bio:      'Overseeing CALUNAH\'s financial stewardship, budgeting, and 501(c)(3) compliance to maximize impact for our mission.',
      photo:    'images/team/treasurer.avif',
      email:    'treasurer@calunah.org',
      initials: 'JG'
    },
    {
      name:     'Witly Paul',
      role:     'Finance Controller',
      icon:     'fa-chart-line',
      bio:      'Monitoring financial operations, overseeing expenditures, and ensuring fiscal accountability across all CALUNAH programs.',
      photo:    'images/team/finance-controller.avif',
      email:    'finance@calunah.org',
      initials: 'WP'
    },
    {
      name:     'Moselle Bossous',
      role:     'Communications Director',
      icon:     'fa-bullhorn',
      bio:      'Amplifying CALUNAH\'s voice through digital media, newsletters, and strategic communications campaigns across the diaspora.',
      photo:    'images/team/2027/communications.webp',
      email:    'comms@calunah.org',
      initials: 'MB'
    },
    {
      name:     'Ivaline O. Charles',
      role:     'Membership Director',
      icon:     'fa-users',
      bio:      'Growing and strengthening our member community through engagement, recruitment, and retention strategies across all chapters.',
      photo:    'images/team/2027/membership.webp',
      email:    'membership@calunah.org',
      initials: 'IC'
    },
    {
      name:     'Marthejerry Leveille',
      role:     'Fundraising Director',
      icon:     'fa-hand-holding-heart',
      bio:      'Leading fundraising campaigns and donor outreach that support scholarships and student programs at UNAH.',
      photo:    'images/team/2027/fundraising.webp',
      email:    '',
      initials: 'ML'
    },
    {
      name:     'Rock E. Boisrond',
      role:     'IT Director',
      icon:     'fa-laptop-code',
      bio:      'Leading CALUNAH\'s digital infrastructure, website development, and technology initiatives to advance the organization\'s online presence.',
      photo:    'images/team/2027/it-director.webp',
      email:    'it@calunah.org',
      initials: 'RB'
    },
    {
      name:     'Judith Jean-Baptiste',
      role:     'Chaplain',
      icon:     'fa-hands-praying',
      bio:      'Providing spiritual guidance and pastoral care to the CALUNAH community, grounding our work in faith and shared purpose.',
      photo:    'images/team/chaplain.avif',
      email:    'chaplain@calunah.org',
      initials: 'JJ'
    },
    {
      name:     'Mackensdy Dorméus',
      role:     'Executive Board Member',
      icon:     'fa-user-tie',
      bio:      'Serving on the Executive Board while leading the New York Chapter as its President.',
      photo:    'images/team/2027/board-member.webp',
      email:    'ny@calunah.org',
      initials: 'MD'
    },
    {
      name:     'Becel Dubreuze Jr.',
      role:     'Advisor',
      icon:     'fa-lightbulb',
      bio:      'Contributing strategic counsel and institutional knowledge to support CALUNAH\'s leadership and long-term organizational growth.',
      photo:    'images/team/advisor-becel.avif',
      email:    'advisors@calunah.org',
      initials: 'BD'
    },
    {
      name:     'Huguette Perpignan-Michel',
      role:     'Advisor',
      icon:     'fa-lightbulb',
      bio:      'Offering experienced guidance and advocacy to advance CALUNAH\'s mission across the Haitian diaspora and beyond.',
      photo:    'images/team/advisor-huguette.avif',
      email:    'advisors@calunah.org',
      initials: 'HP'
    },
    {
      name:     'Assel Jean-Pierre Sr.',
      role:     'IT and Media Consultant',
      icon:     'fa-video',
      bio:      'Advising CALUNAH on information technology and media, from digital tools to the way our story is shared.',
      photo:    'images/team/2027/it-media.webp',
      email:    '',
      initials: 'AJ'
    },
    {
      name:     'Gueus Robert',
      role:     'E-Newsletter Consultant',
      icon:     'fa-newspaper',
      bio:      'Lending editorial counsel to CALUNAH\'s e-newsletter, sharing news, events and stories with alumni worldwide.',
      photo:    'images/team/newsletter-editor.avif',
      email:    'newsletter@calunah.org',
      initials: 'GR'
    }
  ],

  /* ---------- Chapter Presidents ---------- */
  // icon: FontAwesome class  |  iconEmoji: use an emoji in the badge instead
  chapters: [
    { city: 'New York',        country: 'New York, USA',            flag: '🇺🇸', abbr: 'NY',  color1: '#002868', color2: '#BF0A30', icon: '', iconEmoji: '🍎', president: 'Mackensdy Dorméus', photo: 'images/chapters/new-york.avif',        contact: 'ny@calunah.org'        },
    { city: 'New England',     country: 'CT · MA · RI, USA',        flag: '🇺🇸', abbr: 'NE',  color1: '#0C234B', color2: '#A51C30', icon: '', iconEmoji: '🦞', president: 'Gregory Meleance',  photo: 'images/chapters/new-england.avif',     contact: 'ne@calunah.org'     },
    { city: 'DMV Region',      country: 'DC · Maryland · Virginia', flag: '🇺🇸', abbr: 'DMV', color1: '#003087', color2: '#D4212D', icon: '', iconEmoji: '🏛️', president: 'Ivaline Charles',   photo: 'images/chapters/dmv.avif',             contact: 'dmv@calunah.org'            },
    { city: 'South Florida',   country: 'Florida, USA',             flag: '🇺🇸', abbr: 'FL',  color1: '#005F9E', color2: '#F4830A', icon: '', iconEmoji: '🌴', president: 'Gregere Figaro',    photo: 'images/chapters/south-florida.avif',   contact: 'southfl@calunah.org'   },
    { city: 'Central Florida', country: 'Florida, USA',             flag: '🇺🇸', abbr: 'FL',  color1: '#006E51', color2: '#F4830A', icon: '', iconEmoji: '🚀', president: 'Rose Ercie Louis',  photo: 'images/chapters/central-florida.avif', contact: 'centralfl@calunah.org' },
    { city: 'Georgia',         country: 'Georgia, USA',             flag: '🇺🇸', abbr: 'GA',  color1: '#BA0C2F', color2: '#C4A826', icon: '', iconEmoji: '🍑', president: 'Rock E. Boisrond',  photo: 'images/chapters/georgia.webp',         contact: 'ga@calunah.org'        }
  ],

  /* ---------- Donors & Partners ---------- */
  donors: { platinum: [], gold: [], silver: [] },

  // Scholar stories, testimonials, and partner logos are admin-managed and
  // load from data/*.json. Empty by default so each section stays hidden
  // until real content is added (no placeholder people on a live site).
  scholars:     [],
  testimonials: [],
  partners:     [],

  /* ---------- Membership Tiers ---------- */
  membership: [
    {
      tier:     'Student',
      price:    '$0',
      period:   'per year',
      icon:     'fas fa-graduation-cap',
      color:    '#4caf50',
      features: [
        'CALUNAH digital newsletter',
        'Access to alumni network',
        'Invitation to virtual events',
        'UNAH alumni email directory'
      ],
      cta:      'Join Free',
      featured: false
    },
    {
      tier:     'Associate',
      price:    '$25',
      period:   'per year',
      icon:     'fas fa-user',
      color:    '#c9a227',
      features: [
        'Everything in Student',
        'Membership certificate',
        'Chapter meeting access',
        'Mentorship opportunities'
      ],
      cta:      'Become a Member',
      featured: false
    },
    {
      tier:     'Full Member',
      price:    '$50',
      period:   'per year',
      icon:     'fas fa-star',
      color:    '#c9a227',
      features: [
        'Everything in Associate',
        'Official CALUNAH ID card',
        'Eligibility for leadership roles',
        'Scholarship nomination rights',
        'Priority event registration',
        'Annual gala invitation'
      ],
      cta:      'Join Now',
      featured: true
    },
    {
      tier:     'Sustaining',
      price:    '$100',
      period:   'per year',
      icon:     'fas fa-crown',
      color:    '#e5a020',
      features: [
        'Everything in Full Member',
        'Recognition in annual report',
        'Donor wall listing',
        'Private leadership briefings',
        'Dedicated liaison contact',
        'Legacy plaque eligibility'
      ],
      cta:      'Sustain Our Mission',
      featured: false
    }
  ],

  /* ---------- Livestream Settings ---------- */
  livestream: {
    active:       false,                   // ← set to true when you go live
    platform:     'youtube',              // 'youtube' | 'facebook' | 'instagram'
    youtubeId:    'live_stream_id_here',  // YouTube live video/stream ID
    facebookUrl:  'https://www.facebook.com/calunah/live',
    instagramUrl: 'https://www.instagram.com/calunah/',
    nextStream: {
      date:     'June 21, 2026',
      time:     '5:30 PM EDT',
      title:    'Blooming Minds: High Tea Fundraiser 2026, LIVE Broadcast',
      platform: 'YouTube Live'
    }
  },

  /* ---------- Events ---------- */
  events: [
    {
      id:          'saturdaygiving2026',
      title:       'Saturday Giving, Blooming Minds: Growing in Knowledge, Rooted in Faith',
      date:        'November 21, 2026',
      time:        '5:00 PM to 7:30 PM',
      location:    'Virtual, YouTube & Facebook Live',
      flyer:       'images/events/saturdaygiving2026.jpg',
      tags:        ['Fundraiser', 'Giving', 'Scholarships', 'Virtual'],
      description: 'CALUNAH Executive presents Saturday Giving with the theme: Blooming Minds, Growing in Knowledge, Rooted in Faith. Your generosity funds scholarships and a Boys\' Dorm Worship Room at UNAH.',
      fullInfo:    'CALUNAH Executive presents Saturday Giving with the theme: Blooming Minds, Growing in Knowledge, Rooted in Faith.\n\nSaturday, November 21st, 2026 | 5:00 PM to 7:30 PM\n\nOur Mission:\n• Scholarships: Investing in Students. Building Futures.\n• Boys\' Dorm Worship Room: Creating a Space for Faith, Prayer & Worship.\n\nWatch live on:\n📺 YouTube: @calunahexecutive4985\n📘 Facebook: @calunahexecutive\n\nSupport us at www.calunah.org/donate. Your Donation Matters!',
      ticketUrl:   '',
      ctaLabel:    'Donate',
      upcoming:    true
    },
    {
      id:          'hightea2026',
      title:       'Blooming Minds: Giving Back for Education',
      date:        'June 21, 2026',
      time:        '5:30 PM to 9:30 PM',
      location:    'Holy Trinity Reception Center, Orlando, FL',
      flyer:       'images/events/hightea2026.jpg',
      tags:        ['High Tea', 'Fundraiser', 'Education'],
      description: 'An elegant High Tea fundraising evening to support education. Featuring keynote speaker Modoline Altenor, Esq., MC Marjory Sheba, and live performances by Emmanuel Garilus, JP Sonics, Marielle Donatien & Stephanie Garilus.',
      fullInfo:    'Join CALUNAH for Blooming Minds, an upscale High Tea Fundraising Event raising funds for education. Keynote: Modoline Altenor, Esq. | MC: Marjory Sheba. Featured Performers: Emmanuel Garilus (Saxophonist), JP Sonics (Classic Band), Marielle Donatien (Solo Artist), Stephanie Garilus (Solo Artist). 📍 1217 Trinity Woods Ln, Orlando, FL 32751. 🎟 $60 Advance · $30 Children under 12 · $70 At the Door.',
      tickets: [
        { label: 'Advance',     price: 60, note: 'General admission',  url: 'https://www.paypal.com/donate?business=donate%40calunah.org&amount=60&currency_code=USD&item_name=Blooming+Minds+2026+Advance+Ticket' },
        { label: 'Children',    price: 30, note: 'Under 12 years old', url: 'https://www.paypal.com/donate?business=donate%40calunah.org&amount=30&currency_code=USD&item_name=Blooming+Minds+2026+Children+Ticket' },
        { label: 'At the Door', price: 70, note: 'Available at venue', url: '' }
      ],
      ticketUrl:   '',
      ctaLabel:    'Get Tickets',
      upcoming:    true
    },
    {
      id:          'georgia2025',
      title:       'Georgia Chapter Installation',
      date:        'February 22, 2025',
      time:        'Meet & Greet Luncheon',
      location:    'Ebenezer SDA Church, Atlanta, GA',
      flyer:       'images/community/georgia-1.webp',
      tags:        ['Chapter', 'Installation', 'Georgia', 'Community'],
      description: 'A new CALUNAH chapter was established in Atlanta, Georgia, growing our reach across the states and carrying on the mission and vision of CALUNAH through a Meet & Greet luncheon.',
      fullInfo:    'As a nonprofit organization, CALUNAH believes in growing and reaching out to all alumni around the states. A new chapter was officially established on February 22, 2025 at Ebenezer SDA Church in Atlanta, Georgia, with the ultimate goal to carry on the Mission and Vision of CALUNAH. The installation was celebrated through a Meet & Greet amid a luncheon, welcoming alumni in the Georgia area into the CALUNAH family.',
      ticketUrl:   '',
      ctaLabel:    'View Photos',
      upcoming:    false
    },
    {
      id:          'prayer2025',
      title:       '3-Day Prayer Session for Haiti',
      date:        'April 2 to 4, 2025',
      time:        '7:30 PM to 8:30 PM EDT',
      location:    'Virtual, Zoom',
      flyer:       'images/events/prayer2025.webp',
      tags:        ['Prayer', 'Spiritual', 'Virtual', 'Haiti'],
      description: 'CALUNAH lifted up heartfelt prayers for Haiti, for peace, healing, and strength in the midst of hardship. Three nights of intercession uniting all chapters in one voice before God.',
      fullInfo:    'As uncertainty was being faced among Haitian immigrants, CALUNAH launched a three-day Prayer Session with the participation of all chapters, calling on God for Forgiveness & Reconciliation (Wednesday), Physical, Emotional & Spiritual Healing (Thursday), and Protection & Deliverance (Friday). 📍 Via Zoom · Meeting ID: 898 1400 5387 · Passcode: prayers · "The prayer of a righteous person is powerful and effective." James 5:16. As a faithful God, HE CAME THROUGH!',
      ticketUrl:   '',
      ctaLabel:    'View Recap',
      upcoming:    false
    },
    {
      id:          'backpack2025',
      title:       'Backpack Drive Community Service',
      date:        'October 26, 2025',
      time:        'All Day',
      location:    'Multiple Chapters, Nationwide',
      flyer:       'images/events/backpack2025.webp',
      tags:        ['Community Service', 'Education', 'Chapters'],
      description: 'CALUNAH launched a Backpack Drive Community Service event just before school opened, taking place simultaneously across all chapters on the same day, reaching out a hand to children in need across different states.',
      fullInfo:    'It was a great success where hundreds and hundreds of backpacks were given to different communities. A smile was surely put on many children\'s faces, and a burden lifted upon many parents getting ready for back to school. The event took place simultaneously through the participation of all chapters, on the same day, in different states, uniting CALUNAH in one powerful act of service.',
      ticketUrl:   '',
      ctaLabel:    'View Photos',
      upcoming:    false
    },
    {
      id:          'saturdaygiving2024',
      title:       'Saturday Giving Event',
      date:        'November 30, 2024',
      time:        '5:30 PM',
      location:    'Virtual, YouTube & Facebook Live',
      flyer:       'images/events/saturdaygiving2024.webp',
      tags:        ['Fundraiser', 'Giving', 'Scholarships', 'Community'],
      description: 'Our community came together for the Saturday Giving Event, a heartfelt initiative raising funds for student scholarships, campus maintenance, building upgrades, new computers, and essential resources that enhance learning and growth.',
      fullInfo:    'On November 30, 2024, CALUNAH Executive presented the Saturday Giving Event broadcast live on YouTube and Facebook. The event raised funds for: Scholarships · Renovation & Maintenance · Monitors / Computers · and much more. Thanks to the incredible generosity of donors, partners, and volunteers, the event made a lasting impact that will continue to benefit our school community for years to come. 📺 Broadcast on CALUNAH Executive YouTube & Facebook platforms.',
      ticketUrl:   '',
      ctaLabel:    'View Recap',
      upcoming:    false
    },
    {
      id:          'gala2024',
      title:       'Annual Fundraising Gala 2024',
      date:        'December 7, 2024',
      time:        '7:00 PM EST',
      location:    'Miami, FL',
      flyer:       'images/events/gala2024.avif',
      tags:        ['Gala', 'Fundraiser', 'Annual'],
      description: 'The joy of coming together for a shared purpose was palpable throughout the evening. Each story shared, each laugh exchanged, and each bid placed built a powerful narrative of hope and progress for UNAH education.',
      fullInfo:    'We extend our deepest gratitude to everyone who helped make this event a success, our sponsors, donors, attendees, and dedicated volunteers. Your support ensures that our mission to support UNAH education initiatives continues to grow and thrive.\n\nLooking back on the evening, it\'s clear that community power is real. Events like these serve as reminders that when we unite, we achieve amazing things. The stories shared during the gala were not just anecdotes, they were poignant reminders of the lives we touch and the change we can create.\n\nThank you to everyone who participated, supported, and believed in our mission. Together, we are not just a community, we are a force for good. Here\'s to many more evenings of impact!',
      ticketUrl:   '',
      ctaLabel:    'See Photos',
      upcoming:    false
    }
  ],

  /* ---------- Gallery ---------- */
  gallery: [
    { src: 'images/campus/build/12.jpg', caption: 'Boys Dormitory building under construction, UNAH',        cat: 'build' },
    { src: 'images/campus/build/7.jpg',  caption: 'Marble sinks installed in new UNAH dormitory bathroom',   cat: 'build' },
    { src: 'images/campus/build/8.jpg',  caption: 'Marble shower stalls being built in UNAH dormitory',      cat: 'build' },
    { src: 'images/campus/build/9.jpg',  caption: 'Dormitory shower facility progress, UNAH campus',         cat: 'build' },
    { src: 'images/campus/build/11.jpg', caption: 'Marble shower with plumbing installed, UNAH dormitory',   cat: 'build' },
    { src: 'images/campus/build/10.jpg', caption: 'Furnished student room ready in new UNAH dormitory',      cat: 'build' },
    { src: 'images/campus/main-building.jpg',    caption: 'Auditorium Michel Toussaint, UNAH',  cat: 'campus'    },
    { src: 'images/campus/aerial-2.jpg',         caption: 'UNAH Campus, Aerial Skyview',        cat: 'campus'    },
    { src: 'images/campus/aerial-1.jpg',         caption: 'UNAH Campus, Aerial View',           cat: 'campus'    },
    { src: 'images/campus/auditorium.jpg',       caption: 'UNAH Campus, Academic Building',     cat: 'campus'    },
    { src: 'images/campus/campus-path.jpg',      caption: 'UNAH Campus, Pathways',              cat: 'campus'    },
    { src: 'images/community/backpack-cover.webp', caption: 'Backpack Drive 2025, Community Service', cat: 'community' },
    { src: 'images/community/backpack-1.webp',   caption: 'Backpack Drive 2025, Giving Backpacks to Children',  cat: 'community' },
    { src: 'images/community/backpack-2.webp',   caption: 'Backpack Drive 2025, Chapter Volunteers',            cat: 'community' },
    { src: 'images/community/backpack-3.webp',   caption: 'Backpack Drive 2025, Smiles Across Communities',     cat: 'community' },
    { src: 'images/community/backpack-4.webp',   caption: 'Backpack Drive 2025, Hundreds of Backpacks Given',   cat: 'community' },
    { src: 'images/community/backpack-5.webp',   caption: 'Backpack Drive 2025, Nationwide Chapters United',    cat: 'community' },
    { src: 'images/community/backpack-6.jpg',    caption: 'Backpack Drive 2025, Back to School Ready',          cat: 'community' },
    { src: 'images/community/backpack-7.webp',   caption: 'Backpack Drive 2025, Impact in the Community',       cat: 'community' },
    { src: 'images/events/hightea2026.jpg',      caption: 'Blooming Minds, High Tea Fundraiser 2026',   cat: 'events'    },
    { src: 'images/events/backpack2025.webp',       caption: 'Backpack Drive Community Service 2025',        cat: 'events'    },
    { src: 'images/events/saturdaygiving2024.webp', caption: 'Saturday Giving Event, November 30, 2024',   cat: 'events'    },
    { src: 'images/events/gala2024.avif',           caption: 'Annual Fundraising Gala 2024, Miami, FL',     cat: 'events'    },
    { src: 'images/events/prayer2025.webp',      caption: '3-Day Prayer Session for Haiti, April 2025',  cat: 'events'    },
    { src: 'images/community/georgia-1.webp',   caption: 'Georgia Chapter Installation, Feb 2025',      cat: 'community' },
    { src: 'images/community/georgia-2.webp',   caption: 'Georgia Chapter, Meet & Greet Luncheon',      cat: 'community' },
    { src: 'images/community/georgia-3.webp',   caption: 'Georgia Chapter, Ebenezer SDA Church, Atlanta', cat: 'community' },
    { src: 'images/community/georgia-4.webp',   caption: 'Georgia Chapter, Alumni Gathering',           cat: 'community' },
    { src: 'images/community/georgia-5.webp',   caption: 'Georgia Chapter, New Members Welcomed',       cat: 'community' },
    { src: 'images/community/georgia-6.webp',   caption: 'Georgia Chapter, Celebration & Fellowship',   cat: 'community' },
    { src: 'images/community/georgia-7.webp',   caption: 'Georgia Chapter, CALUNAH Family Grows',       cat: 'community' },
    { src: 'images/community/georgia-8.webp',   caption: 'Georgia Chapter, Installation Ceremony',      cat: 'community' },
    { src: 'images/community/georgia-9.webp',   caption: 'Georgia Chapter, United in Mission',          cat: 'community' },
  ],

  /* ---------- Videos ---------- */
  featuredVideo: {
    youtubeId:   'DFaJBNtm8jg',
    title:       'CALUNAH Saturday Giving 2025',
    description: 'Relive our 2025 Saturday Giving fundraiser broadcast live, raising funds for student scholarships, campus renovation, monitors, computers, and essential resources for UNAH students.'
  },
  videos: [
    { youtubeId: 'pPEFGn-W2s0', title: 'CALUNAH Saturday Giving Fundraiser 2024', description: 'Our Saturday Giving event broadcast live on YouTube & Facebook, November 26, 2024.' }
  ],

  /* ---------- e-Newsletter Issues ---------- */
  newsletters: [
    { title: 'Perspectives, Spring 2026', date: 'Spring 2026', pdf: 'data/perspectives-spring-2026.pdf', cover: 'images/newsletter-cover.jpg', preview: 'High Tea fundraiser, scholarship spotlights, alumni stories, chapter updates & community impact.', featured: true },
  ]
  /* More issues will be added as they are published */

}; // end CALUNAH_CONFIG


/* ============================================================
   UTILITY HELPERS
   ============================================================ */
const qs  = (sel, ctx) => (ctx || document).querySelector(sel);
const qsa = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];


/* ============================================================
   NEW YEAR 2027 KEEPSAKE VIDEO
   ============================================================ */
const NY_VIDEO       = 'images/keepsake-2027.mp4';
const NY_POPUP_UNTIL = new Date(2027, 1, 1);   // the welcome window retires after January 31, 2027

function initNewYear() {
  /* Section player: the cover shows first, one press starts it with sound */
  const video = qs('#ny-video');
  const play  = qs('#ny-play');
  if (video && play) {
    play.addEventListener('click', () => video.play().catch(() => {}));
    video.addEventListener('play', () => { play.hidden = true; video.controls = true; });
  }

  /* Welcome window: not for deep links, returns from other pages or ticket checkout */
  const modal  = qs('#ny-modal');
  const params = new URLSearchParams(location.search);
  if (!modal || new Date() >= NY_POPUP_UNTIL || location.hash || params.get('ref') === 'back' || params.has('ticket')) return;
  try { if (sessionStorage.getItem('calunah-ny2027')) return; } catch (e) {}

  const clip  = qs('#ny-modal-video');
  const watch = qs('#ny-modal-watch');
  let lastFocus = null;

  function close() {
    modal.classList.remove('open');
    clip.pause();
    clip.removeAttribute('src');   // stops the download
    clip.load();
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    setTimeout(() => { modal.hidden = true; }, 400);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const items = [...modal.querySelectorAll('button:not([hidden]), video[controls]')];
    const first = items[0], last = items[items.length - 1];
    if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open() {
    try { sessionStorage.setItem('calunah-ny2027', '1'); } catch (e) {}
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    void modal.offsetWidth;        // lets the fade in run
    modal.classList.add('open');
    clip.src = NY_VIDEO;
    const saveData = navigator.connection && navigator.connection.saveData;
    const calm     = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!saveData && !calm) { clip.muted = true; clip.play().catch(() => {}); }
    qs('#ny-close').focus();
    document.addEventListener('keydown', onKey);
  }

  watch.addEventListener('click', () => {
    watch.hidden  = true;
    clip.controls = true;
    clip.muted    = false;
    clip.currentTime = 0;
    clip.play().catch(() => {});
  });
  qs('#ny-close').addEventListener('click', close);
  qs('#ny-continue').addEventListener('click', close);
  qs('#ny-read').addEventListener('click', () => {
    lastFocus = null;   // the reader moves on to the letters, not back to where they were
    close();
    const letters = qs('#ny-message');
    letters.setAttribute('tabindex', '-1');
    jumpToTarget(() => letters.getBoundingClientRect().top + window.scrollY - 80);
    letters.focus({ preventScroll: true });
  });
  modal.addEventListener('click', e => { if (e.target === modal) close(); });

  /* Wait for the opening animation to finish */
  const splash = qs('#splash');
  const timer  = setInterval(() => {
    if (splash && splash.isConnected && !splash.classList.contains('hidden') && splash.style.display !== 'none') return;
    clearInterval(timer);
    setTimeout(open, 900);
  }, 250);
}


/* ============================================================
   1. SPLASH SCREEN
   ============================================================ */
function initSplash() {
  const splash  = qs('#splash');
  if (!splash) return;

  /* Skip the intro when returning from a sub-page (privacy, terms, annual report, etc.) */
  if (new URLSearchParams(location.search).get('ref') === 'back') {
    splash.style.display = 'none';
    document.body.style.overflow = '';
    const nlBack = document.querySelector('.nav-logo-wrap');
    if (nlBack) nlBack.classList.add('nav-logo-spin');
    return;
  }

  document.body.style.overflow = 'hidden';

  const video   = qs('#intro-video');
  const barTop  = qs('.intro-bar-top');
  const barBot  = qs('.intro-bar-bot');
  const flash   = qs('#intro-flash');
  const title   = qs('#intro-title');
  const skipBtn = qs('#intro-skip');
  const sndBtn  = qs('#intro-sound');
  let   exited  = false;

  function exitSplash() {
    if (exited) return;
    exited = true;
    if (video) video.pause();
    if (barTop) { barTop.classList.remove('in'); barTop.classList.add('out'); }
    if (barBot) { barBot.classList.remove('in'); barBot.classList.add('out'); }
    splash.classList.add('hidden');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (splash.parentNode) splash.remove();
      const nl = document.querySelector('.nav-logo-wrap');
      if (nl) nl.classList.add('nav-logo-spin');
    }, 2200);
  }

  // T+200ms — bars glide in from edges
  setTimeout(() => {
    if (barTop) barTop.classList.add('in');
    if (barBot) barBot.classList.add('in');

    // T+900ms — video fades up and plays
    setTimeout(() => {
      if (video) {
        video.classList.add('on');
        const p = video.play();
        if (p) p.catch(() => setTimeout(exitSplash, 1500));
      }
      // Sound toggle appears after 1s
      setTimeout(() => { if (sndBtn) sndBtn.classList.add('on'); }, 1000);
      // Skip button after 2.5s
      setTimeout(() => { if (skipBtn) skipBtn.classList.add('on'); }, 2500);
      // Title rises from below at 7s (logo nearly assembled)
      setTimeout(() => { if (title) title.classList.add('on'); }, 7000);
      // Cinematic push-in on video at 8s
      setTimeout(() => { if (video) video.classList.add('zoom'); }, 8000);
    }, 700);
  }, 200);

  if (video) {
    video.addEventListener('ended', () => setTimeout(exitSplash, 600));
    video.addEventListener('error',  () => setTimeout(exitSplash, 400));
  }

  if (sndBtn) {
    sndBtn.addEventListener('click', () => {
      if (!video) return;
      video.muted = !video.muted;
      sndBtn.querySelector('i').className = video.muted
        ? 'fas fa-volume-mute' : 'fas fa-volume-high';
    });
  }

  if (skipBtn) skipBtn.addEventListener('click', exitSplash);

  setTimeout(exitSplash, 60000); // hard fallback
}


/* ============================================================
   2. CANVAS PARTICLE BURST (splash background)
   ============================================================ */
function initParticles() {
  const canvas = qs('#particles-canvas');   // matches id="particles-canvas" in HTML
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 1.2;
      this.vy = (Math.random() - 0.5) * 1.2;
      this.r  = Math.random() * 2.5 + 0.5;
      this.a  = Math.random() * 0.6 + 0.2;
      this.da = (Math.random() - 0.5) * 0.015;
      this.gold = Math.random() > 0.5;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.a += this.da;
      if (this.a <= 0.05 || this.a >= 0.85) this.da *= -1;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.gold
        ? `rgba(201,162,39,${this.a})`
        : `rgba(255,255,255,${this.a * 0.5})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 90; i++) particles.push(new Particle());

  let particleActive = true;
  // Stop the particle loop when splash hides to free CPU
  const splashEl = qs('#splash');
  if (splashEl) {
    const obs = new MutationObserver(() => {
      if (splashEl.classList.contains('hidden') || !splashEl.isConnected) {
        particleActive = false;
        obs.disconnect();
      }
    });
    obs.observe(splashEl, { attributes: true, childList: true });
  }

  (function loop() {
    if (!particleActive) return; // stop drawing once splash is gone
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
}


/* ============================================================
   3. HERO SLIDER (Ken Burns CSS + JS cycling)
   ============================================================ */
function initHeroSlider() {
  const slides = qsa('.hero-slide');
  const dots   = qsa('.hdot');
  const prev   = qs('#hero-prev');
  const next   = qs('#hero-next');
  if (!slides.length) return;

  let cur = 0;
  let timer;

  function goTo(i) {
    slides[cur].classList.remove('active');
    dots[cur] && dots[cur].classList.remove('active');
    cur = ((i % slides.length) + slides.length) % slides.length;
    slides[cur].classList.add('active');
    dots[cur] && dots[cur].classList.add('active');
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(cur + 1), 6500);
  }

  // HTML already has .active on slide[0], ensure dots match
  dots[0] && dots[0].classList.add('active');

  prev && prev.addEventListener('click', () => { goTo(cur - 1); startAuto(); });
  next && next.addEventListener('click', () => { goTo(cur + 1); startAuto(); });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAuto(); });
  });

  startAuto();
}


/* ============================================================
   4. NAVIGATION, sticky, scroll-spy, mobile accordion
   ============================================================ */
function initNav() {
  const nav      = qs('#navbar');           // matches id="navbar" in HTML
  const burger   = qs('#nav-hamburger');    // matches id="nav-hamburger" in HTML
  const navList  = qs('#nav-links');        // the <ul id="nav-links"> used as mobile menu
  const ddItems  = qsa('.nav-item.has-dropdown');

  /* Sticky on scroll */
  window.addEventListener('scroll', () => {
    nav && nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* Burger toggle, toggles .open on the nav-links <ul> */
  if (burger && navList) {
    burger.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.classList.toggle('open', open);
    });
  }

  const NAV_BP = 1340;  // must match the CSS hamburger breakpoint

  function closeMobileMenu() {
    if (!navList) return;
    navList.classList.remove('open');
    burger && burger.classList.remove('open');
    burger && burger.setAttribute('aria-expanded', 'false');
    ddItems.forEach(i => i.classList.remove('mobile-open'));
  }

  /* Mobile dropdown accordion, desktop uses CSS :hover only */
  ddItems.forEach(item => {
    const trigger = qs('.nav-link', item);
    if (!trigger) return;
    trigger.addEventListener('click', e => {
      if (window.innerWidth > NAV_BP) return;   // desktop: let the link work normally
      e.preventDefault();
      item.classList.toggle('mobile-open');
      ddItems.forEach(other => {
        if (other !== item) other.classList.remove('mobile-open');
      });
    });
  });

  /* Close mobile menu when any nav link is clicked.
     Dropdown PARENT links (.nav-has-arrow) only toggle the accordion on
     mobile, so don't close the menu for those. */
  navList && qsa('a', navList).forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= NAV_BP && a.classList.contains('nav-has-arrow')) return;
      closeMobileMenu();
    });
  });

  /* Click anywhere outside the open menu (and not on the burger) closes it */
  document.addEventListener('click', e => {
    if (!navList || !navList.classList.contains('open')) return;
    if (navList.contains(e.target) || (burger && burger.contains(e.target))) return;
    closeMobileMenu();
  });

  /* Escape key closes the menu */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* If resized up to desktop while open, reset state */
  window.addEventListener('resize', () => {
    if (window.innerWidth > NAV_BP) closeMobileMenu();
  }, { passive: true });

  /* Scroll-spy */
  const sections = qsa('section[id]');
  const spyLinks = qsa('.nav-link[href^="#"]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        spyLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => spy.observe(s));
}


/* ============================================================
   5. AOS (Animate On Scroll)
   ============================================================ */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    const isMobile = window.innerWidth < 768;
    AOS.init({
      duration: isMobile ? 400 : 550,   // snappier reveal, less time on screen
      easing:   'ease-out',
      once:     true,                    // never re-animate (no work on scroll-back)
      offset:   40,
      disable:  isMobile ? false : false,
      throttleDelay: 80,                 // fewer scroll recalcs
      startEvent: 'DOMContentLoaded'
    });
  }
}


/* ============================================================
   6. STATS COUNTER ANIMATION
   ============================================================ */
function initStats() {
  // HTML has hardcoded stats with .stat-num[data-target], animate those in place.
  // If a #stats-grid placeholder exists, build from config instead.
  const grid = qs('#stats-grid');
  if (grid) {
    grid.innerHTML = CALUNAH_CONFIG.stats.map(s => `
      <div class="stat-card" data-aos="zoom-in">
        <div class="stat-icon"><i class="${s.icon}"></i></div>
        <div class="stat-num" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
        <div class="stat-lbl">${s.label}</div>
      </div>
    `).join('');
  }

  // Animate all stat counters (whether hardcoded or just built above)
  const prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const easeOut = t => 1 - Math.pow(1 - t, 3); // smooth deceleration

  const countUp = el => {
    const target = +el.dataset.target;
    if (isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    if (prefersReduced) {
      el.textContent = prefix + target.toLocaleString() + suffix;
      return;
    }
    const duration = 1800;
    const start    = performance.now();
    const step = now => {
      const p   = Math.min((now - start) / duration, 1);
      const val = Math.floor(easeOut(p) * target);
      el.textContent = prefix + val.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = prefix + target.toLocaleString() + suffix;
    };
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      countUp(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  // Target ribbon counters (.stat-num) and the Our Work impact bar (.impact-num)
  qsa('.stat-num[data-target], .impact-num[data-target]').forEach(el => obs.observe(el));
}


/* ============================================================
   7. EXECUTIVE COMMITTEE BUILDER
   ============================================================ */
function buildCommittee() {
  const grid = qs('#committee-grid');
  if (!grid) return;

  // Tiers come from the role title, so members added in the admin panel sort themselves.
  const tierOf = role =>
      /^chair/i.test(role)                                ? 'chair'
    : /advisor|consultant/i.test(role)                    ? 'advisors'
    : /president|secretary|treasurer|finance/i.test(role) ? 'officers'
    : 'directors';
  const members = CALUNAH_CONFIG.committee || [];
  const inTier  = tier => members.filter(m => tierOf(m.role || '') === tier);

  // English titles found in CALUNAH_LANG get translated; new ones simply stay as typed.
  const roleKeys = Object.fromEntries(Object.entries(CALUNAH_LANG.en)
    .filter(([k]) => k.startsWith('role.')).map(([k, v]) => [v.toLowerCase(), k]));
  const roleKey  = m => roleKeys[(m.role || '').trim().toLowerCase()];
  const roleAttr = m => roleKey(m) ? ` data-i18n="${roleKey(m)}"` : '';

  const portrait = (m, cls, extra = '') => `
    <div class="${cls}${m.photo ? ' person-lb-trigger' : ''}"
         ${m.photo ? `data-lb-src="${m.photo}" data-lb-cap="${m.name} · ${m.role}" data-lb-name="${m.name}" data-lb-key="${roleKey(m) || ''}"` : ''}>
      <img src="${m.photo || 'images/logo.png'}" alt="${m.name}" loading="lazy">
      ${extra}
    </div>`;

  const contact = m => `
    <a class="committee-email" title="Email ${m.name}"
       href="mailto:${m.email || 'info@calunah.org?subject=' + encodeURIComponent('For ' + m.name)}">
      <i class="fas fa-envelope"></i> Contact
    </a>`;

  const chair = m => `
    <article class="chair-feature" data-aos="fade-up">
      ${portrait(m, 'chair-photo')}
      <div class="chair-body">
        <div class="chair-role"${roleAttr(m)}>${m.role}</div>
        <h3 class="chair-name">${m.name}</h3>
        <span class="chair-rule"></span>
        <p class="chair-bio">${m.bio}</p>
        <p class="chair-motto" data-i18n="committee.motto">The mission continues with faith, courage and hope.</p>
        ${contact(m)}
      </div>
    </article>`;

  const card = (m, i) => `
    <article class="board-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 80}">
      ${portrait(m, 'board-photo', `<p class="board-bio">${m.bio}</p>`)}
      <div class="board-role"${roleAttr(m)}>${m.role}</div>
      <h3 class="board-name">${m.name}</h3>
      ${contact(m)}
    </article>`;

  // Balanced, centred rows: 5 or 6 people sit three per row, never a lonely left-aligned one.
  const row = (list, extra = '') => list.length ? `
    <div class="board-row ${extra}" style="--per-row:${list.length <= 4 ? list.length : Math.min(4, Math.ceil(list.length / 2))}">
      ${list.map(card).join('')}
    </div>` : '';

  const tier = (key, label, rows) => rows ? `
    <div class="board-tier">
      <h4 class="board-tier-title"><span data-i18n="committee.tier.${key}">${label}</span></h4>
      ${rows}
    </div>` : '';

  const officers = inTier('officers');
  const isLead   = m => /president/i.test(m.role);

  grid.innerHTML =
      inTier('chair').map(chair).join('')
    + tier('officers',  'Executive Officers',
           row(officers.filter(isLead), 'board-row--lead') + row(officers.filter(m => !isLead(m))))
    + tier('directors', 'Directors and Board Members', row(inTier('directors')))
    + tier('advisors',  'Advisors and Consultants',    row(inTier('advisors'), 'board-row--compact'));
}


/* ============================================================
   8. CHAPTER PRESIDENTS BUILDER
   ============================================================ */
function buildChapters() {
  const grid = qs('#chapters-grid');
  if (!grid) return;

  grid.innerHTML = CALUNAH_CONFIG.chapters.map((ch, i) => `
    <article class="chapter-card" data-aos="fade-up" data-aos-delay="${(i % 2) * 100}">
      <div class="chapter-photo${ch.photo ? ' person-lb-trigger' : ''}"
           ${ch.photo ? `data-lb-src="${ch.photo}" data-lb-cap="${ch.president} · ${ch.city} Chapter President" data-lb-name="${ch.president}" data-lb-key="chapters.president" data-lb-place="${ch.city}" title="Click to enlarge photo"` : ''}>
        <img src="${ch.photo || 'images/logo.png'}" alt="${ch.president}" loading="lazy"${ch.photo ? '' : ' class="is-logo"'}
             onerror="this.onerror=null;this.src='images/logo.png';this.className='is-logo';">
        ${ch.photo ? '<div class="person-zoom-hint"><i class="fas fa-search-plus"></i></div>' : ''}
      </div>
      <div class="chapter-info">
        <span class="chapter-abbr" aria-hidden="true">${ch.abbr || ''}</span>
        <p class="chapter-region">${ch.country}</p>
        <h3 class="chapter-city">${ch.city}</h3>
        <span class="chapter-rule"></span>
        <p class="chapter-president-label" data-i18n="chapters.president">Chapter President</p>
        <p class="chapter-president-name">${ch.president}</p>
        <a class="chapter-contact" href="mailto:${ch.contact}">
          <span data-i18n="chapters.contact">Contact Chapter</span> <i class="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </article>`).join('');
}


/* ============================================================
   9. DONORS & PARTNERS BUILDER
   ============================================================ */
function buildDonors() {
  let shown = 0;
  const renderTier = (id, names) => {
    const el = qs(`#donors-${id}`);
    if (!el) return;
    const list = names || [];
    el.innerHTML = list.map(n => `
      <div class="donor-name" data-aos="fade-right">
        <i class="fas fa-check-circle"></i> ${n}
      </div>
    `).join('');
    // A tier stays hidden until it has at least one name
    el.closest('.donor-tier').style.display = list.length ? '' : 'none';
    if (list.length) shown++;
  };

  renderTier('platinum', CALUNAH_CONFIG.donors.platinum);
  renderTier('gold',     CALUNAH_CONFIG.donors.gold);
  renderTier('silver',   CALUNAH_CONFIG.donors.silver);

  const grid = qs('.donor-tiers');
  if (grid) {
    grid.style.display = shown ? '' : 'none';
    grid.style.setProperty('--tiers', shown || 3);   // keeps one or two tiers centred
  }
}


/* ============================================================
   9b. SCHOLAR STORIES BUILDER
   Renders data/scholars.json. Section hides itself when empty,
   so no placeholder people ever appear on the live site.
   Each scholar: { name, program, year, photo, story }
   ============================================================ */
function buildScholars() {
  const grid    = qs('#scholars-grid');
  const section = qs('#scholars');
  if (!grid || !section) return;
  const list = Array.isArray(CALUNAH_CONFIG.scholars) ? CALUNAH_CONFIG.scholars : [];
  if (!list.length) { section.style.display = 'none'; return; }
  section.style.display = '';

  grid.innerHTML = list.map((s, i) => {
    const name    = escAttr(s.name || 'Scholarship Recipient');
    const program = escAttr(s.program || '');
    const year    = escAttr(s.year || '');
    const story   = escAttr(s.story || '');
    const meta    = [program, year].filter(Boolean).join(' · ');
    const initials = (s.name || 'S').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const avatar  = s.photo
      ? `<img src="${escAttr(s.photo)}" alt="${name}" loading="lazy"
              onerror="this.parentElement.classList.add('photo-fallback');this.remove();">`
      : `<span class="scholar-initials">${escAttr(initials)}</span>`;
    return `
      <article class="scholar-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 90}">
        <div class="scholar-photo">${avatar}</div>
        <div class="scholar-body">
          <i class="fas fa-quote-left scholar-quote-mark"></i>
          <p class="scholar-story">${story}</p>
          <div class="scholar-meta">
            <h3 class="scholar-name">${name}</h3>
            ${meta ? `<span class="scholar-program">${meta}</span>` : ''}
          </div>
        </div>
      </article>`;
  }).join('');
}


/* ============================================================
   9c. TESTIMONIALS BUILDER
   Renders data/testimonials.json. Hides when empty.
   Each testimonial: { quote, name, role, photo }
   ============================================================ */
function buildTestimonials() {
  const grid    = qs('#testimonials-grid');
  const section = qs('#testimonials');
  if (!grid || !section) return;
  const list = Array.isArray(CALUNAH_CONFIG.testimonials) ? CALUNAH_CONFIG.testimonials : [];
  if (!list.length) { section.style.display = 'none'; return; }
  section.style.display = '';

  grid.innerHTML = list.map((t, i) => {
    const quote = escAttr(t.quote || '');
    const name  = escAttr(t.name || '');
    const role  = escAttr(t.role || '');
    const initials = (t.name || '•').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const avatar = t.photo
      ? `<img src="${escAttr(t.photo)}" alt="${name}" loading="lazy"
              onerror="this.parentElement.classList.add('photo-fallback');this.remove();">`
      : `<span class="testimonial-initials">${escAttr(initials)}</span>`;
    return `
      <figure class="testimonial-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 90}">
        <i class="fas fa-quote-right testimonial-mark"></i>
        <blockquote class="testimonial-quote">${quote}</blockquote>
        <figcaption class="testimonial-author">
          <div class="testimonial-avatar">${avatar}</div>
          <div class="testimonial-id">
            <span class="testimonial-name">${name}</span>
            ${role ? `<span class="testimonial-role">${role}</span>` : ''}
          </div>
        </figcaption>
      </figure>`;
  }).join('');
}


/* ============================================================
   9d. PARTNERS BUILDER
   Renders data/partners.json. Hides when empty. Logo optional,
   falls back to the partner name as styled text.
   Each partner: { name, logo, url }
   ============================================================ */
function buildPartners() {
  const grid    = qs('#partners-grid');
  const section = qs('#partners');
  if (!grid || !section) return;
  const list = Array.isArray(CALUNAH_CONFIG.partners) ? CALUNAH_CONFIG.partners : [];
  if (!list.length) { section.style.display = 'none'; return; }
  section.style.display = '';

  grid.innerHTML = list.map((p, i) => {
    const name = escAttr(p.name || 'Partner');
    // Logo image with a hidden text fallback that appears if the image fails
    // to load (or when no logo is supplied at all).
    const inner = p.logo
      ? `<img src="${escAttr(p.logo)}" alt="${name}" loading="lazy"
              onerror="this.closest('.partner-logo').classList.add('logo-fallback');this.remove();">
         <span class="partner-name fallback">${name}</span>`
      : `<span class="partner-name">${name}</span>`;
    const inside = `<div class="partner-logo">${inner}</div>`;
    const delay  = (i % 4) * 70;
    return p.url
      ? `<a class="partner-card" href="${escAttr(p.url)}" target="_blank" rel="noopener" title="${name}" data-aos="zoom-in" data-aos-delay="${delay}">${inside}</a>`
      : `<div class="partner-card" title="${name}" data-aos="zoom-in" data-aos-delay="${delay}">${inside}</div>`;
  }).join('');
}


/* ============================================================
   10. EVENTS BUILDER
   ============================================================ */

/* Populates and shows the #event-spotlight banner with the first upcoming
   event. Hides the banner automatically if no upcoming event exists. */
function buildSpotlight() {
  const banner = qs('#event-spotlight');
  if (!banner) return;

  const allEvents = CALUNAH_CONFIG.events || [];
  const now = Date.now();

  /* Find the first event whose end-date is still in the future */
  const next = allEvents.find(ev => {
    const end = parseEventEndDate(ev.date);
    return end && end.getTime() >= now;
  });

  if (!next) {
    banner.style.display = 'none';
    return;
  }

  const titleEl    = qs('.spotlight-title',    banner);
  const dateEl     = qs('.spotlight-date',     banner);
  const timeEl     = qs('.spotlight-time',     banner);
  const locationEl = qs('.spotlight-location', banner);

  if (titleEl)    titleEl.textContent    = next.title;
  if (dateEl)     dateEl.textContent     = next.date;
  if (timeEl)     timeEl.textContent     = next.time || '';
  if (locationEl) locationEl.textContent = next.location || '';

  /* Hide time separator if no time provided */
  const timeSep = qs('.spotlight-time-sep', banner);
  if (timeSep) timeSep.style.display = next.time ? '' : 'none';

  banner.style.display = '';
}

/* Returns the last moment an event is still relevant, as a JS Date.
   Handles a single date ("June 21, 2026") or a range
   ("January 18 to 23, 2026", "April 2 to 4, 2025") by using the end day.
   Returns null if the string can't be parsed. */
function parseEventEndDate(str) {
  if (!str) return null;
  const range = String(str).match(/^([A-Za-z]+)\s+\d{1,2}\s+to\s+(\d{1,2}),\s*(\d{4})$/);
  const end = range ? new Date(`${range[1]} ${range[2]}, ${range[3]}`) : new Date(str);
  if (isNaN(end)) return null;
  end.setHours(23, 59, 59, 999);
  return end;
}

function buildEvents() {
  const grid = qs('#events-grid');
  if (!grid) return;

  const t = CALUNAH_LANG[CURRENT_LANG] || CALUNAH_LANG.en;

  // Single out upcoming / ticketed events as full cards; past events go into
  // the cinematic auto-playing showcase below.
  const allEvents = CALUNAH_CONFIG.events || [];

  // Auto-move events to "past" once their date (or, for ranges, the last day
  // of the range) has gone by, so the site stays accurate without hand-
  // editing the "upcoming" flag in events.json.
  const now = Date.now();
  allEvents.forEach(ev => {
    const end = parseEventEndDate(ev.date);
    if (end && end.getTime() < now) ev.upcoming = false;
  });

  const upcoming  = allEvents.filter(e => e.upcoming);
  const past      = allEvents.filter(e => !e.upcoming);

  // The first upcoming event that has tickets gets id="buy-tickets" so the
  // "Buy Tickets" QR code / links can jump straight to its price options.
  const firstTicketed = upcoming.find(e => e.tickets && e.tickets.length);
  const firstTicketedId = firstTicketed ? firstTicketed.id : null;

  // Uses CSS classes: .event-card, .event-flyer (container), .event-info, .event-title,
  //                   .event-meta, .event-desc, .event-tags, .event-tag,
  //                   .event-full-info, .event-actions, .event-category
  grid.innerHTML = upcoming.map((ev, i) => `
    <div class="event-card ${ev.upcoming ? 'upcoming' : 'past'}" id="event-${ev.id}"
         data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">

      <!-- Flyer area matches .event-flyer container in CSS -->
      <div class="event-flyer">
        ${ev.flyer
          ? `<img src="${ev.flyer}" alt="${ev.title} flyer"
                  onerror="this.remove()">`
          : `<i class="fas fa-calendar-star"></i><span>${t['events.flyer']||'Event Flyer'}</span>`
        }
        <!-- Date badge — shows the real event date (no emoji) -->
        <div class="event-date-badge ${ev.upcoming ? 'upcoming' : 'past'}">${eventBadgeHTML(ev)}</div>
      </div>

      <div class="event-info">
        <div class="event-category">${ev.upcoming ? (t['events.category.upcoming']||'Upcoming Event') : (t['events.category.past']||'Past Event')}</div>
        <h3 class="event-title">${ev.title}</h3>
        <div class="event-meta">
          <span><i class="fas fa-calendar-alt"></i> ${ev.date}</span>
          <span><i class="fas fa-clock"></i> ${ev.time}</span>
          <span><i class="fas fa-map-marker-alt"></i> ${ev.location}</span>
        </div>
        ${ev.tags && ev.tags.length ? `<div class="event-tags">${ev.tags.map(t => `<span class="event-tag">${t}</span>`).join('')}</div>` : ''}
        <p class="event-desc">${ev.description}</p>

        <div class="event-full-info" id="info-${ev.id}" hidden>
          <p>${ev.fullInfo}</p>
        </div>

        <!-- Ticket tiers for upcoming events (auto-generated when tickets exist) -->
        ${ev.upcoming && ev.tickets && ev.tickets.length ? `
        <div class="event-tickets"${ev.id === firstTicketedId ? ' id="buy-tickets"' : ''}>
          <div class="et-heading"><i class="fas fa-ticket-alt"></i> ${t['events.tickets.heading']||'Get Your Tickets'}</div>
          <div class="et-tiers">
            ${ev.tickets.map(t => {
              const atDoor = (t.label || '').toLowerCase().includes('door');
              return `
              <div class="et-tier">
                <div class="et-tier-top">
                  <span class="et-tier-label">${t.label}</span>
                  <span class="et-tier-price">$${t.price}</span>
                </div>
                <span class="et-tier-note">${t.note || ''}</span>
                ${atDoor
                  ? `<span class="et-at-door"><i class="fas fa-map-marker-alt"></i> ${t['events.tickets.atvenue']||'Available at venue'}</span>`
                  : `<button class="btn et-buy-btn"
                       data-ev="${escAttr(ev.title)}"
                       data-evid="${escAttr(ev.id)}"
                       data-label="${escAttr(t.label)}"
                       data-price="${t.price}"
                       onclick="buyTicket(this)">${t['events.tickets.buy']||'Buy Tickets'}</button>`
                }
              </div>`; }).join('')}
          </div>
          <p class="et-secure-note"><i class="fas fa-lock"></i> ${t['events.tickets.secure']||'Secure checkout by Stripe · Card & Apple/Google Pay · Emailed receipt'}</p>
          <button class="et-reserve-all-btn"
            onclick="openTicketReservation('${escAttr(ev.title)}','${escAttr(ev.date)}, ${escAttr(ev.time)}','General','')">
            <i class="fas fa-envelope"></i> ${t['events.tickets.reserve']||'Prefer Zelle / PayPal? Reserve here'}
          </button>
        </div>` : ''}

        <div class="event-actions">
          <button class="btn-event-more" onclick="toggleEventInfo('${ev.id}')">
            <i class="fas fa-info-circle"></i> <span>${t['events.more']||'Learn More'}</span>
          </button>
          ${!ev.upcoming && ev.ctaLabel
            ? `<button class="btn btn-outline btn-sm" onclick="viewEventPhotos('${ev.id}')"><i class="fas fa-photo-video"></i> ${ev.ctaLabel}</button>`
            : ''
          }
        </div>
      </div>
    </div>
  `).join('');

  // Build the cinematic past-events showcase
  initPastEventsShowcase(past);
}

/* HTML for a single past-event slide in the showcase */
function peSlideHTML(ev) {
  const badge = (typeof eventBadgeHTML === 'function') ? eventBadgeHTML(ev) : '';
  return `
    <div class="pe-slide">
      <div class="pe-flyer">
        ${ev.flyer
          ? `<img src="${escAttr(ev.flyer)}" alt="${escAttr(ev.title)} flyer" onerror="this.style.display='none'">`
          : `<div class="pe-flyer-fallback"><i class="fas fa-calendar-star"></i></div>`}
        ${badge ? `<span class="pe-badge">${badge}</span>` : ''}
      </div>
      <div class="pe-details">
        <span class="pe-cat"><i class="fas fa-check-circle"></i> ${(CALUNAH_LANG[CURRENT_LANG]||CALUNAH_LANG.en)['events.category.past']||'Past Event'}</span>
        <h4 class="pe-title">${escAttr(ev.title)}</h4>
        <div class="pe-meta">
          ${ev.date ? `<span><i class="fas fa-calendar-alt"></i> ${escAttr(ev.date)}</span>` : ''}
          ${ev.time ? `<span><i class="fas fa-clock"></i> ${escAttr(ev.time)}</span>` : ''}
          ${ev.location ? `<span><i class="fas fa-map-marker-alt"></i> ${escAttr(ev.location)}</span>` : ''}
        </div>
        ${ev.tags && ev.tags.length ? `<div class="pe-tags">${ev.tags.map(t => `<span class="event-tag">${escAttr(t)}</span>`).join('')}</div>` : ''}
        <p class="pe-desc">${escAttr(ev.description || '')}</p>
        ${ev.ctaLabel
          ? `<div class="pe-actions"><button class="btn btn-gold btn-sm" onclick="viewEventPhotos('${escAttr(ev.id)}')"><i class="fas fa-photo-video"></i> ${escAttr(ev.ctaLabel)}</button></div>`
          : ''}
      </div>
    </div>`;
}

/* Cinematic auto-playing showcase for past events.
   Auto-advances with a crossfade + Ken-Burns; play/pause, prev/next, dots,
   progress bar, touch-swipe, and pause-on-hover so visitors can read. */
function initPastEventsShowcase(items) {
  const wrap     = qs('#past-events');
  const stage    = qs('#pe-stage');
  const showcase = qs('#pe-showcase');
  if (!wrap || !stage || !showcase) return;
  if (!items || !items.length) { wrap.style.display = 'none'; return; }
  wrap.style.display = '';

  const dotsWrap = qs('#pe-dots');
  const prog     = qs('#pe-progress');
  const progBar  = prog ? prog.firstElementChild : null;
  const btnPrev  = qs('#pe-prev');
  const btnNext  = qs('#pe-next');
  const btnPlay  = qs('#pe-play');

  const DUR = 8500;        // ms each past event is shown
  let cur = 0, timer = null, playing = false;

  if (dotsWrap) {
    dotsWrap.innerHTML = items.map((_, i) =>
      `<button class="pe-dot${i === 0 ? ' active' : ''}" data-i="${i}" aria-label="Event ${i + 1}"></button>`).join('');
  }
  const dots = dotsWrap ? qsa('.pe-dot', dotsWrap) : [];

  function show(i) {
    cur = ((i % items.length) + items.length) % items.length;
    stage.innerHTML = peSlideHTML(items[cur]);
    const slide = stage.firstElementChild;
    if (slide) { slide.classList.remove('pe-in'); void slide.offsetWidth; slide.classList.add('pe-in'); }
    dots.forEach((d, j) => d.classList.toggle('active', j === cur));
    restartProgress();
  }
  function restartProgress() {
    if (!progBar) return;
    progBar.style.animation = 'none';
    void progBar.offsetWidth;
    if (playing) progBar.style.animation = 'peProg ' + (DUR / 1000) + 's linear forwards';
  }
  function schedule() {
    clearTimeout(timer);
    restartProgress();
    timer = setTimeout(() => { if (playing) { show(cur + 1); schedule(); } }, DUR);
  }
  function play() {
    if (items.length < 2) { if (btnPlay) btnPlay.style.display = 'none'; return; }
    playing = true;
    if (btnPlay) btnPlay.innerHTML = '<i class="fas fa-pause"></i>';
    if (prog) prog.classList.add('on');
    schedule();
  }
  function pause() {
    playing = false;
    if (btnPlay) btnPlay.innerHTML = '<i class="fas fa-play"></i>';
    clearTimeout(timer);
    timer = null;
    if (prog) prog.classList.remove('on');
  }
  function go(d) { show(cur + d); if (playing) schedule(); }

  btnPrev && btnPrev.addEventListener('click', () => go(-1));
  btnNext && btnNext.addEventListener('click', () => go(1));
  btnPlay && btnPlay.addEventListener('click', () => { playing ? pause() : play(); });
  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.i); if (playing) schedule(); }));

  // Pause on hover/focus so visitors can read the details, resume on leave
  showcase.addEventListener('mouseenter', () => { if (playing) { clearTimeout(timer); if (progBar) progBar.style.animationPlayState = 'paused'; } });
  showcase.addEventListener('mouseleave', () => { if (playing) schedule(); });

  // Touch swipe on mobile
  let tx = null;
  showcase.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; }, { passive: true });
  showcase.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    tx = null;
  }, { passive: true });

  show(0);
  play();
}

function toggleEventInfo(id) {
  const info = qs(`#info-${id}`);
  const btn  = qs(`#event-${id} .btn-event-more span`);
  const icon = qs(`#event-${id} .btn-event-more i`);
  if (!info) return;
  const opening = info.hidden;
  info.hidden = !opening;
  const tl = CALUNAH_LANG[CURRENT_LANG] || CALUNAH_LANG.en;
  if (btn) btn.textContent = opening ? (tl['events.less']||'Show Less') : (tl['events.more']||'Learn More');
  if (icon) icon.className = opening ? 'fas fa-chevron-up' : 'fas fa-info-circle';
}
window.toggleEventInfo = toggleEventInfo;

/* Maps an event id to the gallery filter category that holds its photos.
   Events not listed fall back to 'all' (shows the whole gallery). */
const EVENT_PHOTO_MAP = {
  gala2023:           'gala2023',
  gala2024:           'gala2024',
  georgia2025:        'community',
  gachapter2025:      'community',
  backpack2025:       'community',
  saturdaygiving2024: 'events',
  saturdaygiving2025: 'events',
  prayer2025:         'events',
  prayer2026:         'events',
  sabbat2026:         'community'
};

/* "View Photos / View Recap" → jump to the Gallery, apply the matching
   filter, and gently highlight it so the user sees the related photos. */
function viewEventPhotos(eventId) {
  const cat = EVENT_PHOTO_MAP[eventId] || 'all';
  const gallery = qs('#gallery');

  // Scroll to the gallery so visitors land there when they close the slideshow
  if (gallery) {
    jumpToTarget(() => gallery.getBoundingClientRect().top + window.scrollY - 80);
  }

  // Then open the matching album as a full-screen swipeable slideshow
  setTimeout(() => {
    if (typeof window.openGalleryAlbum === 'function') window.openGalleryAlbum(cat);
  }, 550);
}
window.viewEventPhotos = viewEventPhotos;

/* Parse an event date string into { day, mon, year } for the date badge.
   Handles "June 21, 2026", "April 2–4, 2025", etc. Returns null if unparseable. */
function parseEventDate(str) {
  if (!str) return null;
  const months = { january:'JAN', february:'FEB', march:'MAR', april:'APR', may:'MAY', june:'JUN',
                   july:'JUL', august:'AUG', september:'SEP', october:'OCT', november:'NOV', december:'DEC' };
  const m = String(str).match(/([A-Za-z]+)\s+(\d{1,2})[^,]*,?\s*(\d{4})/);
  if (!m) return null;
  const mon = months[m[1].toLowerCase()];
  if (!mon) return null;
  return { mon, day: m[2], year: m[3] };
}

/* Build the inner HTML for an event's date badge */
function eventBadgeHTML(ev) {
  const d = parseEventDate(ev.date);
  if (ev.upcoming && d) {
    return `<span class="day">${d.day}</span><span class="month">${d.mon}</span><span class="year">${d.year}</span>`;
  }
  return `<span class="badge-flag">${ev.upcoming ? 'SOON' : 'PAST'}</span>`;
}

/* Escape a string for safe use inside an HTML attribute */
function escAttr(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
window.escAttr = escAttr;

/* ── PUBLIC TOAST NOTIFICATION ──────────────────────────────
   type: 'error' | 'info'  (reuses ticket-toast CSS classes)  */
function showPublicToast(msg, type = 'error') {
  const existing = document.querySelector('.ticket-toast.pub-toast');
  if (existing) existing.remove();
  const icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
  const cls  = type === 'error' ? 'tt-error' : 'tt-cancel';
  const el   = document.createElement('div');
  el.className = `ticket-toast pub-toast ${cls}`;
  el.innerHTML = `<i class="fas ${icon}"></i><div>${msg}</div><button class="tt-close" aria-label="Close">&times;</button>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  function dismiss() { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }
  el.querySelector('.tt-close').addEventListener('click', dismiss);
  setTimeout(dismiss, 7000);
}

/* ── STRIPE TICKET CHECKOUT ─────────────────────────────────
   Reads the event/ticket data from the clicked button, asks
   /api/checkout to create a Stripe Checkout Session, then sends
   the buyer to Stripe's secure hosted payment page. Stripe emails
   a professional receipt automatically after payment. */
async function buyTicket(btn) {
  if (!btn) return;
  const eventTitle  = btn.getAttribute('data-ev')    || 'CALUNAH Event';
  const eventId     = btn.getAttribute('data-evid')  || '';
  const ticketLabel = btn.getAttribute('data-label') || 'Ticket';
  const price       = parseFloat(btn.getAttribute('data-price') || '0');

  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading…';

  try {
    const r = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventTitle, eventId, ticketLabel, price, quantity: 1 })
    });
    const data = await r.json();
    if (r.ok && data.url) {
      window.location.href = data.url;          // go to Stripe checkout
      return;
    }
    showPublicToast(data.error || 'Checkout is unavailable right now. Please try Zelle/PayPal or contact us.');
  } catch (e) {
    showPublicToast('A network error occurred. Please try again, or use Zelle/PayPal.');
  }
  btn.disabled = false;
  btn.innerHTML = original;
}
window.buyTicket = buyTicket;

/* Show a thank-you banner when returning from a successful Stripe payment */
function initTicketReturn() {
  const params = new URLSearchParams(window.location.search);
  const state  = params.get('ticket');
  if (!state) return;

  const banner = document.createElement('div');
  banner.className = 'ticket-toast ' + (state === 'success' ? 'tt-success' : 'tt-cancel');
  banner.innerHTML = state === 'success'
    ? '<i class="fas fa-check-circle"></i><div><strong>Thank you! Your tickets are confirmed.</strong><br>A receipt has been emailed to you. We can\'t wait to see you!</div><button class="tt-close" aria-label="Close">&times;</button>'
    : '<i class="fas fa-info-circle"></i><div><strong>Checkout cancelled.</strong><br>No charge was made. You can try again anytime.</div><button class="tt-close" aria-label="Close">&times;</button>';
  document.body.appendChild(banner);
  requestAnimationFrame(() => banner.classList.add('show'));

  function dismiss() { banner.classList.remove('show'); setTimeout(() => banner.remove(), 400); }
  banner.querySelector('.tt-close').addEventListener('click', dismiss);
  setTimeout(dismiss, 9000);

  /* Clean the ?ticket= param from the URL without reloading */
  const clean = window.location.pathname + window.location.hash;
  window.history.replaceState({}, '', clean);
}
window.initTicketReturn = initTicketReturn;

/* ── TICKET RESERVATION MODAL ───────────────────────────── */
function openTicketReservation(eventName, eventDate, ticketType, ticketPrice) {
  const modal   = qs('#ticket-modal');
  const nameEl  = qs('#tm-event-name');
  const dateEl  = qs('#tm-event-date');
  const selEl   = qs('#tm-ticket-selected');
  const subjEl  = qs('#tm-subject');
  const evField = qs('#tm-event-field');
  const tyField = qs('#tm-type-field');
  const prField = qs('#tm-price-field');
  if (!modal) return;

  if (nameEl) nameEl.textContent = eventName;
  if (dateEl) dateEl.textContent = eventDate;
  if (subjEl) subjEl.value = `Ticket Reservation: ${eventName}`;
  if (evField) evField.value = eventName;
  if (tyField) tyField.value = ticketType || 'General';
  if (prField) prField.value = ticketPrice ? `$${ticketPrice}` : 'TBD';
  if (selEl) {
    selEl.innerHTML = ticketPrice
      ? `<span class="tm-selected-badge"><i class="fas fa-ticket-alt"></i> ${ticketType} &nbsp;·&nbsp; <strong>$${ticketPrice}</strong></span>`
      : `<span class="tm-selected-badge"><i class="fas fa-ticket-alt"></i> Reservation Request</span>`;
  }

  const successEl = qs('#tm-success');
  const formEl    = qs('#tm-form');
  if (successEl) successEl.hidden = true;
  if (formEl) formEl.querySelector('button[type=submit]') && (formEl.querySelector('button[type=submit]').disabled = false);

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeTicketModal() {
  const modal = qs('#ticket-modal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

window.openTicketReservation = openTicketReservation;

document.addEventListener('DOMContentLoaded', () => {
  const overlay = qs('#ticket-modal-overlay');
  const closeBtn = qs('#ticket-modal-close');
  if (overlay)  overlay.addEventListener('click',  closeTicketModal);
  if (closeBtn) closeBtn.addEventListener('click', closeTicketModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTicketModal(); });

  const tmForm = qs('#tm-form');
  if (tmForm) {
    tmForm.addEventListener('submit', function(e) {
      const btn = this.querySelector('button[type=submit]');
      const success = qs('#tm-success');
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…'; }
      // Let FormSubmit handle the actual POST; show success after short delay
      setTimeout(() => {
        if (success) success.hidden = false;
        if (btn) btn.style.display = 'none';
      }, 2200);
    });
  }
});


/* ============================================================
   11. GALLERY BUILDER + FILTER + LIGHTBOX
   ============================================================ */
/* Album definitions — display order, titles, and icons. Photos are grouped by
   their `cat` field; any album that ends up with no photos is skipped. */
const GALLERY_ALBUM_DEFS = [
  { id:'gala2024',    key:'gallery.album.gala2024',    icon:'fa-champagne-glasses' },
  { id:'gala2023',    key:'gallery.album.gala2023',    icon:'fa-spa' },
  { id:'build',       key:'gallery.album.build',       icon:'fa-hard-hat' },
  { id:'auditorium',  key:'gallery.album.auditorium',  icon:'fa-chair' },
  { id:'water',       key:'gallery.album.water',       icon:'fa-droplet' },
  { id:'community',   key:'gallery.album.community',   icon:'fa-hands-holding-circle' },
  { id:'campus',      key:'gallery.album.campus',      icon:'fa-graduation-cap' },
  { id:'hightea2026', key:'gallery.album.hightea2026', icon:'fa-mug-hot' },
  { id:'events',      key:'gallery.album.events',      icon:'fa-calendar-star' }
];

/* Group CALUNAH_CONFIG.gallery into albums.
   Returns [{ id, title, icon, items:[{src,caption}], cover, isAll? }]. */
function getGalleryAlbums() {
  const all = (CALUNAH_CONFIG.gallery || []).filter(it =>
    it && it.src &&
    !it.src.startsWith('images/campus1') && !it.src.startsWith('images/campus2') &&
    !it.src.startsWith('images/campus3') && !it.src.startsWith('images/campus4'));

  const t = CALUNAH_LANG[CURRENT_LANG] || CALUNAH_LANG['en'];
  const albums = GALLERY_ALBUM_DEFS.map(def => {
    const items = all.filter(it => it.cat === def.id);
    const title = t[def.key] || def.key;
    return { id:def.id, title, icon:def.icon, items, cover: items.length ? items[0].src : '' };
  }).filter(a => a.items.length);

  // Catch-all for any categories not named above
  const known = new Set(GALLERY_ALBUM_DEFS.map(d => d.id));
  const others = all.filter(it => !known.has(it.cat));
  if (others.length) albums.push({ id:'more', title: t['gallery.album.more'] || 'More Moments', icon:'fa-images', items:others, cover:others[0].src });

  // Final "All Photos" album so visitors can still browse everything at once
  if (all.length) {
    const galaCover = all.find(it => it.cat === 'gala2024') || all[0];
    albums.push({ id:'all', title: t['gallery.album.all'] || 'All Photos', icon:'fa-photo-film', items: all, cover: galaCover.src, isAll:true });
  }
  return albums;
}

function buildGallery() {
  const grid = qs('#gallery-grid');
  if (!grid) return;

  const albums = getGalleryAlbums();

  if (!albums.length) {
    grid.classList.add('gallery-empty');
    grid.classList.remove('gallery-albums');
    grid.innerHTML = `
      <div class="gallery-coming-soon">
        <div class="gcs-icon"><i class="fas fa-camera"></i></div>
        <h3>Gallery Coming Soon</h3>
        <p>We are curating our photo collection of events, campus life, and community moments. Check back soon, and share your own CALUNAH memories!</p>
        <a href="#contact" class="btn btn-outline"><i class="fas fa-paper-plane"></i> Submit Your Photos</a>
      </div>`;
    return;
  }

  // Album-cover grid: a few elegant cards instead of a long photo wall.
  grid.classList.remove('gallery-empty');
  grid.classList.add('gallery-albums');
  const tg = CALUNAH_LANG[CURRENT_LANG] || CALUNAH_LANG['en'];
  const viewAlbumTxt = tg['gallery.viewalbum'] || 'View album';
  grid.innerHTML = albums.map((a, i) => `
    <button class="album-card${a.isAll ? ' album-all' : ''}" type="button" data-album="${escAttr(a.id)}"
            data-aos="fade-up" data-aos-delay="${(i % 3) * 80}"
            aria-label="Open ${escAttr(a.title)} album, ${a.items.length} photos">
      <div class="album-cover">
        <img src="${escAttr(a.cover)}" alt="${escAttr(a.title)}" loading="lazy" decoding="async"
             onerror="this.style.visibility='hidden'">
        <span class="album-count"><i class="fas fa-camera"></i> ${a.items.length}</span>
        <div class="album-shade"></div>
        <div class="album-info">
          <span class="album-icon"><i class="fas ${a.icon}"></i></span>
          <h3 class="album-title">${escAttr(a.title)}</h3>
          <span class="album-cta">${viewAlbumTxt} <i class="fas fa-arrow-right"></i></span>
        </div>
      </div>
    </button>`).join('');
  // Note: clicks are handled in initLightbox() (album → swipeable slideshow)
}

function initGalleryFilter() {
  // HTML uses class="gf-btn" with data-filter attribute
  const btns      = qsa('.gf-btn');
  const items     = qsa('.gallery-item');
  // Spotlight banners, shown when their matching filter is active
  const spotlights = {
    gala2023: qs('#gala2023-spotlight'),
    gala2024: qs('#gala2024-spotlight')
  };
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter || btn.dataset.cat || 'all';
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      items.forEach(item => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.display = show ? '' : 'none';
      });
      // Show matching spotlight, hide all others
      Object.entries(spotlights).forEach(([key, el]) => {
        if (!el) return;
        el.classList.toggle('visible', cat === key);
      });
    });
  });
}

function initLightbox() {
  const lb        = qs('#lightbox');
  const lbImg     = qs('#lb-img');
  const lbCap     = qs('#lb-caption');
  const lbCounter = qs('#lb-counter');
  const btnClose  = qs('#lb-close');
  const btnPlay   = qs('#lb-play');
  const btnPrev   = qs('#lb-prev');
  const btnNext   = qs('#lb-next');
  const lbProgress= qs('#lb-progress');
  const lbProgBar = lbProgress ? lbProgress.firstElementChild : null;
  if (!lb || !lbImg) return;

  const SLIDE_MS = 5000;          // time each photo is shown during auto-play
  let autoTimer  = null;
  let playing    = false;

  // ROOT FIX: move the lightbox to be a direct child of <body>. It currently
  // lives inside the gallery <section>, which has `contain:layout style`. That
  // CSS makes the section a containing block for position:fixed descendants —
  // so the lightbox anchored to the tall section, not the screen, and the image
  // appeared low and cut off. Appending to body anchors it to the real viewport.
  if (lb.parentElement !== document.body) document.body.appendChild(lb);

  let activeItems = CALUNAH_CONFIG.gallery;
  let cur = 0;

  const logoCanvas = qs('#logo-canvas');

  function getCampusItems() {
    const el = qs('#campus-lb-data');
    if (!el) return [];
    try { return JSON.parse(el.dataset.images).map(o => ({ src: o.src, caption: o.cap })); }
    catch (e) { return []; }
  }

  // Show photo at index `i` with a cinematic crossfade + slow Ken-Burns zoom
  function showImage(i) {
    if (!activeItems.length) return;
    cur = ((i % activeItems.length) + activeItems.length) % activeItems.length;
    const item = activeItems[cur];
    // Re-trigger the per-slide animation
    lbImg.classList.remove('lb-anim');
    void lbImg.offsetWidth;
    lbImg.src = item.src || '';
    lbImg.alt = item.caption || '';
    lbImg.classList.add('lb-anim');
    if (lbCap) lbCap.textContent = item.caption || '';
    if (lbCounter) lbCounter.textContent = activeItems.length > 1 ? (cur + 1) + ' / ' + activeItems.length : '';
  }

  function setPlayIcon() {
    if (btnPlay) btnPlay.innerHTML = playing ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  }

  // Restart the bottom progress bar for the current slide
  function restartProgress() {
    if (!lbProgBar) return;
    lbProgBar.style.animation = 'none';
    void lbProgBar.offsetWidth;
    if (playing) lbProgBar.style.animation = 'lbProg ' + (SLIDE_MS / 1000) + 's linear forwards';
  }

  function scheduleNext() {
    clearTimeout(autoTimer);
    restartProgress();
    autoTimer = setTimeout(() => {
      if (!playing) return;
      showImage(cur + 1);
      scheduleNext();
    }, SLIDE_MS);
  }

  function play() {
    if (activeItems.length < 2) return;
    playing = true;
    setPlayIcon();
    if (lbProgress) lbProgress.classList.add('on');
    scheduleNext();
  }

  function pause() {
    playing = false;
    setPlayIcon();
    clearTimeout(autoTimer);
    autoTimer = null;
    if (lbProgress) lbProgress.classList.remove('on');
  }

  function openLightbox(items, i) {
    if (!items || !items.length) return;
    activeItems = items;
    if (logoCanvas) logoCanvas.style.display = 'none';
    showImage(i);
    if (btnPlay) btnPlay.style.display = activeItems.length > 1 ? '' : 'none';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Cinematic auto-display: play by default for multi-photo albums
    if (activeItems.length > 1) play(); else pause();
  }

  function closeLightbox() {
    pause();
    lb.classList.remove('open');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    if (logoCanvas) logoCanvas.style.display = '';
    lbImg.src = '';
    lbImg.classList.remove('lb-anim');
  }

  // Manual navigation: move a slide, and if auto-playing, reset the timer so
  // the viewer gets the full duration on the slide they just chose.
  function nav(delta) {
    showImage(cur + delta);
    if (playing) scheduleNext();
  }

  // Safety valve: if body scroll gets stuck while lightbox is closed, free it
  window.addEventListener('wheel',     () => { if (!lb.classList.contains('open')) document.body.style.overflow = ''; }, { passive: true });
  window.addEventListener('touchmove', () => { if (!lb.classList.contains('open')) document.body.style.overflow = ''; }, { passive: true });

  // Open an album (by id) as a swipeable full-screen slideshow
  function openAlbumById(albumId) {
    const albums = getGalleryAlbums();
    const album = albums.find(a => a.id === albumId) ||
                  albums.find(a => a.id === 'all') || albums[0];
    if (album && album.items.length) {
      openLightbox(album.items.map(it => ({ src: it.src, caption: it.caption })), 0);
    }
  }
  window.openGalleryAlbum = openAlbumById;

  // Gallery grid clicks → open the chosen album. Falls back to legacy
  // per-photo thumbnails if any are ever rendered.
  const galleryGrid = qs('#gallery-grid');
  if (galleryGrid) {
    galleryGrid.addEventListener('click', e => {
      const card = e.target.closest('.album-card');
      if (card) { openAlbumById(card.dataset.album); return; }
      const thumb = e.target.closest('.gallery-thumb');
      if (thumb) openLightbox(CALUNAH_CONFIG.gallery, +thumb.dataset.index);
    });
  }

  // Campus photo triggers
  document.addEventListener('click', e => {
    const trigger = e.target.closest('.campus-lb-trigger');
    if (!trigger) return;
    const items = getCampusItems();
    if (items.length) openLightbox(items, +(trigger.dataset.lbIndex || 0));
  });

  // Committee & chapter president photo zoom triggers
  document.addEventListener('click', e => {
    const trigger = e.target.closest('.person-lb-trigger');
    if (!trigger) return;
    const src = trigger.dataset.lbSrc;
    let cap = trigger.dataset.lbCap || '';
    const { lbKey, lbName, lbPlace } = trigger.dataset;
    const words = CALUNAH_LANG[CURRENT_LANG];
    if (CURRENT_LANG !== 'en' && lbKey && words && words[lbKey]) {
      cap = `${lbName} · ${words[lbKey]}${lbPlace ? ', ' + lbPlace : ''}`;
    }
    if (src) openLightbox([{ src, caption: cap }], 0);
  });

  // Click the dark background to close; clicks on image/caption do not bubble here
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  btnClose && btnClose.addEventListener('click', e => { e.stopPropagation(); closeLightbox(); });
  btnPlay  && btnPlay.addEventListener('click',  e => { e.stopPropagation(); playing ? pause() : play(); });
  btnPrev  && btnPrev.addEventListener('click',  e => { e.stopPropagation(); nav(-1); });
  btnNext  && btnNext.addEventListener('click',  e => { e.stopPropagation(); nav(+1); });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  nav(-1);
    if (e.key === 'ArrowRight') nav(+1);
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
  });

  // Touch swipe (mobile): swipe left/right to move through the album
  let touchX = null;
  lb.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) nav(dx < 0 ? +1 : -1);
    touchX = null;
  }, { passive: true });
}


/* ============================================================
   12. VIDEOS BUILDER
   ============================================================ */
function buildVideos() {
  const fv    = CALUNAH_CONFIG.featuredVideo;
  const vids  = CALUNAH_CONFIG.videos;
  const chUrl = CALUNAH_CONFIG.social.youtube;

  /* ── Featured video (data-src for lazy load) ── */
  const featureEl = qs('#video-feature');
  if (featureEl && fv && fv.youtubeId) {
    featureEl.innerHTML = `
      <div class="video-feature" data-aos="fade-up">
        <div class="video-thumb">
          <iframe data-src="https://www.youtube.com/embed/${fv.youtubeId}?rel=0"
            title="${fv.title}" frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="video-feature-info">
          <span class="section-badge gold"><i class="fab fa-youtube"></i> Latest Video</span>
          <h3>${fv.title}</h3>
          <p>${fv.description}</p>
          <a href="https://www.youtube.com/watch?v=${fv.youtubeId}" target="_blank" rel="noopener" class="btn btn-youtube">
            <i class="fab fa-youtube"></i> Watch on YouTube
          </a>
        </div>
      </div>`;
  }

  /* ── Past recordings grid (data-src for lazy load) ── */
  const gridEl = qs('#videos-grid');
  if (gridEl && vids && vids.length) {
    gridEl.innerHTML = vids.map((v, i) => `
      <div class="video-card" data-aos="fade-up" data-aos-delay="${i * 120}">
        <div class="video-thumb">
          <iframe data-src="https://www.youtube.com/embed/${v.youtubeId}?rel=0"
            title="${v.title}" frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="video-card-info">
          <h4>${v.title}</h4>
          <span><i class="fab fa-youtube"></i> ${v.description}</span>
        </div>
      </div>`).join('');
  }

  /* ── Subscribe banner ── */
  const subEl = qs('#video-subscribe');
  if (subEl) {
    subEl.innerHTML = `
      <div class="video-sub-banner" data-aos="fade-up">
        <div class="vsb-icon"><i class="fab fa-youtube"></i></div>
        <div class="vsb-text">
          <h4>More Videos Coming Soon</h4>
          <p>Subscribe to our channel and turn on notifications, be the first to watch event replays, live streams, and announcements.</p>
        </div>
        <a href="${chUrl}?sub_confirmation=1" target="_blank" rel="noopener" class="btn btn-youtube">
          <i class="fab fa-youtube"></i> Subscribe to Our Channel
        </a>
      </div>`;
  }
}


/* ============================================================
   13. LIVESTREAM HANDLER
   ============================================================ */
async function initLivestream() {
  const box         = qs('#livestream-box');
  const embedEl     = qs('#live-embed');
  const placeholder = qs('#live-placeholder');
  const statusText  = qs('#live-status-text');
  const tabs        = qsa('.lp-tab');
  if (!box) return;

  let ls = CALUNAH_CONFIG.livestream;
  try {
    const r = await fetch('data/livestream.json?t=' + Date.now());
    if (r.ok) ls = await r.json();
  } catch(e) {}

  let activePlatform = ls.platform || 'youtube';

  function setEmbed(platform) {
    activePlatform = platform;
    tabs.forEach(t => t.classList.toggle('active', t.dataset.platform === platform));
    if (!ls.active || !embedEl) return;

    let html = '';
    if (platform === 'youtube') {
      html = `<iframe src="https://www.youtube.com/embed/${ls.youtubeId}?autoplay=1&rel=0"
                      title="CALUNAH Livestream" frameborder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen></iframe>`;
    } else if (platform === 'facebook') {
      html = `<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(ls.facebookUrl)}&show_text=0&autoplay=1"
                      title="CALUNAH Facebook Live" frameborder="0"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowfullscreen></iframe>`;
    } else if (platform === 'instagram') {
      html = `<div class="live-ig-fallback">
                <i class="fab fa-instagram"></i>
                <p>Instagram Live is best experienced in the app.</p>
                <a href="${ls.instagramUrl}" target="_blank" rel="noopener" class="btn-primary">
                  Open Instagram Live
                </a>
              </div>`;
    }
    embedEl.innerHTML = html;
  }

  if (ls.active) {
    box.classList.add('is-live');
    if (placeholder) placeholder.style.display = 'none';
    if (statusText) statusText.textContent = 'LIVE NOW';
    setEmbed(activePlatform);
  } else {
    box.classList.add('offline');
    if (statusText) statusText.textContent = 'OFFLINE';
    if (embedEl) { embedEl.style.display = 'none'; }

    const nextEventEl = qs('#live-next-event');
    if (nextEventEl && ls.nextStream && ls.nextStream.title) {
      const ns = ls.nextStream;
      nextEventEl.innerHTML = `
        <div class="next-stream-card">
          <div class="ns-title">${ns.title}</div>
          <div class="ns-meta">
            ${ns.date ? `<span><i class="fas fa-calendar-alt"></i> ${ns.date}</span>` : ''}
            ${ns.time ? `<span><i class="fas fa-clock"></i> ${ns.time}</span>` : ''}
            ${ns.platform ? `<span><i class="fas fa-tv"></i> ${ns.platform}</span>` : ''}
          </div>
        </div>
      `;
    }
    if (placeholder) placeholder.style.display = '';
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => setEmbed(tab.dataset.platform));
  });
}


/* ============================================================
   14. e-NEWSLETTER ISSUES BUILDER
   ============================================================ */
function buildNewsletterIssues() {
  const list = qs('#issues-list');
  if (!list) return;

  // Inject featured reader above issues list (only once)
  const featured = CALUNAH_CONFIG.newsletters.find(n => n.featured);
  const readerWrap = qs('#nl-reader-wrap');
  if (featured && readerWrap) {
    const coverImg = featured.cover || 'images/newsletter-cover.jpg';
    readerWrap.innerHTML = `
      <div class="nl-magazine">
        <div class="nl-mag-cover" id="nl-mag-cover" role="button" tabindex="0"
             aria-label="Open ${featured.title}">
          <div class="nl-mag-book">
            <img src="${coverImg}" alt="${featured.title} cover"
                 onerror="this.style.display='none';this.parentElement.classList.add('nl-mag-nocover')">
            <div class="nl-mag-fallback">
              <i class="fas fa-book-open"></i>
              <span class="nl-mag-fallback-title">CALUNAH</span>
              <span class="nl-mag-fallback-sub">Perspectives</span>
            </div>
            <div class="nl-mag-shine"></div>
            <div class="nl-mag-spine"></div>
          </div>
          <div class="nl-mag-open-hint"><i class="fas fa-book-open"></i> Click to Read</div>
        </div>
        <div class="nl-mag-info">
          <div class="nl-featured-badge"><i class="fas fa-star"></i> Latest Issue</div>
          <h3 class="nl-featured-title">${featured.title}</h3>
          <p class="nl-featured-sub">${featured.preview}</p>
          <div class="nl-mag-actions">
            <button class="btn btn-gold nl-read-btn" id="nl-read-btn">
              <i class="fas fa-book-open"></i> Read the Magazine
            </button>
            <a href="${featured.pdf}" download class="btn btn-ghost nl-download-btn">
              <i class="fas fa-download"></i> Download PDF
            </a>
          </div>
          <p class="nl-mag-tip"><i class="fas fa-hand-pointer"></i> Flip through the pages like a real book</p>
        </div>
      </div>
    `;
    // Wire up the open-flipbook triggers
    const open = () => window.openFlipbook && window.openFlipbook(featured.pdf, featured.title);
    const cover = qs('#nl-mag-cover');
    const readBtn = qs('#nl-read-btn');
    if (cover) {
      cover.addEventListener('click', open);
      cover.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    }
    if (readBtn) readBtn.addEventListener('click', open);
  }

  // Past issues list (skip featured)
  list.innerHTML = CALUNAH_CONFIG.newsletters.map((n, i) => `
    <div class="issue-item${n.featured ? ' issue-featured' : ''}" data-aos="fade-right" data-aos-delay="${i * 60}">
      <div class="issue-icon">${n.featured ? '<i class="fas fa-star"></i>' : '<i class="fas fa-newspaper"></i>'}</div>
      <div class="issue-info">
        <div class="issue-title">${n.title}${n.featured ? ' <span class="issue-new-tag">NEW</span>' : ''}</div>
        <div class="issue-date"><i class="fas fa-calendar-alt"></i> ${n.date}</div>
        <div class="issue-preview">${n.preview}</div>
      </div>
      <a href="${n.pdf}" target="_blank" rel="noopener" class="issue-download" title="Read / Download PDF">
        <i class="fas fa-file-pdf"></i>
        <span>Read</span>
      </a>
    </div>
  `).join('');
}


/* ============================================================
   15. MEMBERSHIP TIERS BUILDER
   ============================================================ */
function buildMembership() {
  const grid = qs('#membership-grid');
  if (!grid) return;
  const t = CALUNAH_LANG[CURRENT_LANG] || CALUNAH_LANG.en;

  grid.innerHTML = CALUNAH_CONFIG.membership.map((tier, i) => {
    const tk = tier.tier.toLowerCase().replace(/\s+/g, '');
    const tierName = t[`mem.tier.${tk}`] || tier.tier;
    const period   = t['mem.period'] || tier.period;
    const cta      = t[`mem.cta.${tk}`] || tier.cta;
    const popular  = t['mem.popular'] || 'Most Popular';
    const features = tier.features.map((f, j) => t[`mem.feat.${tk}.${j}`] || f);
    return `
    <div class="membership-card ${tier.featured ? 'featured' : ''}"
         data-aos="fade-up" data-aos-delay="${i * 100}">
      ${tier.featured ? `<div class="membership-popular">${popular}</div>` : ''}
      <div class="membership-icon" style="color:${tier.color}">
        <i class="${tier.icon}"></i>
      </div>
      <h3 class="membership-tier">${tierName}</h3>
      <div class="membership-price">
        <span class="price-amount">${tier.price}</span>
        <span class="price-period">${period}</span>
      </div>
      <ul class="membership-features">
        ${features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}
      </ul>
      <a href="#membership-form" class="btn-membership" style="background:${tier.color}">
        ${cta}
      </a>
    </div>`;
  }).join('');
}


/* ============================================================
   16. MEMBERSHIP APPLICATION FORM
   ============================================================ */
function initMembershipForm() {
  const form = qs('#membership-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = qs('[type=submit]', form);
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting…';
    btn.disabled = true;

    const data = Object.fromEntries(new FormData(form));
    data._subject   = 'New CALUNAH Membership Application';
    data._template  = 'table';
    data._captcha   = 'false';
    data._replyto   = data.email || '';
    /* Auto-reply receipt sent back to applicant */
    data._autoresponse = `Dear ${data.firstName || 'Valued Applicant'},\n\nThank you for applying to become a member of CALUNAH, Club des Alumni de l'Université Adventiste d'Haïti.\n\nYour application for "${data.membershipType || 'CALUNAH Membership'}" has been received and is currently under review. Our team will contact you within 3 to 5 business days.\n\n────────────────────────\nCALUNAH\n2990 Hester Avenue SE\nPalm Bay, FL 32909\ninfo@calunah.org | 631-961-9945\n────────────────────────\n\nThis is a confirmation of your submission. Please keep it for your records.\n\nWith gratitude,\nCALUNAH Membership Team`;

    try {
      const res = await fetch('https://formsubmit.co/ajax/info@calunah.org', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body:    JSON.stringify(data)
      });
      if (res.ok) {
        form.innerHTML = `
          <div class="form-success">
            <i class="fas fa-check-circle"></i>
            <h3>Application Received!</h3>
            <p>Thank you for applying to join CALUNAH. A confirmation has been sent to <strong>${data.email || 'your email'}</strong>. We will review your application and contact you within 3 to 5 business days.</p>
          </div>
        `;
      } else throw new Error();
    } catch {
      btn.innerHTML = orig;
      btn.disabled  = false;
      showFormError(form, 'Submission failed. Please email membership@calunah.org directly.');
    }
  });
}


/* ============================================================
   16b. RECURRING MEMBERSHIP WIDGET
   ============================================================ */
function initRecurringMembership() {
  const wrap = qs('#recurring-section');
  if (!wrap) return;

  let period = 'monthly';   // 'monthly' | 'yearly'
  let amount = 50;          // default $50

  const summaryEl  = qs('#recurring-summary', wrap);
  const zelleBtnEl = qs('#rec-zelle-btn', wrap);
  const ppBtnEl    = qs('#rec-paypal-btn', wrap);
  const customEl   = qs('#rec-custom', wrap);
  const stripeBtnEl= qs('#rec-stripe-btn', wrap);

  const chapterEl = qs('#rec-chapter', wrap);

  /* Build PayPal URL with pre-filled amount and chapter */
  function paypalURL(amt) {
    const ch = chapterEl ? chapterEl.value : '';
    const name = encodeURIComponent('CALUNAH Recurring Membership' + (ch && ch !== 'none' && ch !== 'prefer-not' ? ' - ' + ch : ''));
    return `https://www.paypal.com/donate?business=donate%40calunah.org&amount=${amt}&currency_code=USD&item_name=${name}`;
  }

  /* Update summary line and PayPal link */
  function refresh() {
    const label = period === 'yearly'
      ? `$${amount} / year <small style="opacity:.65;font-size:.78rem">(≈ $${Math.round(amount / 12)}/mo)</small>`
      : `$${amount} / month`;
    summaryEl.innerHTML = `You'll be charged <strong>${label}</strong>`;
    ppBtnEl.href = paypalURL(amount);
  }

  if (chapterEl) chapterEl.addEventListener('change', refresh);

  /* Period toggle */
  qsa('.rec-period-btn', wrap).forEach(btn => {
    btn.addEventListener('click', () => {
      period = btn.dataset.period;
      qsa('.rec-period-btn', wrap).forEach(b => b.classList.toggle('active', b === btn));
      refresh();
    });
  });

  /* Preset amount buttons */
  qsa('.rec-amt-btn', wrap).forEach(btn => {
    btn.addEventListener('click', () => {
      amount = parseInt(btn.dataset.amount, 10);
      qsa('.rec-amt-btn', wrap).forEach(b => b.classList.toggle('active', b === btn));
      if (customEl) customEl.value = '';
      refresh();
    });
  });

  /* Custom amount input */
  if (customEl) {
    customEl.addEventListener('input', () => {
      const val = parseInt(customEl.value, 10);
      if (val >= 25) {
        amount = val;
        qsa('.rec-amt-btn', wrap).forEach(b => b.classList.remove('active'));
        refresh();
      }
    });
  }

  /* Card payment via Stripe (one-time charge for the selected amount) */
  if (stripeBtnEl) {
    stripeBtnEl.addEventListener('click', async () => {
      const orig = stripeBtnEl.innerHTML;
      stripeBtnEl.disabled = true;
      stripeBtnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading…';
      try {
        const chapter = chapterEl ? chapterEl.value : '';
        const r = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            eventTitle:  'CALUNAH Membership Contribution',
            eventId:     'membership',
            ticketLabel: `${period === 'yearly' ? 'Yearly' : 'Monthly'} Support`,
            price:       amount,
            quantity:    1,
            chapter:     chapter || 'Not specified'
          })
        });
        const data = await r.json();
        if (r.ok && data.url) { window.location.href = data.url; return; }
        showPublicToast(data.error || 'Card checkout is unavailable right now. Please use Zelle or PayPal.');
      } catch (e) {
        showPublicToast('A network error occurred. Please try again, or use Zelle/PayPal.');
      }
      stripeBtnEl.disabled = false;
      stripeBtnEl.innerHTML = orig;
    });
  }

  refresh(); // set initial state
}


/* ============================================================
   17. NEWSLETTER SIGNUP FORM
   ============================================================ */
function initNLSignupForm() {
  qsa('#nl-signup-form, .nl-form, #newsletter-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn     = qs('[type=submit]', form);
      const orig    = btn.innerHTML;
      const success = qs('#nl-signup-success', form) || qs('.nl-success-msg', form) || qs('#nl-success', form);
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
      btn.disabled  = true;

      const data = Object.fromEntries(new FormData(form));
      data._subject      = 'New CALUNAH Newsletter Subscriber';
      data._captcha      = 'false';
      data._replyto      = data.email || '';
      data._autoresponse = `Welcome to the CALUNAH Newsletter!\n\nDear ${data.firstName || 'Friend'},\n\nYou have been successfully subscribed to the CALUNAH quarterly newsletter.\n\nYou will receive our next issue with alumni news, scholarship announcements, upcoming events, and community stories.\n\n────────────────────────\nCALUNAH, calunah.org\ninfo@calunah.org | 631-961-9945\n────────────────────────\n\nTo unsubscribe, simply reply to this email.\n\nWith gratitude,\nCALUNAH Communications Team`;

      try {
        const res = await fetch('https://formsubmit.co/ajax/info@calunah.org', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body:    JSON.stringify(data)
        });

        if (res.ok) {
          if (success) {
            success.style.display = 'flex';
            btn.style.display     = 'none';
          } else {
            form.innerHTML = `
              <div class="nl-success">
                <i class="fas fa-check-circle"></i>
                <p>You're subscribed! Welcome to the CALUNAH community.</p>
              </div>
            `;
          }
        } else throw new Error();
      } catch {
        btn.innerHTML = orig;
        btn.disabled  = false;
        showFormError(form, 'Subscription failed. Please try again or email newsletter@calunah.org.');
      }
    });
  });
}


/* ============================================================
   17c. AI WRITING ASSISTANT
   ============================================================ */
function initAIAssist() {
  /* Target only free-text textareas (not ticket notes or short fields) */
  const fields = [
    qs('#membership-form textarea[name="motivation"]'),
    qs('#contact-form textarea[name="message"]')
  ].filter(Boolean);
  if (!fields.length) return;

  /* ── Build the floating panel (once) ── */
  const panel = document.createElement('div');
  panel.id        = 'ai-assist-panel';
  panel.className = 'ai-assist-panel';
  panel.innerHTML = `
    <div class="aip-header">
      <span class="aip-badge"><i class="fas fa-wand-magic-sparkles"></i> AI Writing Assistant</span>
      <span class="aip-lang-badge" id="aip-lang">EN</span>
      <button class="aip-close" id="aip-close" aria-label="Close">&#x2715;</button>
    </div>
    <div class="aip-loading" id="aip-loading"><i class="fas fa-spinner fa-spin"></i> Analyzing…</div>
    <div class="aip-body" id="aip-body">
      <div class="aip-correction" id="aip-correction">
        <div class="aip-section-label"><i class="fas fa-spell-check"></i> Suggested correction</div>
        <div class="aip-corr-text" id="aip-corr-text"></div>
        <button class="aip-apply" id="aip-apply"><i class="fas fa-check"></i> Apply Fix</button>
      </div>
      <div class="aip-completions" id="aip-completions">
        <div class="aip-section-label"><i class="fas fa-pen-nib"></i> Continue writing</div>
        <div class="aip-chips" id="aip-chips"></div>
      </div>
    </div>`;
  document.body.appendChild(panel);

  let activeField  = null;
  let debounce     = null;
  let pending      = false;
  let lastText     = '';
  let pendingFix   = null;

  const langBadge      = qs('#aip-lang',        panel);
  const loadingEl      = qs('#aip-loading',      panel);
  const bodyEl         = qs('#aip-body',         panel);
  const correctionEl   = qs('#aip-correction',   panel);
  const corrTextEl     = qs('#aip-corr-text',    panel);
  const chipsEl        = qs('#aip-chips',        panel);
  const completionsEl  = qs('#aip-completions',  panel);

  function currentLang() { return localStorage.getItem('calunah-lang') || 'en'; }

  function positionPanel(field) {
    const rect    = field.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;
    const scrollX = window.scrollX || window.pageXOffset;
    panel.style.top   = (rect.bottom + scrollY + 6) + 'px';
    panel.style.left  = Math.max(8, rect.left + scrollX) + 'px';
    panel.style.width = Math.min(rect.width, window.innerWidth - 16) + 'px';
  }

  function hidePanel() {
    panel.classList.remove('aip-visible');
    clearTimeout(debounce);
  }

  function showLoading(field) {
    activeField = field;
    const lang = currentLang().toUpperCase();
    langBadge.textContent = lang === 'KR' ? 'KR' : lang;
    positionPanel(field);
    loadingEl.style.display = '';
    bodyEl.style.display    = 'none';
    panel.classList.add('aip-visible');
  }

  function showResults(field, data) {
    const { hasError, correction, completions } = data;
    let hasContent = false;

    /* Grammar correction */
    if (hasError && correction && correction.trim() !== lastText.trim()) {
      corrTextEl.textContent = correction;
      correctionEl.style.display = '';
      pendingFix = correction;
      hasContent = true;
    } else {
      correctionEl.style.display = 'none';
      pendingFix = null;
    }

    /* Word completion chips */
    if (completions && completions.length > 0) {
      chipsEl.innerHTML = completions.map(c =>
        `<button class="aip-chip" data-val="${c.replace(/"/g, '&quot;')}">${c}</button>`
      ).join('');
      chipsEl.querySelectorAll('.aip-chip').forEach(chip => {
        chip.addEventListener('mousedown', e => {
          e.preventDefault(); // keep focus on field
          if (!activeField) return;
          const val  = chip.dataset.val;
          const cur  = activeField.value.trimEnd();
          const sep  = cur && !cur.endsWith(' ') ? ' ' : '';
          activeField.value = cur + sep + val + ' ';
          activeField.dispatchEvent(new Event('input'));
          activeField.focus();
          hidePanel();
        });
      });
      completionsEl.style.display = '';
      hasContent = true;
    } else {
      completionsEl.style.display = 'none';
    }

    if (!hasContent) { hidePanel(); return; }

    loadingEl.style.display = 'none';
    bodyEl.style.display    = '';
    positionPanel(field);
  }

  async function fetchSuggestions(field, text) {
    if (pending) return;
    pending = true;
    showLoading(field);
    try {
      const r = await fetch('/api/ai-assist', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ text, language: currentLang() })
      });
      if (!r.ok || !field.isConnected) { hidePanel(); return; }
      const data = await r.json();
      if (data.unavailable) { hidePanel(); return; }
      showResults(field, data);
    } catch(e) {
      hidePanel();
    } finally {
      pending = false;
    }
  }

  /* Apply-fix button */
  qs('#aip-apply', panel).addEventListener('click', () => {
    if (activeField && pendingFix) {
      activeField.value = pendingFix;
      activeField.dispatchEvent(new Event('input'));
      activeField.focus();
    }
    hidePanel();
  });

  /* Close button */
  qs('#aip-close', panel).addEventListener('click', () => hidePanel());

  /* Hide when clicking outside */
  document.addEventListener('click', e => {
    if (!panel.contains(e.target) && !fields.includes(e.target)) hidePanel();
  });

  /* Re-position on scroll/resize */
  window.addEventListener('scroll', () => { if (activeField) positionPanel(activeField); }, { passive: true });
  window.addEventListener('resize', () => { if (activeField) positionPanel(activeField); }, { passive: true });

  /* Attach to each qualifying textarea */
  fields.forEach(field => {
    /* Show "AI" watermark badge on the field */
    field.closest('.form-group')?.classList.add('ai-field');

    field.addEventListener('input', () => {
      clearTimeout(debounce);
      activeField = field;
      const text = field.value.trim();
      if (text.length < 12 || text === lastText) { hidePanel(); return; }
      debounce = setTimeout(() => {
        lastText = text;
        fetchSuggestions(field, text);
      }, 950);
    });

    field.addEventListener('focus', () => { activeField = field; });

    field.addEventListener('blur', e => {
      /* Don't hide if user clicked inside the panel */
      if (!panel.contains(e.relatedTarget)) {
        setTimeout(() => {
          if (!panel.matches(':hover')) hidePanel();
        }, 150);
      }
    });
  });
}


/* ============================================================
   17b. DONATE CHAPTER NOTE
   ============================================================ */
function updateDonateChapterNote(val) {
  const note = qs('#donate-chapter-note');
  if (!note) return;
  if (!val || val === 'none' || val === 'prefer-not') {
    note.style.display = 'none';
    return;
  }
  note.innerHTML = `<i class="fas fa-info-circle"></i> Please write <strong>${val}</strong> in the memo or notes when donating via Zelle, PayPal, or check so we can credit your chapter.`;
  note.style.display = '';
}


/* ============================================================
   18. CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = qs('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = qs('[type=submit]', form);
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled  = true;

    const data = Object.fromEntries(new FormData(form));
    data._subject  = 'New Message from CALUNAH Website';
    data._template = 'table';
    data._captcha  = 'false';

    try {
      const res = await fetch('https://formsubmit.co/ajax/info@calunah.org', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body:    JSON.stringify(data)
      });
      if (res.ok) {
        const successEl = qs('#form-success', form);
        btn.innerHTML = orig;
        btn.disabled  = false;
        if (successEl) {
          successEl.style.display = 'block';
          form.reset();
          setTimeout(() => { successEl.style.display = 'none'; }, 6000);
        }
      } else throw new Error();
    } catch {
      btn.innerHTML = orig;
      btn.disabled  = false;
      showFormError(form, 'Failed to send. Please email info@calunah.org directly.');
    }
  });
}

function showFormError(form, msg) {
  let err = qs('.form-error', form);
  if (!err) {
    err = document.createElement('div');
    err.className = 'form-error';
    form.appendChild(err);
  }
  err.textContent = msg;
  err.style.display = 'block';
  setTimeout(() => { err.style.display = 'none'; }, 6000);
}


/* ============================================================
   18b. NAVBAR LOGO CANVAS (white-bg chroma key)
   Draws the spinning logo video onto a canvas each frame,
   flood-filling the white background from all 4 edges and
   setting those pixels transparent so the coin floats on
   the navbar with no visible box.
   ============================================================ */
function initLogoCanvas() {
  const canvas = qs('.nav-logo-canvas');
  const video  = qs('.nav-logo-vid');
  if (!canvas || !video) return;
  video.play().catch(function(){});

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const W = 256, H = 256;
  canvas.width  = W;
  canvas.height = H;

  const N    = W * H;
  const bg   = new Uint8Array(N);
  const bq   = new Int32Array(N);
  const THRESH = 228;
  let   frameData, qTail;

  // Zoom into the center of the video (10 % crop per side) so the coin
  // fills the circle instead of floating in padded empty space.
  let sx = 0, sy = 0, sw = 2880, sh = 2880;
  function initCrop() {
    const vw = video.videoWidth  || 2880;
    const vh = video.videoHeight || 2880;
    const c  = 0.10;
    sx = (vw * c)           | 0;
    sy = (vh * c)           | 0;
    sw = (vw * (1 - c * 2)) | 0;
    sh = (vh * (1 - c * 2)) | 0;
  }

  function seed(i) {
    if (bg[i]) return;
    const p = i * 4;
    if (frameData[p] >= THRESH && frameData[p+1] >= THRESH && frameData[p+2] >= THRESH) {
      bg[i] = 1;
      bq[qTail++] = i;
    }
  }

  function processFrame() {
    if (video.readyState < 2) return;
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, W, H);
    const img = ctx.getImageData(0, 0, W, H);
    frameData = img.data;
    bg.fill(0);
    let qHead = 0;
    qTail = 0;
    for (let x = 0; x < W; x++) { seed(x); seed((H-1)*W+x); }
    for (let y = 1; y < H-1; y++) { seed(y*W); seed(y*W+W-1); }
    while (qHead < qTail) {
      const i = bq[qHead++];
      const x = i % W, y = (i / W) | 0;
      if (x > 0)   seed(i-1);
      if (x < W-1) seed(i+1);
      if (y > 0)   seed(i-W);
      if (y < H-1) seed(i+W);
    }
    for (let i = 0; i < N; i++) { if (bg[i]) frameData[i*4+3] = 0; }
    ctx.putImageData(img, 0, 0);
  }

  function startLoop() {
    if (typeof video.requestVideoFrameCallback === 'function') {
      // Fires only when the video has a new frame — no wasted CPU between frames
      function onFrame() { processFrame(); video.requestVideoFrameCallback(onFrame); }
      video.requestVideoFrameCallback(onFrame);
    } else {
      // Fallback: rAF throttled to ~24fps
      var lastTs = 0;
      function rafLoop(ts) {
        if (ts - lastTs >= 42) { lastTs = ts; processFrame(); }
        requestAnimationFrame(rafLoop);
      }
      requestAnimationFrame(rafLoop);
    }
  }

  if (video.readyState >= 1) initCrop();
  else video.addEventListener('loadedmetadata', initCrop);
  if (video.readyState >= 2) startLoop();
  else video.addEventListener('loadeddata', startLoop);
}


/* ============================================================
   19. SOCIAL LINKS
   ============================================================ */
function updateSocialLinks() {
  const map = {
    '.social-facebook':  CALUNAH_CONFIG.social.facebook,
    '.social-instagram': CALUNAH_CONFIG.social.instagram,
    '.social-twitter':   CALUNAH_CONFIG.social.twitter,
    '.social-youtube':   CALUNAH_CONFIG.social.youtube
  };
  Object.entries(map).forEach(([sel, url]) => {
    qsa(sel).forEach(a => { if (url) a.href = url; });
  });
}


/* ============================================================
   20. BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = qs('#back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => jumpToTarget(() => 0));
}


/* ============================================================
   20b. READING PROGRESS BAR
   Slim gradient bar at the very top that fills as you scroll.
   ============================================================ */
function initReadProgress() {
  let bar = qs('.read-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }
  let ticking = false;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const ratio = max > 0 ? Math.min(h.scrollTop / max, 1) : 0;
    bar.style.transform = 'scaleX(' + ratio + ')';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}


/* ============================================================
   21. FALLING LOGOS ANIMATION
   ============================================================ */
function initFallingLogos() {
  // Create the canvas if it doesn't exist in HTML
  let canvas = qs('#logo-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'logo-canvas';
    Object.assign(canvas.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         '100%',
      height:        '100%',
      pointerEvents: 'none',
      zIndex:        '2',
      opacity:       '0',
      transition:    'opacity 2s ease'
    });
    document.body.appendChild(canvas);
  }
  const ctx = canvas.getContext('2d', { alpha: true });
  let W, H;
  const logos = [];
  // Lighter counts — the full-screen canvas composites every frame, so fewer = smoother scroll
  const COUNT = window.innerWidth < 768 ? 4 : 8;
  const logoImg = new Image();
  logoImg.src = 'images/logo.png';

  // Faded on phones (kept subtle so it never competes with content), full on desktop
  const onOpacity = () => (window.innerWidth < 768 ? '0.12' : '1');

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    // Keep opacity in sync across rotation / breakpoint changes, but only
    // once the canvas has been activated (don't pre-empt the fade-in).
    if (canvas.style.opacity !== '0') canvas.style.opacity = onOpacity();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  canvas.style.opacity    = '0';
  canvas.style.transition = 'opacity 2s ease';

  const splash = qs('#splash');

  function activateCanvas() {
    canvas.style.opacity = onOpacity();
    initLogoParticles();
  }

  if (!splash) {
    setTimeout(activateCanvas, 400);
  } else {
    const obs = new MutationObserver(() => {
      if (splash.classList.contains('hidden') || !splash.isConnected) {
        obs.disconnect();
        setTimeout(activateCanvas, 300);
      }
    });
    obs.observe(splash, { attributes: true, childList: true });
  }

  class Logo {
    constructor(staggerIndex) { this.reset(true, staggerIndex); }
    reset(init, stagger) {
      this.size   = Math.random() * 44 + 18;
      this.x      = Math.random() * (W || window.innerWidth);
      this.y      = init ? -this.size - (stagger || 0) * 90 : -this.size - Math.random() * 200;
      this.speed  = Math.random() * 0.9 + 0.35;
      this.drift  = (Math.random() - 0.5) * 0.55;
      this.rot    = Math.random() * Math.PI * 2;
      this.rotSpd = (Math.random() - 0.5) * 0.025;
      this.alpha  = Math.random() * 0.10 + 0.04;
      this.targetAlpha = this.alpha;
      this.sparkTimer  = Math.random() * 220 + 60;
    }
    update() {
      this.y += this.speed;
      this.x += this.drift;
      this.rot += this.rotSpd;

      this.sparkTimer--;
      if (this.sparkTimer <= 0) {
        this.sparkTimer  = Math.random() * 220 + 80;
        this.targetAlpha = Math.random() * 0.52 + 0.08;
      }
      // Ease toward target, then return to resting
      this.alpha += (this.targetAlpha - this.alpha) * 0.035;
      if (Math.abs(this.alpha - this.targetAlpha) < 0.008) {
        this.targetAlpha = Math.random() * 0.09 + 0.04;
      }

      const curH = H || window.innerHeight;
      const curW = W || window.innerWidth;
      if (this.y > curH + this.size + 30) this.reset(false);
      if (this.x < -this.size * 2 || this.x > curW + this.size * 2) {
        this.x = Math.random() * curW;
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.globalAlpha = Math.min(this.alpha, 1);
      // shadowBlur removed, was causing scroll lag on all devices
      ctx.drawImage(logoImg, -this.size / 2, -this.size / 2, this.size, this.size);
      ctx.restore();
    }
  }

  // Pause animation when tab is not visible to save CPU/GPU
  let logoPaused = false;
  document.addEventListener('visibilitychange', () => { logoPaused = document.hidden; });

  // Pause the canvas while actively scrolling — frees the GPU so scrolling stays buttery
  let scrolling = false, scrollTimer = null;
  window.addEventListener('scroll', () => {
    scrolling = true;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { scrolling = false; }, 140);
  }, { passive: true });

  function initLogoParticles() {
    for (let i = 0; i < COUNT; i++) logos.push(new Logo(i));
    const FRAME_MS = 1000 / 30;   // cap at 30fps (plenty for slow-falling logos)
    let last = 0;
    (function loop(now) {
      requestAnimationFrame(loop);
      if (logoPaused || scrolling) return;          // skip work while scrolling
      if (now - last < FRAME_MS) return;            // throttle to 30fps
      last = now;
      ctx.clearRect(0, 0, W, H);
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        logos.forEach(l => { l.update(); l.draw(); });
      }
    })(0);
  }
}


/* ============================================================
   22. SMOOTH SCROLL for anchor links
   ============================================================ */
/* Quick eased jump to an absolute Y position - always lands in ~280ms
   no matter how far away the target is, so long pages never feel like
   they're scrolling past everything to get there. Re-checks the target's
   position every frame so late layout shifts (menu closing, images
   loading) don't throw off the landing spot. */
function jumpToTarget(getTop) {
  const startY = window.scrollY;
  const startTime = performance.now();
  const duration = 280;
  (function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const top = Math.max(0, getTop());
    window.scrollTo(0, startY + (top - startY) * eased);
    if (t < 1) requestAnimationFrame(step);
  })(startTime);
}

function initSmoothScroll() {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = qs(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    jumpToTarget(() => target.getBoundingClientRect().top + window.scrollY - 80);
  });
}

/* When the page is opened with a #hash (e.g. from a QR code), jump straight to
   that target AFTER dynamic content is built, offset for the fixed navbar, and
   briefly highlight it so the visitor sees exactly where to act. */
function initHashLanding() {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return;
  // Wait for dynamic sections (events/tickets) to render, then jump
  setTimeout(() => {
    const target = qs(hash);
    if (!target) return;
    jumpToTarget(() => target.getBoundingClientRect().top + window.scrollY - 80);
    target.classList.add('hash-highlight');
    setTimeout(() => target.classList.remove('hash-highlight'), 2200);
  }, 900);
}


/* ============================================================
   23. DONATION AMOUNT SELECTOR
   ============================================================ */
function initDonation() {
  const amountBtns  = qsa('.donate-amount-btn');
  const customInput = qs('#donate-custom');
  const donateBtn   = qs('#donate-submit-btn');
  if (!amountBtns.length && !donateBtn) return;

  let selectedAmount = '';

  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedAmount = btn.dataset.amount;
      if (customInput) customInput.value = '';
    });
  });

  if (customInput) {
    customInput.addEventListener('input', () => {
      amountBtns.forEach(b => b.classList.remove('selected'));
      selectedAmount = customInput.value;
    });
  }

  if (donateBtn) {
    donateBtn.addEventListener('click', () => {
      const amt = (customInput && customInput.value) ? customInput.value : selectedAmount;
      if (!amt || isNaN(parseFloat(amt)) || parseFloat(amt) <= 0) {
        showPublicToast('Please select or enter a donation amount.', 'info');
        return;
      }
      const url = `https://www.paypal.com/donate?business=donations@calunah.org&amount=${encodeURIComponent(amt)}&currency_code=USD&item_name=CALUNAH+Donation`;
      window.open(url, '_blank', 'noopener');
    });
  }
}


/* ============================================================
   24. COOKIE CONSENT BANNER
   ============================================================ */
function initCookieBanner() {
  if (localStorage.getItem('calunah-cookies')) return;
  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.innerHTML = `
    <div class="cookie-content">
      <i class="fas fa-cookie-bite"></i>
      <p><span data-i18n="cookie.text">We use cookies to improve your experience on our site. By continuing to browse, you agree to our</span>
         <a href="/privacy" class="cookie-link" data-i18n="footer.links.privacy">Privacy Policy</a>.</p>
      <div class="cookie-btns">
        <button class="cookie-accept btn-primary" data-i18n="cookie.accept">Accept</button>
        <button class="cookie-decline btn-outline" data-i18n="cookie.decline">Decline</button>
      </div>
    </div>
  `;
  document.body.appendChild(banner);
  setTimeout(() => banner.classList.add('visible'), 1800);

  qs('.cookie-accept', banner).addEventListener('click', () => {
    localStorage.setItem('calunah-cookies', 'accepted');
    banner.classList.remove('visible');
    setTimeout(() => banner.remove(), 500);
  });
  qs('.cookie-decline', banner).addEventListener('click', () => {
    localStorage.setItem('calunah-cookies', 'declined');
    banner.classList.remove('visible');
    setTimeout(() => banner.remove(), 500);
  });
}


/* ============================================================
   25. ACCESSIBILITY HELPERS
   ============================================================ */
function initAccessibility() {
  document.addEventListener('keydown', () => document.body.classList.add('keyboard-nav'));
  document.addEventListener('mousedown', () => document.body.classList.remove('keyboard-nav'));
}


/* ============================================================
   26. CURRENT YEAR IN FOOTER
   ============================================================ */
function updateYear() {
  qsa('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}


/* ============================================================
   27. LAZY-LOAD iframes
   ============================================================ */
function initLazyIframes() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const iframe = entry.target;
      if (iframe.dataset.src) {
        iframe.src = iframe.dataset.src;
        delete iframe.dataset.src;
      }
      obs.unobserve(iframe);
    });
  }, { rootMargin: '200px' });
  qsa('iframe[data-src]').forEach(f => obs.observe(f));
}


/* ============================================================
   28. LANGUAGE TRANSLATION SYSTEM
   EN = English | FR = Français | KR = Kreyòl ayisyen
   ============================================================ */
const CALUNAH_LANG = {

  en: {
    /*, Navigation, */
    'nav.home':             'Home',
    'nav.about':            'About',
    'nav.work':             'Our Work',
    'nav.events':           'Events',
    'nav.gallery':          'Gallery',
    'nav.videos':           'Videos',
    'nav.newsletter':       'Newsletter',
    'nav.membership':       'Membership',
    'nav.contact':          'Contact',
    'nav.donate':           'Donate',
    'nav.dd.mission':       'Mission & Values',
    'nav.dd.history':       'Our History',
    'nav.dd.committee':     'Executive Committee',
    'nav.dd.chapters':      'Chapter Presidents',
    'nav.dd.donors':        'Donors & Partners',
    /*, Hero, */
    'hero.desc':            'Uniting UNAH graduates across the globe through shared faith, fellowship, and an unwavering commitment to excellence.',
    'hero.btn1':            'Our Story',
    'hero.btn2':            'Join CALUNAH',
    'hero.btn3':            ' Donate',
    /*, Stats, */
    'stats.years':          'Years Strong',
    'stats.alumni':         'Alumni Worldwide',
    'stats.countries':      'Countries',
    'stats.scholarships':   'Scholarships Awarded',
    'stats.events':         'Annual Events',
    /*, About, */
    'about.badge':          'Who We Are',
    'about.title':          'About CALUNAH',
    'about.missionHead':    'Our Mission',
    'about.val.faith':      'Faith',
    'about.val.faith.desc': 'Grounded in Seventh-day Adventist Christian values and principles',
    'about.val.unity':      'Unity',
    'about.val.unity.desc': 'Bringing together alumni from every background, country, and career path',
    'about.val.excellence': 'Excellence',
    'about.val.excellence.desc': 'Upholding UNAH\'s legacy of academic and professional achievement',
    'about.val.service':    'Service',
    'about.val.service.desc':'Giving back to Haiti and empowering the next generation of students',
    'about.btn1':           'Become a Member',
    'about.btn2':           'Our History',
    /*, History, */
    'history.badge':        'Our Story',
    'history.title':        'Our History',
    'history.sub':          'Three decades of excellence, unity, and service to Haiti and the world',
    /*, Work, */
    'work.badge':           'Making a Difference',
    'work.title':           'Our Work',
    'work.sub':             'Six pillars of impact, transforming lives in Haiti and across the diaspora',
    /*, Committee, */
    'committee.badge':      'Leadership',
    'committee.title':      'Executive Committee',
    'committee.sub':        'Dedicated leaders serving our alumni community with integrity and vision',
    'committee.note':       'Committee members are elected by the CALUNAH membership for 2-year terms.',
    'committee.contact':    'Contact',
    'committee.motto': 'The mission continues with faith, courage and hope.',
    'committee.tier.officers': 'Executive Officers',
    'committee.tier.directors': 'Directors and Board Members',
    'committee.tier.advisors': 'Advisors and Consultants',
    'newyear.badge':          'New Year 2027',
    'newyear.title':          'Happy New Year 2027',
    'newyear.sub':            'Our 2026 keepsake book: a year of service, remembrance and hope, with our wishes for 2027.',
    'newyear.watch':          'Watch with Sound',
    'newyear.continue':       'Continue to the Website',
    'newyear.read':           'Read the New Year Messages',
    'newyear.msg.note':       '',
    'newyear.chair.title':    'New Year’s Message 2027',
    'newyear.chair.from':     'from the Chairwoman',
    'newyear.chair.role':     'Chair, Board of Directors',
    'newyear.chair.p1':       'As 2027 arrives across time zones around the globe, the fading year quietly slips into history … In retrospect, 2026 has been a year of achievements and disappointments, of serious challenges met with steadfast determination to overcome adversity and build toward greater things. I pause with gratitude for the journey we have shared and for the many individuals whose dedication and kindness have enriched the CALUNAH family.',
    'newyear.chair.p2':       'On a personal note, 2026 will remain a year of profound sorrow following the passing of my visionary husband who, alongside me, brought CALUNAH into existence. His absence has left a void beyond words. Yet I take comfort in knowing that the ideals we cherished live on through the dedication of those who advance this cause.',
    'newyear.chair.p3':       'For 33 years, and throughout this closing year, we at CALUNAH have upheld our mission of education and service through the devotion of our leaders and the generosity of our members, alumni, and supporters. That support has provided scholarships and other forms of financial assistance to help students pursue their aspirations. These achievements reflect a united front in action.',
    'newyear.chair.p4':       'My sincere appreciation goes to the Executive Committee, our chapter directors, and everyone else whose commitment keeps our mission going. Every effort, whether visible or behind the scenes, contributes to our collective successes.',
    'newyear.chair.p5':       'As we enter 2027, may we deepen our sense of fellowship and shared purpose while continuing to cultivate a spirit of mutual respect and generosity. May our enduring devotion to our alma mater motivate us to serve beyond its walls, <em>sans frontières</em>.',
    'newyear.chair.p6':       'Above all, may God grant us the discernment to continue making a meaningful difference. Together.',
    'newyear.chair.p7':       'With heartfelt wishes for a blessed and fulfilling New Year! <em>Bonne année!</em>',
    'newyear.pres.title':     'A New Year Message',
    'newyear.pres.from':      'from the Executive President',
    'newyear.pres.role':      'Executive President, CALUNAH',
    'newyear.pres.p1':        'As we welcome the New Year, I extend my warmest wishes for a Happy, Healthy, and Blessed New Year to every member, friend, and supporter of CALUNAH!',
    'newyear.pres.p2':        'With a grateful heart, I sincerely thank everyone who has given their time, talents, prayers, and financial support to advance our projects and strengthen our commitment to education. Every contribution, whether big or small, has made a difference and helped us move our mission forward. Your dedication and generosity are deeply appreciated.',
    'newyear.pres.p3':        'As we look ahead to the coming year, let us renew our commitment to education, which remains at the heart of CALUNAH’s mission. Through our scholarship fund, we can invest in the dreams of young people, open doors to academic success, and make a lasting difference in the lives of students and their families. May we continue to give generously and work together to ensure that financial limitations never become a barrier to a student’s educational future.',
    'newyear.pres.p4':        'As we pursue our goals in the coming year, I pray that God will guide our plans, strengthen our unity, open new doors, and grant us success in all that we undertake.',
    'newyear.pres.verse':     '“And let us not be weary in well doing: for in due season we shall reap, if we faint not.”',
    'newyear.pres.ref':       'Galatians 6:9 (KJV)',
    'newyear.pres.p6':        'Together, with God leading the way, let us continue to build, uplift, and invest in education for a brighter tomorrow.',
    'newyear.pres.p7':        'Happy New Year to the entire CALUNAH family!',
    'newyear.pres.close':     'With gratitude and best wishes,',
    'role.chair':             'Chairwoman and Co-Founder',
    'role.president':         'Executive President',
    'role.vicePresident':     'Executive Vice President',
    'role.secretary':         'Executive Secretary',
    'role.asstSecretary':     'Assistant Secretary',
    'role.treasurer':         'Executive Treasurer',
    'role.financeController': 'Finance Controller',
    'role.communications':    'Communications Director',
    'role.membership':        'Membership Director',
    'role.fundraising':       'Fundraising Director',
    'role.it':                'IT Director',
    'role.chaplain':          'Chaplain',
    'role.boardMember':       'Executive Board Member',
    'role.advisor':           'Advisor',
    'role.itMedia':           'IT and Media Consultant',
    'role.newsletter':        'E-Newsletter Consultant',
    /*, Chapters, */
    'chapters.badge':       'Around the World',
    'chapters.title':       'Chapter Presidents',
    'chapters.sub':         'CALUNAH chapters unite our alumni family across cities, countries, and continents',
    'chapters.president':   'Chapter President',
    'chapters.contact':     'Contact Chapter',
    'chapters.cta':         'Start a Chapter in Your City',
    /*, Donors, */
    'donors.badge':         'With Gratitude',
    'donors.title':         'Donors & Partners',
    'donors.sub':           'We are deeply grateful to the generous individuals and organizations who make our mission possible',
    'donors.platinum':      'Platinum Partners',
    'donors.gold':          'Gold Partners',
    'donors.silver':        'Silver Partners',
    'donors.become':        'Become a Partner',
    'donors.cta.btn':       'Partner With Us',
    /*, Scholar Stories, */
    'scholars.badge':       'Lives You Change',
    'scholars.title':       'Scholar Stories',
    'scholars.sub':         'Meet the students whose journeys are made possible by your generosity',
    'scholars.cta':         'Sponsor a Scholar',
    /*, Testimonials, */
    'testimonials.badge':   'In Their Words',
    'testimonials.title':   'Voices of Our Community',
    'testimonials.sub':     'Alumni, students, and supporters share what CALUNAH means to them',
    /*, Partners, */
    'partners.badge':       'Stronger Together',
    'partners.title':       'Our Partners',
    'partners.sub':         'Organizations and institutions that walk alongside us in our mission',
    /*, Events, */
    'events.badge':         'Stay Connected',
    'events.title':         'Upcoming Events',
    'events.sub':           'Enriching experiences that strengthen our alumni family. Submit your own event below.',
    /*, Gallery, */
    'gallery.badge':        'Moments We Cherish',
    'gallery.title':        'Photo Gallery',
    'gallery.sub':          'Celebrating togetherness, achievement, and our beautiful community',
    'gallery.viewalbum':    'View album',
    'gallery.album.gala2024':   'Annual Gala 2024',
    'gallery.album.gala2023':   'Spring Gala 2023',
    'gallery.album.build':      'Dormitory Construction',
    'gallery.album.auditorium': 'New Auditorium Chairs',
    'gallery.album.water':      'Dlo UNAH Water Project',
    'gallery.album.community':  'Community & Outreach',
    'gallery.album.campus':     'Campus Life',
    'gallery.album.hightea2026': 'Blooming Minds High Tea 2026',
    'gallery.album.events':     'Events & Gatherings',
    'gallery.album.more':       'More Moments',
    'gallery.album.all':        'All Photos',
    /*, Videos, */
    'videos.badge':         'Watch & Relive',
    'videos.title':         'Videos & Live Stream',
    'videos.sub':           'Watch on demand and catch us LIVE on your favorite platform',
    /*, Newsletter, */
    'nl.badge':             'Stay Informed',
    'nl.title':             'e-Newsletter',
    'nl.sub':               'Alumni news, success stories, scholarship updates, and upcoming events delivered right to your inbox',
    'nl.signupTitle':       'Subscribe to Our Newsletter',
    'nl.issuesTitle':       'Past Issues',
    'nl.issuesSub':         'Download and read our recent newsletters:',
    /*, Membership, */
    'membership.badge':     'Join the Family',
    'membership.title':     'Membership',
    'membership.sub':       'Be part of a global community of UNAH graduates committed to excellence, faith, and service',
    /*, Membership extras, */
    'mb.network':           'Global Network',
    'mb.scholarships':      'Scholarship Opportunities',
    'mb.career':            'Career Resources',
    'mb.newsletter':        'Newsletter Access',
    'mb.events':            'Event Discounts',
    'mem.recurring.title':  'Become a Recurring Member',
    'mem.recurring.sub':    'Support CALUNAH automatically · Cancel anytime · 100% tax-deductible',
    'mem.monthly':          'Monthly',
    'mem.yearly':           'Yearly',
    'mem.save17':           'Save 17%',
    'mem.recurring.note':   'Secure payment · 501(c)(3) · Cancel anytime by emailing us',
    'mem.pay.card':         'Pay with Card',
    'mem.form.title':       'Membership Application',
    'mem.form.success':     "Application received! We'll be in touch soon.",
    /*, Donate extras, */
    'donate.sub':           'CALUNAH is a registered <strong>501(c)(3) nonprofit</strong>. Your donation is fully tax-deductible and directly funds scholarships, community programs, and campus development.',
    'donate.why.title':     'Why Give to CALUNAH?',
    'donate.why.sub':       "Your donation transforms lives at l'Université Adventiste d'Haïti and empowers communities across Haiti and the diaspora.",
    'donate.vision.title':  'Our Vision',
    'donate.vision.desc':   'To build strong communities in Haiti and the diaspora through education and community engagement.',
    'donate.mission.title': 'Our Mission',
    'donate.community.title':'Our Community',
    'donate.edu.title':     'Emphasizing Educational Advancement',
    'donate.edu.intro':     'Our main focus is education. Some of our goals are:',
    /*, Core values, */
    'val.integrity':        'Integrity',
    'val.integrity.desc':   'We keep our promises. Our reputation rests on honesty, fairness, and treating everyone with respect.',
    'val.service':          'Service',
    'val.service.desc':     'We go the extra mile. We provide the highest levels of service to our members, the university, and all alumni.',
    'val.quality':          'Quality',
    'val.quality.desc':     'We pursue excellence in both what we do and how we do it.',
    'val.innovation':       'Innovation',
    'val.innovation.desc':  'Our success depends on continuous improvement and openness to new ideas.',
    /*, Contact extras, */
    'contact.desc':         'Whether you are a UNAH graduate, a supporter, or simply curious about our mission, we would love to hear from you. Submit events, share photos, ask about membership, or learn about our programs.',
    'contact.success':      'Thank you! Your message has been sent.',
    /*, Footer extras, */
    'footer.nl.sub':        'Subscribe for news, events & alumni spotlights.',
    'footer.nl.success':    "You're subscribed!",
    /*, History extras, */
    'history.founders.caption': 'Co-Founders of CALUNAH',
    'history.founders.heading': 'The Birth of CALUNAH',
    'history.founders.p1':  'CALUNAH came into existence thanks to the visionary initiative of Pastor Roberne J. and Mrs. Lynouse Dubreuze Saint-Louis, both former students of the Adventist University of Haiti (UNAH). After returning from their home country and visiting the campus of Diquini, they launched a program to unite all UNAH alumni so they could support and give back to their beloved Alma Mater.',
    'history.founders.p2':  'It was with this idea in mind that on <strong>Saturday, December 13, 1993</strong>, an impressive group of more than <strong>150 former UNAH students, employees, and friends and supporters</strong> met at the renowned Haitian restaurant <em>La Détente</em>. With the cordial participation of Pastor Ezechias Jean, then president of UNAH, an administrative body was established under the leadership of co-founder Pastor Roberne J. Saint-Louis.',
    'history.founders.p3':  'CALUNAH did not experience a path free of turbulence, but thanks to the guidance of Almighty God and the support of many, it has grown tremendously and now comprises <strong>more than a thousand members and official correspondents</strong> across various regions of the United States, Canada, and beyond.',
    'history.founders.quote': 'We wish CALUNAH long life and continued success in the pursuit of its humanitarian mission.',
    /*, Our Work extras, */
    'work.impact.scholarships': 'Scholarships Awarded',
    'work.impact.mentored':     'Students Mentored',
    'work.impact.projects':     'Projects Completed',
    'work.impact.years':        'Years of Service',
    'work.scholarship.title': 'Scholarship Program',
    'work.scholarship.desc':  'We award annual scholarships to outstanding UNAH students demonstrating academic excellence and financial need. Our scholarships have helped hundreds of students achieve their educational dreams.',
    'work.scholarship.link':  'Support a Student',
    'work.mentorship.title':  'Mentorship Program',
    'work.mentorship.desc':   'Our alumni mentorship initiative connects experienced professionals with current UNAH students, providing career guidance, industry insights, and the support needed to thrive after graduation.',
    'work.mentorship.link':   'Become a Mentor',
    'work.campus.title':      'Campus Development',
    'work.campus.desc':       "We actively support the physical and academic development of UNAH's campus, from library resources and laboratory equipment to infrastructure projects that enhance the student experience.",
    'work.campus.link':       'Invest in UNAH',
    'work.community.title':   'Community Service',
    'work.community.desc':    'Rooted in Christian values of service, CALUNAH organizes annual community projects both in Haiti and within diaspora communities, from health fairs and food drives to disaster relief efforts.',
    'work.community.link':    'Volunteer',
    'work.network.title':     'Professional Network',
    'work.network.desc':      'Our global alumni network is an invaluable career resource. CALUNAH facilitates job connections, professional referrals, and networking events that open doors for UNAH graduates worldwide.',
    'work.network.link':      'Join the Network',
    'work.culture.title':     'Cultural Preservation',
    'work.culture.desc':      'We celebrate and preserve Haitian culture, history, and Adventist heritage through events, publications, and arts programs that connect our community to its roots while building pride for future generations.',
    'work.culture.link':      'See Our Events',
    'about.lead':           '<strong>CALUNAH</strong>, the <em>Club des Alumni de l\'Université Adventiste d\'Haïti</em>, is the official alumni association of <strong>UNAH</strong>, founded in 1993 to unite graduates across generations, professions, and continents.',
    'about.p2':              'We are devoted to fostering lifelong bonds among UNAH alumni, advancing the university\'s Christian mission, and contributing to Haiti\'s development through academic excellence, social responsibility, and spiritual growth.',
    'about.p3':              'From UNAH\'s lush campus in Carrefour to alumni chapters spanning multiple continents, CALUNAH bridges our shared past with a brighter future for Haiti, for UNAH, and for every graduate who carries the flame of excellence.',
    'donate.mission.desc':   'CALUNAH is dedicated to providing scholarships and financial assistance to support student learning and school infrastructure.',
    'donate.mission.desc2':  'Our humanitarian mission is <em>\'sans frontières\'</em> (without borders), which means that we endeavor to support students from all walks of life.',
    'donate.community.desc':  'CALUNAH remains a progressive network of strength, togetherness, and service to its large constituency of faithful alumni, students, friends, and supporters.',
    'donate.community.desc2': 'We deliver continuous support through scholarships, construction projects, and direct financial assistance to those who need it most.',
    'donate.tier1':          'Provides school supplies for one UNAH student for a semester',
    'donate.tier2':          'Covers one month of textbooks and academic materials for a student',
    'donate.tier3':          'Funds a full semester scholarship for one deserving UNAH student',
    'donate.tier4':          'Sponsors a full academic year and earns recognition in our annual report',
    'donate.501c3':          'CALUNAH is a 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent permitted by law. You will receive a donation receipt for your records.',
    'blog.sub':              'Articles, announcements, and alumni spotlights from the CALUNAH community',
    'social.sub':            'Stay up-to-date, share memories, and engage with fellow alumni everywhere',
    'qr.donate.title':      'Scan to Donate',
    'qr.donate.note':       'Point your phone camera here to give securely',
    'qr.tickets.title':     'Scan for Event Tickets',
    'qr.tickets.note':      'Buy tickets for the High Tea & upcoming events',
    'qr.download':          'Download',
    'donate.ways.title':    '4 Ways to Donate',
    /*, Donors extras, */
    'donors.become.desc':     'Your generosity directly funds scholarships, campus development, and community programs. As a 501(c)(3) nonprofit, all donations are <strong>tax-deductible</strong>.',
    /*, Timeline, */
    'tl.Foundation.h':   'Foundation, December 13, 1993',
    'tl.Foundation.p':   'More than 150 former UNAH students, employees, and friends gathered at <em>La Détente</em> restaurant to officially establish CALUNAH under the leadership of co-founders Pastor Roberne J. and Mrs. Lynouse Dubreuze Saint-Louis, with a vision to unite every UNAH graduate across Haiti and the diaspora.',
    'tl.Reunion.h':      'First Annual Reunion',
    'tl.Reunion.p':      'CALUNAH held its inaugural annual reunion event, bringing together dozens of UNAH graduates for a weekend of fellowship, celebration, and planning for the future of the association.',
    'tl.Florida.h':      'Florida Chapter Founded',
    'tl.Florida.p':      'As the Haitian diaspora grew in South Florida, CALUNAH established its first international chapter in Miami, FL, becoming a hub for alumni networking and community events in the United States.',
    'tl.Scholarship.h':  'Scholarship Program Launched',
    'tl.Scholarship.p':  'CALUNAH officially launched its scholarship program, awarding its first grants to deserving UNAH students. This program has since grown into one of our most impactful initiatives.',
    'tl.Expansion.h':    'National Expansion',
    'tl.Expansion.p':    'New chapters were established across the United States, including New York, New England, and the DMV region, reflecting the growing reach of the UNAH alumni community across the American diaspora.',
    'tl.501c3.h':        '501(c)(3) Status Obtained',
    'tl.501c3.p':        'CALUNAH was officially recognized as a 501(c)(3) nonprofit organization by the IRS, enabling tax-deductible donations and unlocking new funding opportunities to amplify our mission.',
    'tl.Earthquake.h':   'Haiti Earthquake Relief',
    'tl.Earthquake.p':   'Following the devastating January 2010 earthquake, CALUNAH mobilized alumni worldwide to raise emergency relief funds and coordinate support for UNAH and the broader Haitian community.',
    'tl.Digital.h':      'Digital Transformation',
    'tl.Digital.p':      'CALUNAH launched its official website and social media presence, dramatically expanding our reach and ability to connect with alumni around the world in real time.',
    'tl.Covid.h':        'Resilience Through COVID-19',
    'tl.Covid.p':        'When the pandemic forced the world online, CALUNAH pivoted swiftly to virtual events, webinars, and digital networking, keeping our alumni family connected across all borders.',
    'tl.Anniversary.h':  '30th Anniversary Celebration',
    'tl.Anniversary.p':  'CALUNAH celebrated three decades of excellence with a landmark anniversary gala, honoring the founders, celebrating achievements, and charting a bold vision for the next 30 years.',
    'tl.Today.h':        'Growing Stronger',
    'tl.Today.p':        'With over 5,000 alumni in 20+ countries, CALUNAH continues to expand its scholarship programs, community impact, and global network, standing stronger than ever as we look toward a future filled with promise for Haiti and UNAH.',

    /*, Donate, */
    'donate.badge':         'Make an Impact',
    'donate.title':         'Support Our Mission',
    /*, Contact, */
    'contact.badge':        'Reach Out',
    'contact.title':        'Contact Us',
    'contact.heading':      'Connect With CALUNAH',
    /*, Footer, */
    'footer.about':         'About CALUNAH',
    'footer.involved':      'Get Involved',
    'footer.updated':       'Stay Updated',
    'footer.explore': 'Explore',
    'footer.motto': 'Founded in 1993, Excellence · Unity · Legacy',
    'footer.nonprofit': '501(c)(3) Nonprofit Organization',
    'footer.exempt': 'IRS Tax-Exempt',
    'footer.deductible': 'Donations are tax-deductible',
    'footer.transparency.terms': 'Terms of Service',
    'footer.rights': 'All rights reserved.',
    'footer.made': 'Designed with <i class="fas fa-heart"></i> for our UNAH family',
    /*, Past Events, */
    'events.past.eyebrow':        'Past Events',
    'events.past.heading':        'Moments We Have Shared',
    'events.submit.cta':          'Submit Your Event',
    'events.category.upcoming':   'Upcoming Event',
    'events.category.past':       'Past Event',
    'events.tickets.heading':     'Get Your Tickets',
    'events.tickets.buy':         'Buy Tickets',
    'events.tickets.reserve':     'Prefer Zelle / PayPal? Reserve here',
    'events.tickets.secure':      'Secure checkout by Stripe · Card & Apple/Google Pay · Emailed receipt',
    'events.tickets.atvenue':     'Available at venue',
    'events.more':                'Learn More',
    'events.less':                'Show Less',
    'events.flyer':               'Event Flyer',
    /*, Blog, */
    'blog.badge':                 'From Our Community',
    'blog.title':                 'Latest News & Stories',
    /*, Social, */
    'social.badge':               'Be Part of the Community',
    'social.title':               'Follow & Connect',
    /*, Footer column links, */
    'footer.about.mission':       'Mission & Values',
    'footer.about.history':       'Our History',
    'footer.about.committee':     'Executive Committee',
    'footer.about.chapters':      'Chapter Presidents',
    'footer.about.donors':        'Donors & Partners',
    'footer.about.work':          'Our Work',
    'footer.involved.member':     'Become a Member',
    'footer.involved.donate':     'Donate',
    'footer.involved.scholarships':'Scholarships',
    'footer.involved.volunteer':  'Volunteer',
    'footer.involved.mentor':     'Mentor a Student',
    'footer.involved.chapter':    'Start a Chapter',
    'footer.involved.event':      'Submit an Event',
    'footer.transparency':        'Transparency',
    'footer.transparency.funders':'For Funders & Grantors',
    'footer.transparency.annual': 'Annual Report',
    'footer.transparency.privacy':'Privacy Policy',
    'footer.links.funders':       'For Funders',
    'footer.links.annual':        'Annual Report',
    'footer.links.privacy':       'Privacy Policy',
    'cookie.text':            'We use cookies to improve your experience on our site. By continuing to browse, you agree to our',
    'cookie.accept':          'Accept',
    'cookie.decline':         'Decline',
    /*, Educational goals, */
    'donate.edu.goal1':  'Intensify the recruitment process and keep a more up-to-date database.',
    'donate.edu.goal2':  'Restructure CALUNAH at the administrative level to better serve our entire constituency worldwide.',
    'donate.edu.goal3':  'Organize two major events each year, one strictly socio-cultural, the other humanitarian.',
    'donate.edu.goal4':  'Organize a CALUNAH mission trip to Haïti in the context of the great <em>\'corvée\'</em> to rebuild the country.',
    /*, Newsletter form, */
    'nl.join':           'Join thousands of CALUNAH alumni receiving our quarterly newsletter packed with community news, scholarship announcements, and inspiring alumni stories.',
    'nl.fn':             'First Name',
    'nl.ln':             'Last Name',
    'nl.email':          'Your email address',
    'nl.chapter':        'Select your chapter / location (optional)',
    'nl.subscribe':      'Subscribe Now, It\'s Free',
    'nl.signupSuccess':  'Welcome! You\'re now subscribed to the CALUNAH Newsletter.',
    'nl.privacy':        'We respect your privacy. Unsubscribe at any time.',
    /*, Campus Building Campaign, */
    'campus.badge':      'Campus Building Campaign',
    'campus.title':      'Help Us Complete UNAH\'s Future',
    'campus.quote':      'Please join us in supporting the Adventist University of Haiti.',
    'campus.p1':         'The photos you see tell a story of faith in progress. New buildings are rising across the UNAH campus: classrooms, dormitories, and facilities being built brick by brick to expand the university\'s capacity and serve a new generation of Haitian students.',
    'campus.p2':         'From the marble-finished interiors to the reinforced walls reaching toward the sky, every dollar you give becomes a part of something permanent. Your generosity today is the classroom of tomorrow.',
    'campus.stat1':      'Buildings Under Construction',
    'campus.stat2':      'Donations Go to UNAH',
    'campus.stat3':      'Fully Tax-Deductible',
    'campus.donate':     'Donate to the Building Fund',
    'campus.secure':     'Secure · One-time or Monthly · Card & Google Pay',
    /*, Fundraising Tracker, */
    'tracker.badge':     'Fundraising Tracker 2026',
    'tracker.title':     'Help Us Reach',
    'tracker.tagline':   '"Together for Education, Together for Change." Support us by December 31, 2026',
    'tracker.of':        'raised of',
    'tracker.goal':      'goal',
    'tracker.note':      'Every gift moves us forward. Goal: December 31, 2026.',
    'tracker.cta':       'Donate Now & Be Part of the Change',
    'tracker.q1':        'by March',
    'tracker.q2':        'by June',
    'tracker.q3':        'by September',
    'tracker.q4':        'by December',
    /*, Membership tiers, */
    'mem.popular':       'Most Popular',
    'mem.period':        'per year',
    'mem.tier.student':  'Student',
    'mem.tier.associate':'Associate',
    'mem.tier.fullmember':'Full Member',
    'mem.tier.sustaining':'Sustaining',
    'mem.cta.student':   'Join Free',
    'mem.cta.associate': 'Become a Member',
    'mem.cta.fullmember':'Join Now',
    'mem.cta.sustaining':'Sustain Our Mission',
    'mem.feat.student.0':  'CALUNAH digital newsletter',
    'mem.feat.student.1':  'Access to alumni network',
    'mem.feat.student.2':  'Invitation to virtual events',
    'mem.feat.student.3':  'UNAH alumni email directory',
    'mem.feat.associate.0':'Everything in Student',
    'mem.feat.associate.1':'Membership certificate',
    'mem.feat.associate.2':'Chapter meeting access',
    'mem.feat.associate.3':'Mentorship opportunities',
    'mem.feat.fullmember.0':'Everything in Associate',
    'mem.feat.fullmember.1':'Official CALUNAH ID card',
    'mem.feat.fullmember.2':'Eligibility for leadership roles',
    'mem.feat.fullmember.3':'Scholarship nomination rights',
    'mem.feat.fullmember.4':'Priority event registration',
    'mem.feat.fullmember.5':'Annual gala invitation',
    'mem.feat.sustaining.0':'Everything in Full Member',
    'mem.feat.sustaining.1':'Recognition in annual report',
    'mem.feat.sustaining.2':'Donor wall listing',
    'mem.feat.sustaining.3':'Private leadership briefings',
    'mem.feat.sustaining.4':'Dedicated liaison contact',
    'mem.feat.sustaining.5':'Legacy plaque eligibility',
  },

  fr: {
    /*, Navigation, */
    'nav.home':             'Accueil',
    'nav.about':            'À propos',
    'nav.work':             'Notre action',
    'nav.events':           'Événements',
    'nav.gallery':          'Galerie',
    'nav.videos':           'Vidéos',
    'nav.newsletter':       'Bulletin',
    'nav.membership':       'Adhésion',
    'nav.contact':          'Contact',
    'nav.donate':           'Faire un don',
    'nav.dd.mission':       'Mission et Valeurs',
    'nav.dd.history':       'Notre Histoire',
    'nav.dd.committee':     'Comité Exécutif',
    'nav.dd.chapters':      'Présidents de Chapitre',
    'nav.dd.donors':        'Donateurs et Partenaires',
    /*, Hero, */
    'hero.desc':            'Unissant les diplômés de l\'UNAH à travers le monde par la foi partagée, la fraternité et un engagement indéfectible envers l\'excellence.',
    'hero.btn1':            'Notre histoire',
    'hero.btn2':            'Rejoindre CALUNAH',
    'hero.btn3':            ' Faire un don',
    /*, Stats, */
    'stats.years':          'Années de service',
    'stats.alumni':         'Diplômés mondiaux',
    'stats.countries':      'Pays',
    'stats.scholarships':   'Bourses attribuées',
    'stats.events':         'Événements annuels',
    /*, About, */
    'about.badge':          'Qui nous sommes',
    'about.title':          'À Propos de CALUNAH',
    'about.missionHead':    'Notre Mission',
    'about.val.faith':      'Foi',
    'about.val.faith.desc': 'Fondés sur les valeurs chrétiennes adventistes du septième jour',
    'about.val.unity':      'Unité',
    'about.val.unity.desc': 'Rassembler les alumni de tous les horizons, pays et parcours professionnels',
    'about.val.excellence': 'Excellence',
    'about.val.excellence.desc': 'Perpétuer l\'héritage académique et professionnel de l\'UNAH',
    'about.val.service':    'Service',
    'about.val.service.desc':'Redonner à Haïti et autonomiser la prochaine génération d\'étudiants',
    'about.btn1':           'Devenir membre',
    'about.btn2':           'Notre histoire',
    /*, History, */
    'history.badge':        'Notre histoire',
    'history.title':        'Notre Histoire',
    'history.sub':          'Trois décennies d\'excellence, d\'unité et de service à Haïti et au monde',
    /*, Work, */
    'work.badge':           'Faire la différence',
    'work.title':           'Notre Action',
    'work.sub':             'Six piliers d\'impact, transformant des vies en Haïti et dans la diaspora',
    /*, Committee, */
    'committee.badge':      'Direction',
    'committee.title':      'Comité Exécutif',
    'committee.sub':        'Des leaders dévoués servant notre communauté d\'anciens élèves avec intégrité et vision',
    'committee.note':       'Les membres du comité sont élus par les membres de CALUNAH pour des mandats de 2 ans.',
    'committee.contact':    'Contacter',
    'committee.motto': 'La mission se poursuit, avec foi, courage et espérance.',
    'committee.tier.officers': 'Bureau Exécutif',
    'committee.tier.directors': 'Directeurs et Membres du Comité',
    'committee.tier.advisors': 'Conseillers et Consultants',
    'newyear.badge':          'Nouvel An 2027',
    'newyear.title':          'Bonne Année 2027',
    'newyear.sub':            'Notre livre des souvenirs 2026 : une année de service, de mémoire et d’espérance, avec nos vœux pour 2027.',
    'newyear.watch':          'Regarder avec le Son',
    'newyear.continue':       'Continuer vers le Site',
    'newyear.read':           'Lire les Messages du Nouvel An',
    'newyear.msg.note':       'Traduction du message original, écrit en anglais.',
    'newyear.chair.title':    'Message du Nouvel An 2027',
    'newyear.chair.from':     'de la Présidente du Conseil',
    'newyear.chair.role':     'Présidente du Conseil d’administration',
    'newyear.chair.p1':       'Alors que 2027 arrive d’un fuseau horaire à l’autre, tout autour du globe, l’année qui s’achève glisse doucement dans l’histoire… Avec le recul, 2026 aura été une année de réussites et de déceptions, de sérieux défis relevés avec une ferme détermination à surmonter l’adversité et à bâtir de plus grandes choses. Je marque un temps d’arrêt, avec gratitude, pour le chemin que nous avons parcouru ensemble et pour les nombreuses personnes dont le dévouement et la bonté ont enrichi la famille CALUNAH.',
    'newyear.chair.p2':       'Sur le plan personnel, 2026 restera une année de profond chagrin, marquée par la disparition de mon époux, un visionnaire qui, à mes côtés, a donné vie à CALUNAH. Son absence a laissé un vide que les mots ne peuvent décrire. Pourtant, je trouve du réconfort à savoir que les idéaux qui nous étaient chers continuent de vivre grâce au dévouement de ceux qui font avancer cette cause.',
    'newyear.chair.p3':       'Depuis 33 ans, et tout au long de cette année qui s’achève, nous avons, à CALUNAH, porté notre mission d’éducation et de service grâce à l’engagement de nos dirigeants et à la générosité de nos membres, de nos anciens étudiants et de nos sympathisants. Ce soutien a permis d’offrir des bourses et d’autres formes d’aide financière pour aider des étudiants à réaliser leurs aspirations. Ces réalisations témoignent d’un front uni dans l’action.',
    'newyear.chair.p4':       'Mes sincères remerciements vont au Comité Exécutif, à nos directeurs de chapitre et à toutes les personnes dont l’engagement fait vivre notre mission. Chaque effort, visible ou accompli en coulisses, contribue à nos réussites collectives.',
    'newyear.chair.p5':       'En entrant dans 2027, puissions-nous approfondir nos liens de fraternité et le sens d’un objectif commun, tout en continuant à cultiver un esprit de respect mutuel et de générosité. Que notre attachement indéfectible à notre alma mater nous pousse à servir au-delà de ses murs, <em>sans frontières</em>.',
    'newyear.chair.p6':       'Par-dessus tout, que Dieu nous accorde le discernement nécessaire pour continuer à accomplir une œuvre qui compte. Ensemble.',
    'newyear.chair.p7':       'Avec mes vœux les plus chaleureux pour une nouvelle année bénie et épanouissante\u202f! <em>Bonne année\u202f!</em>',
    'newyear.pres.title':     'Message du Nouvel An',
    'newyear.pres.from':      'de la Présidence Exécutive',
    'newyear.pres.role':      'Présidence Exécutive, CALUNAH',
    'newyear.pres.p1':        'À l’occasion de la nouvelle année, j’adresse à chaque membre, ami et sympathisant de CALUNAH mes vœux les plus chaleureux d’une année heureuse, pleine de santé et de bénédictions\u202f!',
    'newyear.pres.p2':        'Le cœur reconnaissant, je remercie sincèrement toutes les personnes qui ont donné de leur temps, de leurs talents, de leurs prières et de leur soutien financier pour faire avancer nos projets et renforcer notre engagement en faveur de l’éducation. Chaque contribution, petite ou grande, a fait une différence et nous a aidés à faire progresser notre mission. Votre dévouement et votre générosité sont profondément appréciés.',
    'newyear.pres.p3':        'Alors que s’ouvre la nouvelle année, renouvelons notre engagement envers l’éducation, qui demeure au cœur de la mission de CALUNAH. Grâce à notre fonds de bourses d’études, nous pouvons investir dans les rêves des jeunes, ouvrir les portes de la réussite scolaire et changer durablement la vie des étudiants et de leurs familles. Continuons à donner généreusement et à travailler ensemble pour que le manque de moyens ne devienne jamais un obstacle à l’avenir scolaire d’un étudiant.',
    'newyear.pres.p4':        'Tandis que nous poursuivons nos objectifs au cours de l’année, je prie que Dieu guide nos projets, renforce notre unité, ouvre de nouvelles portes et nous accorde le succès dans tout ce que nous entreprenons.',
    'newyear.pres.verse':     '«\u00a0Ne nous lassons pas de faire le bien\u202f; car nous moissonnerons au temps convenable, si nous ne nous relâchons pas.\u00a0»',
    'newyear.pres.ref':       'Galates 6:9 (Louis Segond)',
    'newyear.pres.p6':        'Ensemble, sous la conduite de Dieu, continuons à bâtir, à élever et à investir dans l’éducation pour un avenir meilleur.',
    'newyear.pres.p7':        'Bonne année à toute la famille CALUNAH\u202f!',
    'newyear.pres.close':     'Avec toute ma gratitude et mes meilleurs vœux,',
    'role.chair':             'Présidente et Cofondatrice',
    'role.president':         'Présidence Exécutive',
    'role.vicePresident':     'Vice-Présidence Exécutive',
    'role.secretary':         'Secrétariat Exécutif',
    'role.asstSecretary':     'Secrétariat Adjoint',
    'role.treasurer':         'Trésorerie Exécutive',
    'role.financeController': 'Contrôle Financier',
    'role.communications':    'Direction de la Communication',
    'role.membership':        'Direction des Adhésions',
    'role.fundraising':       'Direction de la Collecte de Fonds',
    'role.it':                'Direction Informatique',
    'role.chaplain':          'Aumônerie',
    'role.boardMember':       'Membre du Comité Exécutif',
    'role.advisor':           'Membre Consultatif',
    'role.itMedia':           'Conseil Médias et Informatique',
    'role.newsletter':        'Conseil pour le Bulletin Électronique',
    /*, Chapters, */
    'chapters.badge':       'À travers le monde',
    'chapters.title':       'Présidents de Chapitre',
    'chapters.sub':         'Les chapitres CALUNAH unissent notre famille d\'anciens élèves dans les villes, pays et continents',
    'chapters.president':   'Président de Chapitre',
    'chapters.contact':     'Contacter le Chapitre',
    'chapters.cta':         'Démarrer un chapitre dans votre ville',
    /*, Donors, */
    'donors.badge':         'Avec gratitude',
    'donors.title':         'Donateurs et Partenaires',
    'donors.sub':           'Nous sommes profondément reconnaissants envers les généreux individus et organisations qui rendent notre mission possible',
    'donors.platinum':      'Partenaires Platine',
    'donors.gold':          'Partenaires Or',
    'donors.silver':        'Partenaires Argent',
    'donors.become':        'Devenir Partenaire',
    'donors.cta.btn':       'Nous rejoindre',
    /*, Scholar Stories, */
    'scholars.badge':       'Des vies transformées',
    'scholars.title':       'Histoires de Boursiers',
    'scholars.sub':         'Rencontrez les étudiants dont le parcours est rendu possible par votre générosité',
    'scholars.cta':         'Parrainer un boursier',
    /*, Testimonials, */
    'testimonials.badge':   'En leurs mots',
    'testimonials.title':   'Les Voix de Notre Communauté',
    'testimonials.sub':     'Anciens élèves, étudiants et soutiens partagent ce que CALUNAH représente pour eux',
    /*, Partners, */
    'partners.badge':       'Plus forts ensemble',
    'partners.title':       'Nos Partenaires',
    'partners.sub':         'Les organisations et institutions qui nous accompagnent dans notre mission',
    /*, Events, */
    'events.badge':         'Restez connecté',
    'events.title':         'Événements à Venir',
    'events.sub':           'Des expériences enrichissantes qui renforcent notre famille d\'anciens élèves. Soumettez votre propre événement ci-dessous.',
    /*, Gallery, */
    'gallery.badge':        'Moments précieux',
    'gallery.title':        'Galerie Photos',
    'gallery.sub':          'Célébrant la fraternité, les réalisations et notre belle communauté',
    'gallery.viewalbum':    'Voir l\'album',
    'gallery.album.gala2024':   'Gala annuel 2024',
    'gallery.album.gala2023':   'Gala de printemps 2023',
    'gallery.album.build':      'Construction du Dortoir',
    'gallery.album.auditorium': 'Nouveaux sièges Auditorium',
    'gallery.album.water':      'Projet Dlo UNAH',
    'gallery.album.community':  'Communauté et Service',
    'gallery.album.campus':     'Vie sur le Campus',
    'gallery.album.hightea2026': 'High Tea Floraison 2026',
    'gallery.album.events':     'Événements et Rassemblements',
    'gallery.album.more':       'Plus de moments',
    'gallery.album.all':        'Toutes les photos',
    /*, Videos, */
    'videos.badge':         'Regardez et revivez',
    'videos.title':         'Vidéos et Direct',
    'videos.sub':           'Regardez à la demande et suivez-nous EN DIRECT sur votre plateforme préférée',
    /*, Newsletter, */
    'nl.badge':             'Restez informé',
    'nl.title':             'Bulletin d\'Information',
    'nl.sub':               'Actualités des anciens, histoires de réussite, mises à jour des bourses et événements à venir directement dans votre boîte de réception',
    'nl.signupTitle':       'Abonnez-vous à Notre Bulletin',
    'nl.issuesTitle':       'Numéros Précédents',
    'nl.issuesSub':         'Téléchargez et lisez nos bulletins récents :',
    /*, Membership, */
    'membership.badge':     'Rejoignez la famille',
    'membership.title':     'Adhésion',
    'membership.sub':       'Faites partie d\'une communauté mondiale de diplômés de l\'UNAH engagés dans l\'excellence, la foi et le service',

    /*, Membership extras FR, */
    'mb.network':           'Réseau mondial',
    'mb.scholarships':      'Bourses d\'études',
    'mb.career':            'Ressources professionnelles',
    'mb.newsletter':        'Accès au bulletin',
    'mb.events':            'Réductions sur les événements',
    'mem.recurring.title':  'Devenir Membre Récurrent',
    'mem.recurring.sub':    'Soutenez CALUNAH automatiquement · Annulez à tout moment · 100% déductible',
    'mem.monthly':          'Mensuel',
    'mem.yearly':           'Annuel',
    'mem.save17':           'Économisez 17%',
    'mem.recurring.note':   'Paiement sécurisé · 501(c)(3) · Annulez à tout moment par e-mail',
    'mem.pay.card':         'Payer par carte',
    'mem.form.title':       'Formulaire d\'Adhésion',
    'mem.form.success':     'Candidature reçue ! Nous vous contacterons bientôt.',
    /*, Donate extras FR, */
    'donate.sub':           'CALUNAH est une organisation <strong>501(c)(3)</strong> à but non lucratif. Votre don est entièrement déductible des impôts et finance directement les bourses, les programmes communautaires et le développement du campus.',
    'donate.why.title':     'Pourquoi Donner à CALUNAH ?',
    'donate.why.sub':       "Votre don transforme des vies à l'Université Adventiste d'Haïti et soutient les communautés à travers Haïti et la diaspora.",
    'donate.vision.title':  'Notre Vision',
    'donate.vision.desc':   'Construire des communautés fortes en Haïti et à l\'étranger grâce à l\'éducation et l\'engagement communautaire.',
    'donate.mission.title': 'Notre Mission',
    'donate.community.title':'Notre Communauté',
    'donate.edu.title':     'Mettre l\'Accent sur l\'Avancement Éducatif',
    'donate.edu.intro':     'Notre priorité est l\'éducation. Quelques-uns de nos objectifs :',
    /*, Core values FR, */
    'val.integrity':        'Intégrité',
    'val.integrity.desc':   'Nous tenons nos promesses. Notre réputation repose sur l\'honnêteté, l\'équité et le respect de chacun.',
    'val.service':          'Service',
    'val.service.desc':     'Nous allons au-delà. Nous offrons le meilleur service à nos membres, à l\'université et à tous les alumni.',
    'val.quality':          'Qualité',
    'val.quality.desc':     'Nous poursuivons l\'excellence dans tout ce que nous faisons et la façon dont nous le faisons.',
    'val.innovation':       'Innovation',
    'val.innovation.desc':  'Notre succès dépend d\'une amélioration continue et d\'une ouverture aux nouvelles idées.',
    /*, Contact extras FR, */
    'contact.desc':         'Que vous soyez diplômé de l\'UNAH, un soutien ou simplement curieux de notre mission, nous serions ravis de vous entendre. Soumettez des événements, partagez des photos ou renseignez-vous sur nos programmes.',
    'contact.success':      'Merci ! Votre message a bien été envoyé.',
    /*, Footer extras FR, */
    'footer.nl.sub':        'Abonnez-vous pour recevoir les actualités, événements et reportages sur les alumni.',
    'footer.nl.success':    'Vous êtes abonné !',
    /*, History extras FR, */
    'history.founders.caption': 'Co-Fondateurs de CALUNAH',
    'history.founders.heading': 'La Naissance de CALUNAH',
    'history.founders.p1':  'CALUNAH a vu le jour grâce à la grande initiative du Pasteur Roberne J. et de Mme Lynouse Dubreuze Saint-Louis, tous deux anciens étudiants de l\'Université Adventiste d\'Haïti (UNAH). De retour dans leur pays natal où ils ont eu l\'occasion de visiter le campus de Diquini, ils ont mis en place un programme pour rassembler tous les anciens de l\'UNAH.',
    'history.founders.p2':  'C\'est dans cet esprit que le <strong>samedi 13 décembre 1993</strong>, un groupe impressionnant de plus de <strong>150 anciens étudiants, employés et amis</strong> se sont réunis au restaurant haïtien <em>La Détente</em>. Avec la participation cordiale du Pasteur Ezéchias Jean, alors président de l\'UNAH, un noyau administratif a été nommé.',
    'history.founders.p3':  'CALUNAH n\'a pas connu un chemin sans turbulences. Cependant, grâce à la guidance du Tout-Puissant et au soutien de nombreux membres, elle s\'est développée considérablement et compte désormais <strong>plus de mille membres et correspondants officiels</strong> dans diverses régions des États-Unis, du Canada et à l\'étranger.',
    'history.founders.quote': 'Nous souhaitons à CALUNAH une longue vie et un succès continu dans la poursuite de sa mission humanitaire.',
    /*, Our Work extras FR, */
    'work.impact.scholarships': 'Bourses accordées',
    'work.impact.mentored':     'Étudiants encadrés',
    'work.impact.projects':     'Projets réalisés',
    'work.impact.years':        'Années de service',
    'work.scholarship.title': 'Programme de Bourses',
    'work.scholarship.desc':  'Nous attribuons chaque année des bourses aux meilleurs étudiants de l\'UNAH faisant preuve d\'excellence académique et de besoins financiers. Nos bourses ont aidé des centaines d\'étudiants à réaliser leurs rêves éducatifs.',
    'work.scholarship.link':  'Soutenir un étudiant',
    'work.mentorship.title':  'Programme de Mentorat',
    'work.mentorship.desc':   'Notre programme de mentorat alumni connecte des professionnels expérimentés avec les étudiants actuels de l\'UNAH, en leur fournissant des conseils de carrière et les ressources nécessaires pour réussir après l\'obtention de leur diplôme.',
    'work.mentorship.link':   'Devenir mentor',
    'work.campus.title':      'Développement du Campus',
    'work.campus.desc':       'Nous soutenons activement le développement physique et académique du campus de l\'UNAH, des ressources de bibliothèque aux équipements de laboratoire en passant par les projets d\'infrastructure.',
    'work.campus.link':       'Investir dans l\'UNAH',
    'work.community.title':   'Service Communautaire',
    'work.community.desc':    'Enraciné dans les valeurs chrétiennes de service, CALUNAH organise des projets communautaires annuels en Haïti et dans les communautés de la diaspora, des foires de santé aux collectes de nourriture.',
    'work.community.link':    'Devenir bénévole',
    'work.network.title':     'Réseau Professionnel',
    'work.network.desc':      'Notre réseau mondial d\'alumni est une ressource professionnelle inestimable. CALUNAH facilite les connexions d\'emploi, les recommandations professionnelles et les événements de réseautage.',
    'work.network.link':      'Rejoindre le réseau',
    'work.culture.title':     'Préservation Culturelle',
    'work.culture.desc':      'Nous célébrons et préservons la culture haïtienne, l\'histoire et le patrimoine adventiste à travers des événements, des publications et des programmes artistiques.',
    'work.culture.link':      'Voir nos événements',
    'about.lead':           '<strong>CALUNAH</strong>, le <em>Club des Alumni de l\'Université Adventiste d\'Haïti</em>, est l\'association officielle des anciens de l\'<strong>UNAH</strong>, fondée en 1993 pour unir les diplômés à travers les générations, les professions et les continents.',
    'about.p2':              'Nous nous consacrons à entretenir des liens durables entre les anciens de l\'UNAH, à faire progresser la mission chrétienne de l\'université et à contribuer au développement d\'Haïti par l\'excellence académique, la responsabilité sociale et la croissance spirituelle.',
    'about.p3':              'Du campus verdoyant de l\'UNAH à Carrefour aux chapitres d\'anciens répartis sur plusieurs continents, CALUNAH relie notre passé commun à un avenir meilleur pour Haïti, pour l\'UNAH et pour chaque diplômé qui porte la flamme de l\'excellence.',
    'donate.mission.desc':   'CALUNAH se consacre à fournir des bourses et une aide financière pour soutenir l\'apprentissage des étudiants et les infrastructures scolaires.',
    'donate.mission.desc2':  'Notre mission humanitaire est <em>\'sans frontières\'</em>, ce qui signifie que nous nous efforçons de soutenir les étudiants de tous horizons.',
    'donate.community.desc':  'CALUNAH demeure un réseau progressiste de force, de solidarité et de service envers sa large communauté d\'anciens, d\'étudiants, d\'amis et de soutiens fidèles.',
    'donate.community.desc2': 'Nous apportons un soutien continu par des bourses, des projets de construction et une aide financière directe à ceux qui en ont besoin.',
    'donate.tier1':          'Fournit des fournitures scolaires à un étudiant de l\'UNAH pour un semestre',
    'donate.tier2':          'Couvre un mois de manuels et de matériel pédagogique pour un étudiant',
    'donate.tier3':          'Finance une bourse d\'un semestre complet pour un étudiant méritant de l\'UNAH',
    'donate.tier4':          'Parraine une année académique complète et donne droit à une reconnaissance dans notre rapport annuel',
    'donate.501c3':          'CALUNAH est une organisation à but non lucratif 501(c)(3). Tous les dons sont déductibles des impôts dans les limites permises par la loi. Vous recevrez un reçu de don pour vos dossiers.',
    'blog.sub':              'Articles, annonces et portraits d\'anciens de la communauté CALUNAH',
    'social.sub':            'Restez informé, partagez des souvenirs et échangez avec les anciens partout',
    'qr.donate.title':      'Scannez pour Faire un Don',
    'qr.donate.note':       'Pointez l\'appareil photo de votre téléphone ici pour donner en toute sécurité',
    'qr.tickets.title':     'Scannez pour les Billets',
    'qr.tickets.note':      'Achetez des billets pour le High Tea et les événements à venir',
    'qr.download':          'Télécharger',
    'donate.ways.title':    '4 Façons de Faire un Don',
    /*, Donors extras FR, */
    'donors.become.desc':     'Votre générosité finance directement les bourses, le développement du campus et les programmes communautaires. En tant qu\'organisation 501(c)(3), tous les dons sont <strong>déductibles des impôts</strong>.',
    /*, Timeline FR, */
    'tl.Foundation.h':   'Fondation, 13 Décembre 1993',
    'tl.Foundation.p':   'Plus de 150 anciens étudiants, employés et amis de l\'UNAH se sont réunis au restaurant <em>La Détente</em> pour établir officiellement CALUNAH sous la direction des co-fondateurs Pasteur Roberne J. et Mme Lynouse Dubreuze Saint-Louis.',
    'tl.Reunion.h':      'Première Réunion Annuelle',
    'tl.Reunion.p':      'CALUNAH a tenu sa première réunion annuelle, rassemblant des dizaines de diplômés de l\'UNAH pour un week-end de fraternité, de célébration et de planification.',
    'tl.Florida.h':      'Fondation du Chapitre de Floride',
    'tl.Florida.p':      'Alors que la diaspora haïtienne grandissait en Floride du Sud, CALUNAH a établi son premier chapitre international à Miami, FL, devenant un pôle de réseautage pour les alumni.',
    'tl.Scholarship.h':  'Lancement du Programme de Bourses',
    'tl.Scholarship.p':  'CALUNAH a officiellement lancé son programme de bourses, attribuant ses premières subventions à des étudiants méritants de l\'UNAH.',
    'tl.Expansion.h':    'Expansion Nationale',
    'tl.Expansion.p':    'De nouveaux chapitres ont été établis à travers les États-Unis, notamment à New York, en Nouvelle-Angleterre et dans la région DMV.',
    'tl.501c3.h':        'Obtention du Statut 501(c)(3)',
    'tl.501c3.p':        'CALUNAH a été officiellement reconnue comme organisation à but non lucratif 501(c)(3) par l\'IRS, permettant des dons déductibles des impôts.',
    'tl.Earthquake.h':   'Aide après le Séisme en Haïti',
    'tl.Earthquake.p':   'Suite au dévastateur séisme de janvier 2010, CALUNAH a mobilisé ses alumni dans le monde entier pour collecter des fonds d\'urgence et coordonner le soutien à l\'UNAH.',
    'tl.Digital.h':      'Transformation Numérique',
    'tl.Digital.p':      'CALUNAH a lancé son site officiel et sa présence sur les réseaux sociaux, élargissant considérablement sa portée et sa capacité à connecter les alumni du monde entier.',
    'tl.Covid.h':        'Résilience Face au COVID-19',
    'tl.Covid.p':        'Lorsque la pandémie a contraint le monde à se connecter en ligne, CALUNAH s\'est rapidement adapté aux événements virtuels, webinaires et réseautage numérique.',
    'tl.Anniversary.h':  'Célébration du 30e Anniversaire',
    'tl.Anniversary.p':  'CALUNAH a célébré trois décennies d\'excellence avec un grand gala anniversaire, honorant les fondateurs et traçant une vision audacieuse pour les 30 prochaines années.',
    'tl.Today.h':        'Plus Forts que Jamais',
    'tl.Today.p':        'Avec plus de 5 000 alumni dans plus de 20 pays, CALUNAH continue d\'élargir ses programmes de bourses, son impact communautaire et son réseau mondial.',
    /*, Donate, */
    'donate.badge':         'Faites un impact',
    'donate.title':         'Soutenez Notre Mission',
    /*, Contact, */
    'contact.badge':        'Contactez-nous',
    'contact.title':        'Nous Contacter',
    'contact.heading':      'Contactez CALUNAH',
    /*, Footer, */
    'footer.about':         'À Propos de CALUNAH',
    'footer.involved':      'S\'Impliquer',
    'footer.updated':       'Restez à Jour',
    'footer.explore': 'Explorer',
    'footer.motto': 'Fondé en 1993, Excellence · Unité · Héritage',
    'footer.nonprofit': 'Organisation à But Non Lucratif 501(c)(3)',
    'footer.exempt': 'Exonérée d’impôt par l’IRS',
    'footer.deductible': 'Les dons sont déductibles des impôts',
    'footer.transparency.terms': 'Conditions d’Utilisation',
    'footer.rights': 'Tous droits réservés.',
    'footer.made': 'Conçu avec <i class="fas fa-heart"></i> pour notre famille UNAH',
    /*, Past Events FR, */
    'events.past.eyebrow':        'Événements Passés',
    'events.past.heading':        'Moments que Nous Avons Partagés',
    'events.submit.cta':          'Soumettre votre événement',
    'events.category.upcoming':   'Événement à venir',
    'events.category.past':       'Événement passé',
    'events.tickets.heading':     'Achetez Vos Billets',
    'events.tickets.buy':         'Acheter des billets',
    'events.tickets.reserve':     'Préférez Zelle / PayPal ? Réservez ici',
    'events.tickets.secure':      'Paiement sécurisé par Stripe · Carte & Apple/Google Pay · Reçu par e-mail',
    'events.tickets.atvenue':     'Disponible sur place',
    'events.more':                'En savoir plus',
    'events.less':                'Réduire',
    'events.flyer':               'Affiche de l\'événement',
    /*, Blog FR, */
    'blog.badge':                 'De notre communauté',
    'blog.title':                 'Dernières Nouvelles et Histoires',
    /*, Social FR, */
    'social.badge':               'Faites partie de la communauté',
    'social.title':               'Suivez-nous et Connectez-vous',
    /*, Footer column links FR, */
    'footer.about.mission':       'Mission et Valeurs',
    'footer.about.history':       'Notre Histoire',
    'footer.about.committee':     'Comité Exécutif',
    'footer.about.chapters':      'Présidents de Chapitre',
    'footer.about.donors':        'Donateurs et Partenaires',
    'footer.about.work':          'Notre Action',
    'footer.involved.member':     'Devenir Membre',
    'footer.involved.donate':     'Faire un Don',
    'footer.involved.scholarships':'Bourses d\'Études',
    'footer.involved.volunteer':  'Bénévolat',
    'footer.involved.mentor':     'Mentorer un Étudiant',
    'footer.involved.chapter':    'Démarrer un Chapitre',
    'footer.involved.event':      'Soumettre un Événement',
    'footer.transparency':        'Transparence',
    'footer.transparency.funders':'Pour les Bailleurs et Donateurs',
    'footer.transparency.annual': 'Rapport Annuel',
    'footer.transparency.privacy':'Politique de Confidentialité',
    'footer.links.funders':       'Pour les Bailleurs',
    'footer.links.annual':        'Rapport Annuel',
    'footer.links.privacy':       'Politique de Confidentialité',
    'cookie.text':            'Nous utilisons des cookies pour améliorer votre expérience sur notre site. En poursuivant votre navigation, vous acceptez notre',
    'cookie.accept':          'Accepter',
    'cookie.decline':         'Refuser',
    /*, Educational goals, */
    'donate.edu.goal1':  'Intensifier le processus de recrutement et maintenir une base de données plus à jour.',
    'donate.edu.goal2':  'Restructurer CALUNAH au niveau administratif pour un meilleur service à tous nos membres dans le monde.',
    'donate.edu.goal3':  'Organiser deux événements majeurs chaque année, l\'un strictement socio-culturel, l\'autre humanitaire.',
    'donate.edu.goal4':  'Organiser un voyage de mission CALUNAH en Haïti dans le contexte de la grande <em>\'corvée\'</em> pour reconstruire le pays.',
    /*, Newsletter form, */
    'nl.join':           'Rejoignez des milliers d\'anciens de CALUNAH qui reçoivent notre bulletin trimestriel avec des nouvelles de la communauté, des annonces de bourses et des histoires inspirantes d\'anciens élèves.',
    'nl.fn':             'Prénom',
    'nl.ln':             'Nom',
    'nl.email':          'Votre adresse e-mail',
    'nl.chapter':        'Sélectionnez votre chapitre / emplacement (facultatif)',
    'nl.subscribe':      'S\'abonner. C\'est gratuit !',
    'nl.signupSuccess':  'Bienvenue ! Vous êtes maintenant abonné au bulletin CALUNAH.',
    'nl.privacy':        'Nous respectons votre vie privée. Désabonnez-vous à tout moment.',
    /*, Campus Building Campaign, */
    'campus.badge':      'Campagne de construction du campus',
    'campus.title':      'Aidez-nous à Compléter l\'Avenir de l\'UNAH',
    'campus.quote':      'Rejoignez-nous pour soutenir l\'Université Adventiste d\'Haïti.',
    'campus.p1':         'Les photos que vous voyez racontent une histoire de foi en marche. De nouveaux bâtiments s\'élèvent sur le campus de l\'UNAH : des salles de classe, des dortoirs et des installations construits brique par brique pour agrandir la capacité de l\'université et servir une nouvelle génération d\'étudiants haïtiens.',
    'campus.p2':         'Des intérieurs en marbre aux murs renforcés s\'élevant vers le ciel, chaque dollar que vous donnez fait partie de quelque chose de permanent. Votre générosité aujourd\'hui est la salle de classe de demain.',
    'campus.stat1':      'Bâtiments en construction',
    'campus.stat2':      'Dons vont à l\'UNAH',
    'campus.stat3':      'Entièrement déductible d\'impôts',
    'campus.donate':     'Faire un Don au Fonds de Construction',
    'campus.secure':     'Sécurisé · Ponctuel ou mensuel · Carte et Google Pay',
    /*, Fundraising Tracker, */
    'tracker.badge':     'Suivi des collectes 2026',
    'tracker.title':     'Aidez-nous à Atteindre',
    'tracker.tagline':   '"Ensemble pour l\'éducation, ensemble pour le changement." Soutenez-nous d\'ici au 31 décembre 2026',
    'tracker.of':        'collectés sur',
    'tracker.goal':      'objectif',
    'tracker.note':      'Chaque don nous fait avancer. Objectif : 31 décembre 2026.',
    'tracker.cta':       'Faites un Don et Faites Partie du Changement',
    'tracker.q1':        'd\'ici mars',
    'tracker.q2':        'd\'ici juin',
    'tracker.q3':        'd\'ici septembre',
    'tracker.q4':        'd\'ici décembre',
    /*, Membership tiers, */
    'mem.popular':       'Le plus populaire',
    'mem.period':        'par an',
    'mem.tier.student':  'Étudiant',
    'mem.tier.associate':'Associé',
    'mem.tier.fullmember':'Membre Complet',
    'mem.tier.sustaining':'Soutien',
    'mem.cta.student':   'Rejoindre gratuitement',
    'mem.cta.associate': 'Devenir membre',
    'mem.cta.fullmember':'Rejoindre maintenant',
    'mem.cta.sustaining':'Soutenir notre mission',
    'mem.feat.student.0':  'Bulletin numérique CALUNAH',
    'mem.feat.student.1':  'Accès au réseau alumni',
    'mem.feat.student.2':  'Invitation aux événements virtuels',
    'mem.feat.student.3':  'Annuaire e-mail alumni UNAH',
    'mem.feat.associate.0':'Tout dans Étudiant',
    'mem.feat.associate.1':'Certificat d\'adhésion',
    'mem.feat.associate.2':'Accès aux réunions de chapitre',
    'mem.feat.associate.3':'Opportunités de mentorat',
    'mem.feat.fullmember.0':'Tout dans Associé',
    'mem.feat.fullmember.1':'Carte d\'identité CALUNAH officielle',
    'mem.feat.fullmember.2':'Éligibilité aux rôles de leadership',
    'mem.feat.fullmember.3':'Droits de nomination aux bourses',
    'mem.feat.fullmember.4':'Inscription prioritaire aux événements',
    'mem.feat.fullmember.5':'Invitation au gala annuel',
    'mem.feat.sustaining.0':'Tout dans Membre complet',
    'mem.feat.sustaining.1':'Reconnaissance dans le rapport annuel',
    'mem.feat.sustaining.2':'Listing sur le mur des donateurs',
    'mem.feat.sustaining.3':'Briefings de leadership privés',
    'mem.feat.sustaining.4':'Contact de liaison dédié',
    'mem.feat.sustaining.5':'Admissibilité à la plaque commémorative',
  },

  kr: {
    /*, Navigation, */
    'nav.home':             'Akèy',
    'nav.about':            'Sou nou',
    'nav.work':             'Travay nou',
    'nav.events':           'Evènman',
    'nav.gallery':          'Galeri',
    'nav.videos':           'Videyo',
    'nav.newsletter':       'Bilten',
    'nav.membership':       'Manm',
    'nav.contact':          'Kontakte',
    'nav.donate':           'Fè yon don',
    'nav.dd.mission':       'Misyon ak Valè',
    'nav.dd.history':       'Istwa Nou',
    'nav.dd.committee':     'Komite Egzekitif',
    'nav.dd.chapters':      'Prezidan Chapit',
    'nav.dd.donors':        'Donè ak Patnè',
    /*, Hero, */
    'hero.desc':            'Reyini diplome UNAH toupatou nan mond lan atravè lafwa, kominote ak angajman pou ekselans.',
    'hero.btn1':            'Istwa nou',
    'hero.btn2':            'Rantre nan CALUNAH',
    'hero.btn3':            ' Fè yon don',
    /*, Stats, */
    'stats.years':          'Ane Fò',
    'stats.alumni':         'Diplome Mondyal',
    'stats.countries':      'Peyi',
    'stats.scholarships':   'Bous Akòde',
    'stats.events':         'Evènman Anyèl',
    /*, About, */
    'about.badge':          'Ki nou ye',
    'about.title':          'Sou CALUNAH',
    'about.missionHead':    'Misyon Nou',
    'about.val.faith':      'Lafwa',
    'about.val.faith.desc': 'Anchore nan valè kretyen adventis jou setyèm lan',
    'about.val.unity':      'Inite',
    'about.val.unity.desc': 'Rasanble ansyen elèv yo ki soti nan tout orizon, peyi ak chemen pwofesyonèl',
    'about.val.excellence': 'Ekselans',
    'about.val.excellence.desc': 'Kenbe eritaj akademik ak pwofesyonèl UNAH lan',
    'about.val.service':    'Sèvis',
    'about.val.service.desc':'Bay Ayiti retou ak bay pwochen jenerasyon etidyan yo mwayen pou reyisi',
    'about.btn1':           'Vin yon manm',
    'about.btn2':           'Istwa nou',
    /*, History, */
    'history.badge':        'Istwa nou',
    'history.title':        'Istwa Nou',
    'history.sub':          'Twa deseni ekselans, inite ak sèvis pou Ayiti ak mond lan',
    /*, Work, */
    'work.badge':           'Fè yon diferans',
    'work.title':           'Travay Nou',
    'work.sub':             'Sis pilye enpak, ap transfòme lavi ann Ayiti ak nan dyaspora a',
    /*, Committee, */
    'committee.badge':      'Lidèchip',
    'committee.title':      'Komite Egzekitif',
    'committee.sub':        'Lidè dedye k ap sèvi kominote alumni nou an ak entegrite ak vizyon',
    'committee.note':       'Manm komite yo eli pa manm CALUNAH yo pou manda de an.',
    'committee.contact':    'Kontakte',
    'committee.motto': 'Misyon an ap kontinye ak lafwa, kouraj ak espwa.',
    'committee.tier.officers': 'Biwo Egzekitif',
    'committee.tier.directors': 'Direktè ak Manm Komite',
    'committee.tier.advisors': 'Konseye ak Konsiltan',
    'newyear.badge':          'Nouvèl Ane 2027',
    'newyear.title':          'Bòn Ane 2027',
    'newyear.sub':            'Liv souvni nou pou 2026: yon ane sèvis, souvni ak espwa, ansanm ak ve nou pou 2027.',
    'newyear.watch':          'Gade ak Son',
    'newyear.continue':       'Ale sou Sit la',
    'newyear.read':           'Li Mesaj Nouvèl Ane yo',
    'newyear.msg.note':       'Tradiksyon mesaj orijinal la, ki te ekri ann anglè.',
    'newyear.chair.title':    'Mesaj Nouvèl Ane 2027',
    'newyear.chair.from':     'soti nan Prezidan Konsèy la',
    'newyear.chair.role':     'Prezidan Konsèy Administrasyon an',
    'newyear.chair.p1':       'Pandan 2027 ap rive, youn apre lòt, nan tout zòn lè sou latè, ane k ap fini an ap glise dousman nan listwa… Lè nou gade dèyè, 2026 te yon ane reyisit ak desepsyon, yon ane gwo defi nou te fè fas ak tout detèminasyon pou nou simonte difikilte epi bati pi gwo bagay. Mwen kanpe yon ti moman, ak rekonesans, pou chemen nou fè ansanm nan ak pou anpil moun ki, ak devouman yo ak bon kè yo, anrichi fanmi CALUNAH la.',
    'newyear.chair.p2':       'Sou yon plan pèsonèl, 2026 ap rete yon ane gwo lapenn apre lanmò mari mwen, yon vizyonè ki te bò kote m pou fè CALUNAH pran nesans. Absans li kite yon vid pawòl pa ka dekri. Men, mwen jwenn konsolasyon paske mwen konnen ideyal nou te cheri yo ap kontinye viv gras ak devouman moun k ap fè kòz sa a avanse.',
    'newyear.chair.p3':       'Pandan 33 an, ak pandan tout ane k ap fini an, nou menm nan CALUNAH nou kenbe misyon edikasyon ak sèvis nou an gras ak devouman dirijan nou yo ak jenewozite manm nou yo, ansyen etidyan yo ak moun ki sipòte nou yo. Sipò sa a pèmèt nou bay bous detid ak lòt kalite èd lajan pou ede etidyan yo reyalize rèv yo. Reyalizasyon sa yo montre yon fwon ini k ap aji.',
    'newyear.chair.p4':       'Mwen remèsye ak tout kè mwen Komite Egzekitif la, direktè chapit nou yo, ak tout lòt moun ki gen angajman pou fè misyon nou an kontinye. Chak efò, kit moun wè l kit li fèt dèyè rido, kontribye nan siksè nou tout.',
    'newyear.chair.p5':       'Antan n ap antre nan 2027, se pou nou ranfòse lyen fratènite nou ak objektif nou pataje a, pandan n ap kontinye kiltive yon lespri respè youn pou lòt ak jenewozite. Se pou atachman nou genyen pou alma mater nou pouse nou sèvi pi lwen pase mi li yo, <em>san fwontyè</em>.',
    'newyear.chair.p6':       'Anvan tout bagay, se pou Bondye ban nou disènman pou nou kontinye fè yon diferans ki gen sans. Ansanm.',
    'newyear.chair.p7':       'Ak tout kè mwen, mwen swete nou yon nouvo ane ki beni epi ki plen satisfaksyon! <em>Bòn Ane!</em>',
    'newyear.pres.title':     'Mesaj Nouvèl Ane',
    'newyear.pres.from':      'soti nan Prezidan Egzekitif la',
    'newyear.pres.role':      'Prezidan Egzekitif, CALUNAH',
    'newyear.pres.p1':        'Pandan n ap akeyi Nouvèl Ane a, mwen voye pi bon swè mwen yo pou yon Bòn Ane, ak sante ak benediksyon, bay chak manm, zanmi ak moun ki sipòte CALUNAH!',
    'newyear.pres.p2':        'Ak yon kè plen rekonesans, mwen remèsye sensèman tout moun ki bay tan yo, talan yo, lapriyè yo ak sipò finansye yo pou fè pwojè nou yo avanse epi ranfòse angajman nou pou edikasyon. Chak kontribisyon, kit li gwo kit li piti, fè yon diferans epi ede nou pouse misyon nou an pi devan. Mwen apresye anpil devouman ak jenewozite chak youn nan nou.',
    'newyear.pres.p3':        'Antan n ap gade ane k ap vini an, ann renouvle angajman nou pou edikasyon, ki rete nan kè misyon CALUNAH. Gras ak fon bous detid nou an, nou ka envesti nan rèv jèn yo, louvri pòt siksè lekòl, epi fè yon diferans k ap dire nan lavi etidyan yo ak fanmi yo. Ann kontinye bay ak jenewozite epi travay ansanm pou pwoblèm lajan pa janm bare avni edikasyon yon etidyan.',
    'newyear.pres.p4':        'Pandan n ap pouswiv objektif nou yo nan ane k ap vini an, mwen priye pou Bondye gide plan nou yo, ranfòse inite nou, louvri nouvo pòt, epi ban nou siksè nan tout sa n ap antreprann.',
    'newyear.pres.verse':     '“Ann pa bouke fè byen, paske lè lè a va rive n ap rekòlte, si nou pa dekouraje.”',
    'newyear.pres.ref':       'Galat 6:9',
    'newyear.pres.p6':        'Ansanm, avèk Bondye k ap mennen nou, ann kontinye bati, soulve epi envesti nan edikasyon pou yon demen miyò.',
    'newyear.pres.p7':        'Bòn Ane a tout fanmi CALUNAH la!',
    'newyear.pres.close':     'Avèk rekonesans ak pi bon swè mwen,',
    'role.chair':             'Prezidan Konsèy la ak Kofondatè',
    'role.president':         'Prezidan Egzekitif',
    'role.vicePresident':     'Vis-Prezidan Egzekitif',
    'role.secretary':         'Sekretè Egzekitif',
    'role.asstSecretary':     'Sekretè Adjwen',
    'role.treasurer':         'Trezorye Egzekitif',
    'role.financeController': 'Kontwolè Finansye',
    'role.communications':    'Direktè Kominikasyon',
    'role.membership':        'Direktè Adezyon',
    'role.fundraising':       'Direktè Koleksyon Fon',
    'role.it':                'Direktè Enfòmatik',
    'role.chaplain':          'Omonye',
    'role.boardMember':       'Manm Komite Egzekitif',
    'role.advisor':           'Konseye',
    'role.itMedia':           'Konsiltan Enfòmatik ak Medya',
    'role.newsletter':        'Konsiltan Bilten Elektwonik',
    /*, Chapters, */
    'chapters.badge':       'Toupatou nan mond lan',
    'chapters.title':       'Prezidan Chapit',
    'chapters.sub':         'Chapit CALUNAH reyini fanmi alumni nou an nan vil, peyi ak kontinan',
    'chapters.president':   'Prezidan Chapit',
    'chapters.contact':     'Kontakte Chapit',
    'chapters.cta':         'Kòmanse yon chapit nan vil ou',
    /*, Donors, */
    'donors.badge':         'Ak rekonesan',
    'donors.title':         'Donè ak Patnè',
    'donors.sub':           'Nou pwofondman rekonesan anvè moun jenere ak òganizasyon ki rann misyon nou posib',
    'donors.platinum':      'Patnè Platinòm',
    'donors.gold':          'Patnè Lò',
    'donors.silver':        'Patnè Ajan',
    'donors.become':        'Vin yon Patnè',
    'donors.cta.btn':       'Rantre ak nou',
    /*, Scholar Stories, */
    'scholars.badge':       'Lavi ou chanje',
    'scholars.title':       'Istwa Boursye yo',
    'scholars.sub':         'Rankontre etidyan ki ka reyalize rèv yo gras ak jenewozite ou',
    'scholars.cta':         'Sipòte yon boursye',
    /*, Testimonials, */
    'testimonials.badge':   'Nan pwòp mo yo',
    'testimonials.title':   'Vwa Kominote Nou an',
    'testimonials.sub':     'Alumni, etidyan ak sipòtè pataje sa CALUNAH vle di pou yo',
    /*, Partners, */
    'partners.badge':       'Pi fò ansanm',
    'partners.title':       'Patnè Nou yo',
    'partners.sub':         'Òganizasyon ak enstitisyon k ap mache bò kote nou nan misyon nou an',
    /*, Events, */
    'events.badge':         'Rete konekte',
    'events.title':         'Evènman K ap Vini',
    'events.sub':           'Eksperyans riches ki ranfòse fanmi alumni nou an. Soumèt evènman ou a anba a.',
    /*, Gallery, */
    'gallery.badge':        'Moman nou choye',
    'gallery.title':        'Galeri Foto',
    'gallery.sub':          'Selebre kominote nou an, reyalizasyon ak bèl moman nou yo',
    'gallery.viewalbum':    'Wè album nan',
    'gallery.album.gala2024':   'Gala Anyèl 2024',
    'gallery.album.gala2023':   'Gala Prentan 2023',
    'gallery.album.build':      'Konstriksyon Dòtwa',
    'gallery.album.auditorium': 'Nouvo Chèz Oditoriyòm',
    'gallery.album.water':      'Pwojè Dlo UNAH',
    'gallery.album.community':  'Kominote ak Sèvis',
    'gallery.album.campus':     'Lavi sou Kampis',
    'gallery.album.hightea2026': 'High Tea Florisans 2026',
    'gallery.album.events':     'Evènman ak Rasanbleman',
    'gallery.album.more':       'Plis Moman',
    'gallery.album.all':        'Tout Foto',
    /*, Videos, */
    'videos.badge':         'Gade ak reviv',
    'videos.title':         'Videyo ak Emisyon an Dirèk',
    'videos.sub':           'Gade videyo sou demann epi suiv nou AN DIRÈK sou platfòm ou renmen an',
    /*, Newsletter, */
    'nl.badge':             'Rete enfòme',
    'nl.title':             'Bilten Elektwonik',
    'nl.sub':               'Nouvèl alumni, istwa siksè, mizajou bous ak evènman k ap vini livre dirèkteman nan bwat imèl ou',
    'nl.signupTitle':       'Abòne nan Bilten Nou an',
    'nl.issuesTitle':       'Nimewo Pase',
    'nl.issuesSub':         'Telechaje epi li bilten resan nou yo :',
    /*, Membership, */
    'membership.badge':     'Rantre nan fanmi an',
    'membership.title':     'Manm',
    'membership.sub':       'Fè pati yon kominote mondyal diplome UNAH ki angaje nan ekselans, lafwa ak sèvis',

    /*, Membership extras KR, */
    'mb.network':           'Rezo mondyal',
    'mb.scholarships':      'Opòtinite bous etid',
    'mb.career':            'Resous karyè',
    'mb.newsletter':        'Aksè nan bilten',
    'mb.events':            'Rediksyon sou evènman',
    'mem.recurring.title':  'Vin yon Manm Regilyè',
    'mem.recurring.sub':    'Sipòte CALUNAH otomatikman · Anile nenpòt kilè · 100% dediktibl',
    'mem.monthly':          'Chak mwa',
    'mem.yearly':           'Chak ane',
    'mem.save17':           'Ekonomize 17%',
    'mem.recurring.note':   'Pèman sekirize · 501(c)(3) · Anile nenpòt kilè pa imèl',
    'mem.pay.card':         'Peye ak kat',
    'mem.form.title':       'Fòm Manmbèchip',
    'mem.form.success':     'Aplikasyon resevwa! Nou pral kontakte ou byento.',
    /*, Donate extras KR, */
    'donate.sub':           'CALUNAH se yon òganizasyon <strong>501(c)(3)</strong> san pwofi. Don ou kapab dedwi nan taks epi li finanse dirèkteman bous etid, pwogram kominotè ak devlopman kampis.',
    'donate.why.title':     'Poukisa Bay CALUNAH?',
    'donate.why.sub':       "Don ou transforme lavi nan Inivèsite Adventis d'Ayiti ak nan kominote Ayiti ak dyaspora.",
    'donate.vision.title':  'Vizyon Nou',
    'donate.vision.desc':   'Bati kominote fò ann Ayiti ak aletranje gras ak edikasyon ak angajman kominotè.',
    'donate.mission.title': 'Misyon Nou',
    'donate.community.title':'Kominote Nou',
    'donate.edu.title':     'Mete Aksant sou Avansma Edikasyon',
    'donate.edu.intro':     'Priyorite nou se edikasyon. Kèk nan objektif nou yo:',
    /*, Core values KR, */
    'val.integrity':        'Entegrite',
    'val.integrity.desc':   'Nou kenbe pwomès nou. Reputasyon nou chita sou onètete, jistis ak respè pou tout moun.',
    'val.service':          'Sèvis',
    'val.service.desc':     'Nou ale pi lwen. Nou bay pi bon nivo sèvis pou manm nou yo, inivèsite a ak tout alumni yo.',
    'val.quality':          'Kalite',
    'val.quality.desc':     'Nou pouswiv ekselans nan sa nou fè ak jan nou fè l.',
    'val.innovation':       'Inovasyon',
    'val.innovation.desc':  'Siksè nou depann sou amelyorasyon kontinyèl ak louvri pou nouvo lide.',
    /*, Contact extras KR, */
    'contact.desc':         'Kit ou se yon ansyen etidyan UNAH, yon sipòtè, oswa jis kiriozite sou misyon nou, nou kontan tande ou. Soumèt evènman, pataje foto, oswa mande enfòmasyon sou pwogram nou yo.',
    'contact.success':      'Mèsi! Mesaj ou a te voye avèk siksè.',
    /*, Footer extras KR, */
    'footer.nl.sub':        'Abòne pou resevwa nouvèl, evènman ak istwa alumni.',
    'footer.nl.success':    'Ou abòne!',
    /*, History extras KR, */
    'history.founders.caption': 'Ko-fondatè CALUNAH',
    'history.founders.heading': 'Nesans CALUNAH',
    'history.founders.p1':  'CALUNAH te fèt gras ak gwo inisyativ Pastè Roberne J. ak Mme Lynouse Dubreuze Saint-Louis, tou de ansyen etidyan Inivèsite Adventis d\'Ayiti (UNAH). Apre yo te retounen nan peyi yo epi vizite kampis Diquini, yo te kreye yon pwogram pou reyini tout ansyen diplome UNAH yo.',
    'history.founders.p2':  'Se ak lide sa a nan tèt yo ke nan <strong>samdi 13 desanm 1993</strong>, yon gwoup enpresyonan plis pase <strong>150 ansyen etidyan, anplwaye ak zanmi</strong> te reyini nan restoran <em>La Détente</em> pou ofisyèlman etabli CALUNAH.',
    'history.founders.p3':  'CALUNAH pa te konn yon wout san difikilte, men gras ak gidans Bondye ak sipò anpil moun, li te devlope anpil e kounye a li gen <strong>plis pase mil manm ak korespondant ofisyèl</strong> nan divès rejyon Etazini, Kanada ak aletranje.',
    'history.founders.quote': 'Nou swete CALUNAH yon lavi long ak siksè kontinyèl nan pouswit misyon imanitè l.',
    /*, Our Work extras KR, */
    'work.impact.scholarships': 'Bous Akòde',
    'work.impact.mentored':     'Etidyan Ankadre',
    'work.impact.projects':     'Pwojè Konplete',
    'work.impact.years':        'Ane Sèvis',
    'work.scholarship.title': 'Pwogram Bous Etid',
    'work.scholarship.desc':  'Nou bay bous anyèl pou pi bon etidyan UNAH ki montre ekselans akademik ak bezwen finansye. Bous nou yo te ede dèzèn etidyan reyalize rèv edikasyon yo.',
    'work.scholarship.link':  'Sipòte yon etidyan',
    'work.mentorship.title':  'Pwogram Mentora',
    'work.mentorship.desc':   'Inisyativ mentora alumni nou konekte pwofesyonèl ekspèrimante ak etidyan aktyèl UNAH, pou bay konsèy karyè ak sipò yo bezwen pou reyisi.',
    'work.mentorship.link':   'Vin yon mentor',
    'work.campus.title':      'Devlopman Kampis',
    'work.campus.desc':       'Nou sipòte aktivman devlopman fizik ak akademik kampis UNAH, depi resous bibliyotèk jiska ekipman laboratwa ak pwojè enfrastrikti.',
    'work.campus.link':       'Envesti nan UNAH',
    'work.community.title':   'Sèvis Kominotè',
    'work.community.desc':    'Ankre nan valè kretyen sèvis, CALUNAH òganize pwojè kominotè anyèl ann Ayiti ak nan kominote dyaspora, depi fwa sante jiska kolèkt manje.',
    'work.community.link':    'Volontè',
    'work.network.title':     'Rezo Pwofesyonèl',
    'work.network.desc':      'Rezo alumni mondyal nou se yon resous karyè enestimab. CALUNAH fasilite koneksyon travay, referans pwofesyonèl ak evènman rezo pou diplome UNAH atravè mond lan.',
    'work.network.link':      'Rantre nan rezo a',
    'work.culture.title':     'Prezèvasyon Kiltirèl',
    'work.culture.desc':      'Nou selebre ak prezève kilti ayisyen, istwa ak eritaj adventis atravè evènman, piblikasyon ak pwogram atistik ki konekte kominote nou ak rasin li yo.',
    'work.culture.link':      'Wè evènman nou yo',
    'about.lead':           '<strong>CALUNAH</strong>, <em>Club des Alumni de l\'Université Adventiste d\'Haïti</em>, se asosyasyon ofisyèl ansyen elèv <strong>UNAH</strong>, fonde an 1993 pou ini diplome yo atravè jenerasyon, pwofesyon ak kontinan.',
    'about.p2':              'Nou dedye nou pou kreye lyen dirab pami ansyen elèv UNAH yo, avanse misyon kretyen inivèsite a, epi kontribye nan devlopman Ayiti atravè ekselans akademik, responsablite sosyal ak kwasans espirityèl.',
    'about.p3':              'Depi kampis verdwayan UNAH nan Carrefour jiska chapit ansyen elèv nan plizyè kontinan, CALUNAH konekte tan pase nou ak yon avni pi klere pou Ayiti, pou UNAH ak pou chak diplome ki pote flanm ekselans lan.',
    'donate.mission.desc':   'CALUNAH dedye pou bay bous ak èd finansye pou sipòte aprantisaj elèv yo ak enfrastrikti lekòl yo.',
    'donate.mission.desc2':  'Misyon imanitè nou se <em>\'sans frontières\'</em> (san fwontyè), ki vle di nou fè efò pou sipòte elèv ki soti nan tout kalite background.',
    'donate.community.desc':  'CALUNAH rete yon rezo pwogresis fòs, inite ak sèvis pou gwo kominote ansyen elèv, etidyan, zanmi ak sipòtè fidèl li yo.',
    'donate.community.desc2': 'Nou bay sipò kontinyèl atravè bous, pwojè konstriksyon ak èd finansye dirèk pou moun ki bezwen li pi plis.',
    'donate.tier1':          'Bay materyèl lekòl pou yon elèv UNAH pou yon semès',
    'donate.tier2':          'Kouvri yon mwa liv ak materyèl akademik pou yon elèv',
    'donate.tier3':          'Finanse yon bous yon semès konplè pou yon elèv UNAH ki merite',
    'donate.tier4':          'Patwone yon ane akademik konplè epi resevwa rekonesans nan rapò anyèl nou',
    'donate.501c3':          'CALUNAH se yon òganizasyon 501(c)(3) san pwofi. Tout don yo dediktib nan taks selon limit lalwa pèmèt. Ou pral resevwa yon resi don pou dosye ou.',
    'blog.sub':              'Atik, anons ak pòtrè ansyen elèv nan kominote CALUNAH la',
    'social.sub':            'Rete enfòme, pataje souvni epi angaje ak lòt ansyen elèv toupatou',
    'qr.donate.title':      'Eskane pou Bay Don',
    'qr.donate.note':       'Pwente kamera telefòn ou isit la pou bay an sekirite',
    'qr.tickets.title':     'Eskane pou Tikè Evènman',
    'qr.tickets.note':      'Achte tikè pou High Tea ak evènman kap vini yo',
    'qr.download':          'Telechaje',
    'donate.ways.title':    '4 Fason pou Bay Don',
    /*, Donors extras KR, */
    'donors.become.desc':     'Jenerozite ou finanse dirèkteman bous etid, devlopman kampis ak pwogram kominotè. Kòm yon òganizasyon 501(c)(3), tout don yo <strong>dediktibl nan taks</strong>.',
    /*, Timeline KR, */
    'tl.Foundation.h':   'Fondasyòn, 13 Desanm 1993',
    'tl.Foundation.p':   'Plis pase 150 ansyen etidyan, anplwaye ak zanmi UNAH te reyini nan restoran <em>La Détente</em> pou ofisyèlman etabli CALUNAH anba lidèchip ko-fondatè Pastè Roberne J. ak Mme Lynouse Dubreuze Saint-Louis.',
    'tl.Reunion.h':      'Premye Reyinyon Anyèl',
    'tl.Reunion.p':      'CALUNAH te fè premye reyinyon anyèl enogiral li, reyini dizèn diplome UNAH pou yon wikenn fraternite, selebrasyon ak planifikasyon.',
    'tl.Florida.h':      'Chapit Florid Fondi',
    'tl.Florida.p':      'Lè dyaspora ayisyen te grandi nan Florid Sid, CALUNAH te etabli premye chapit entènasyonal li a Miami, FL, yon sant rezo pou alumni.',
    'tl.Scholarship.h':  'Lanse Pwogram Bous Etid',
    'tl.Scholarship.p':  'CALUNAH ofisyèlman te lanse pwogram bous etid li, bay premye sibvansyon li yo pou etidyan UNAH ki merite.',
    'tl.Expansion.h':    'Ekspansyon Nasyonal',
    'tl.Expansion.p':    'Nouvo chapit yo te etabli atravè Etazini, tankou New York, Nouvel Anglètè ak rejyon DMV lan.',
    'tl.501c3.h':        'Estati 501(c)(3) Obtni',
    'tl.501c3.p':        'CALUNAH te ofisyèlman rekonèt kòm yon òganizasyon 501(c)(3) pa IRS, ki pèmèt don dediktibl nan taks.',
    'tl.Earthquake.h':   'Sekou Seyis Ayiti',
    'tl.Earthquake.p':   'Apre seyis devastatè janvye 2010, CALUNAH te mobilize alumni nan mond antye pou kolekte fon ijans pou UNAH ak kominote ayisyen an.',
    'tl.Digital.h':      'Transfòmasyon Nimerik',
    'tl.Digital.p':      'CALUNAH te lanse sit ofisyèl li ak prezans rezo sosyal, elarji kapasite l pou konekte ak alumni nan mond antye.',
    'tl.Covid.h':        'Rezistans Kont COVID-19',
    'tl.Covid.p':        'Lè pandemi an te fòse mond lan anliy, CALUNAH te vire rapidman nan evènman vityèl, webinè ak rezo nimerik.',
    'tl.Anniversary.h':  'Selebrasyon 30yèm Anivèsè',
    'tl.Anniversary.p':  'CALUNAH te selebre twa deseni ekselans ak yon gala anivèsè istorik, onore fondatè yo ak trasen yon vizyon pou 30 ane kap vini yo.',
    'tl.Today.h':        'Pi Fò Pase Janm',
    'tl.Today.p':        'Avèk plis pase 5 000 alumni nan 20+ peyi, CALUNAH kontinye elaji pwogram bous etid li, enpak kominotè ak rezo mondyal li, toujou solid pou yon avni plen espwa pou Ayiti ak UNAH.',
    /*, Donate, */
    'donate.badge':         'Fè yon efè',
    'donate.title':         'Sipòte Misyon Nou',
    /*, Contact, */
    'contact.badge':        'Kontakte nou',
    'contact.title':        'Kontakte Nou',
    'contact.heading':      'Kontakte CALUNAH',
    /*, Footer, */
    'footer.about':         'Sou CALUNAH',
    'footer.involved':      'Enplike w',
    'footer.updated':       'Rete Ajou',
    'footer.explore': 'Dekouvri',
    'footer.motto': 'Fonde an 1993, Ekselans · Inite · Eritaj',
    'footer.nonprofit': 'Òganizasyon 501(c)(3) San Pwofi',
    'footer.exempt': 'Egzante taks pa IRS',
    'footer.deductible': 'Don yo dediktib nan taks',
    'footer.transparency.terms': 'Kondisyon Sèvis',
    'footer.rights': 'Tout dwa rezève.',
    'footer.made': 'Fèt ak <i class="fas fa-heart"></i> pou fanmi UNAH nou an',
    /*, Past Events KR, */
    'events.past.eyebrow':        'Evènman Pase',
    'events.past.heading':        'Moman Nou Te Pataje Ansanm',
    'events.submit.cta':          'Soumèt evènman ou',
    'events.category.upcoming':   'Evènman k ap vini',
    'events.category.past':       'Evènman pase',
    'events.tickets.heading':     'Achte Tikè Ou yo',
    'events.tickets.buy':         'Achte tikè',
    'events.tickets.reserve':     'Prefere Zelle / PayPal? Rezève isit la',
    'events.tickets.secure':      'Pèman sekirize pa Stripe · Kat & Apple/Google Pay · Resi pa imèl',
    'events.tickets.atvenue':     'Disponib nan kote a',
    'events.more':                'Aprann plis',
    'events.less':                'Montre mwens',
    'events.flyer':               'Flyer evènman',
    /*, Blog KR, */
    'blog.badge':                 'Nan kominote nou an',
    'blog.title':                 'Dènye Nouvèl ak Istwa',
    /*, Social KR, */
    'social.badge':               'Fè pati kominote a',
    'social.title':               'Swiv Nou epi Konekte',
    /*, Footer column links KR, */
    'footer.about.mission':       'Misyon ak Valè',
    'footer.about.history':       'Istwa Nou',
    'footer.about.committee':     'Komite Egzekitif',
    'footer.about.chapters':      'Prezidan Chapit',
    'footer.about.donors':        'Donè ak Patnè',
    'footer.about.work':          'Travay Nou',
    'footer.involved.member':     'Vin yon Manm',
    'footer.involved.donate':     'Fè yon Don',
    'footer.involved.scholarships':'Bous Etid',
    'footer.involved.volunteer':  'Volontè',
    'footer.involved.mentor':     'Mentore yon Etidyan',
    'footer.involved.chapter':    'Kòmanse yon Chapit',
    'footer.involved.event':      'Soumèt yon Evènman',
    'footer.transparency':        'Transparan',
    'footer.transparency.funders':'Pou Bayi Fon ak Donè',
    'footer.transparency.annual': 'Rapò Anyèl',
    'footer.transparency.privacy':'Politik Konfidansyalite',
    'footer.links.funders':       'Pou Bayi Fon',
    'footer.links.annual':        'Rapò Anyèl',
    'footer.links.privacy':       'Politik Konfidansyalite',
    'cookie.text':            'Nou sèvi ak cookie pou amelyore eksperyans ou sou sit nou an. Lè w kontinye navige, ou dakò ak',
    'cookie.accept':          'Aksepte',
    'cookie.decline':         'Refize',
    /*, Educational goals, */
    'donate.edu.goal1':  'Entansifye pwosesis rekritman an epi kenbe yon baz done ki pi ajou.',
    'donate.edu.goal2':  'Restriktire CALUNAH nan nivo administratif li pou yon pi bon sèvis pou tout manm nou yo nan mond lan.',
    'donate.edu.goal3':  'Òganize de gwo evènman chak ane, youn sosyo-kiltirèl, lòt la imanitè.',
    'donate.edu.goal4':  'Òganize yon vwayaj misyon CALUNAH ann Ayiti nan kontèks gwo <em>\'korvée\'</em> pou rebati peyi a.',
    /*, Newsletter form, */
    'nl.join':           'Rantre nan milye alumni CALUNAH ki resevwa bilten trimestriyèl nou ki plen nouvèl kominote, anonsman bous ak istwa alumni enspiratè.',
    'nl.fn':             'Prenon',
    'nl.ln':             'Non',
    'nl.email':          'Adrès imèl ou',
    'nl.chapter':        'Chwazi chapit / kote ou (opsyonèl)',
    'nl.subscribe':      'Abòne kounye a. Gratis!',
    'nl.signupSuccess':  'Byenveni! Ou abòne nan Bilten CALUNAH la.',
    'nl.privacy':        'Nou respekte vi prive ou. Dezabòne nenpòt kilè.',
    /*, Campus Building Campaign, */
    'campus.badge':      'Kanpay konstriksyon kampis',
    'campus.title':      'Ede Nou Konplete Avni UNAH la',
    'campus.quote':      'Tanpri rantre ak nou pou sipòte Inivèsite Adventis d\'Ayiti.',
    'campus.p1':         'Foto ou wè yo rakonte yon istwa lafwa k ap pwogrese. Nouvo bilding ap leve sou kampis UNAH la: sal klas, dòtwa ak fasilite k ap bati brik pa brik pou elaji kapasite inivèsite a epi sèvi yon nouvo jenerasyon etidyan ayisyen.',
    'campus.p2':         'Depi enteryè mab jiska mi ranfòse k ap leve nan syèl la, chak dola ou bay vin fè pati yon bagay pèmanan. Jenerozite ou jodi a se sal klas demen an.',
    'campus.stat1':      'Bilding Anba Konstriksyon',
    'campus.stat2':      'Don Ale nan UNAH',
    'campus.stat3':      'Entègreman Dediktib nan Taks',
    'campus.donate':     'Bay Don pou Fon Konstriksyon',
    'campus.secure':     'Sekirize · Yon fwa oswa chak mwa · Kat ak Google Pay',
    /*, Fundraising Tracker, */
    'tracker.badge':     'Swivi kolèkt 2026',
    'tracker.title':     'Ede Nou Rive a',
    'tracker.tagline':   '"Ansanm pou edikasyon, ansanm pou chanjman." Sipòte nou avan 31 desanm 2026',
    'tracker.of':        'kolekte sou',
    'tracker.goal':      'objektif',
    'tracker.note':      'Chak kado fè nou avanse. Objektif: 31 desanm 2026.',
    'tracker.cta':       'Bay Don Kounye a epi Fè Pati Chanjman an',
    'tracker.q1':        'avan mas',
    'tracker.q2':        'avan jen',
    'tracker.q3':        'avan septanm',
    'tracker.q4':        'avan desanm',
    /*, Membership tiers, */
    'mem.popular':       'Pi popilè',
    'mem.period':        'pa ane',
    'mem.tier.student':  'Etidyan',
    'mem.tier.associate':'Asosye',
    'mem.tier.fullmember':'Manm Konplè',
    'mem.tier.sustaining':'Sipòtè',
    'mem.cta.student':   'Rantre gratis',
    'mem.cta.associate': 'Vin yon manm',
    'mem.cta.fullmember':'Rantre kounye a',
    'mem.cta.sustaining':'Sipòte misyon nou',
    'mem.feat.student.0':  'Bilten nimerik CALUNAH',
    'mem.feat.student.1':  'Aksè nan rezo alumni',
    'mem.feat.student.2':  'Envitasyon pou evènman vityèl',
    'mem.feat.student.3':  'Anyè imèl alumni UNAH',
    'mem.feat.associate.0':'Tout nan Etidyan',
    'mem.feat.associate.1':'Sètifika manmbèchip',
    'mem.feat.associate.2':'Aksè nan reyinyon chapit',
    'mem.feat.associate.3':'Opòtinite mentora',
    'mem.feat.fullmember.0':'Tout nan Asosye',
    'mem.feat.fullmember.1':'Kat idantite ofisyèl CALUNAH',
    'mem.feat.fullmember.2':'Kalifikasyon pou wòl lidèchip',
    'mem.feat.fullmember.3':'Dwa nominasyon pou bous',
    'mem.feat.fullmember.4':'Enskripsyon priyoritè pou evènman',
    'mem.feat.fullmember.5':'Envitasyon pou gala anyèl',
    'mem.feat.sustaining.0':'Tout nan Manm konplè',
    'mem.feat.sustaining.1':'Rekonesans nan rapò anyèl',
    'mem.feat.sustaining.2':'List sou mi donè',
    'mem.feat.sustaining.3':'Brifing lidèchip prive',
    'mem.feat.sustaining.4':'Kontak lyezon dedye',
    'mem.feat.sustaining.5':'Kalifikasyon plak komemorativ',
  }

};


/* ============================================================
   29. APPLY TRANSLATION
   ============================================================ */
let CURRENT_LANG = 'en';

function applyTranslation(lang) {
  const t = CALUNAH_LANG[lang];
  if (!t) return;
  CURRENT_LANG = lang;

  // Translate all [data-i18n] elements
  qsa('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t[key];
    if (val == null) return;

    // 1) Rich text: translation contains HTML tags → replace innerHTML wholesale.
    //    (Lets long paragraphs keep their <strong>/<em> formatting per language.)
    if (/[<&]/.test(val) && /<[a-z!/]/i.test(val)) {
      el.innerHTML = val;
      return;
    }

    // 2) Element holds a leading icon/span we must preserve (e.g. nav links, buttons)
    const childEls = [...el.childNodes].filter(n => n.nodeType === 1 && n.tagName !== 'BR');
    if (childEls.length > 0) {
      const textNodes = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
      if (textNodes.length > 0) {
        textNodes[textNodes.length - 1].textContent = val;
      } else {
        // No existing text node — append one after the icon
        el.appendChild(document.createTextNode(val));
      }
      return;
    }

    // 3) Plain text
    el.textContent = val;
  });

  // Translate placeholder attributes [data-i18n-placeholder]
  qsa('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const val = t[key];
    if (val != null) el.placeholder = val;
  });

  if (t['committee.contact']) {
    qsa('.committee-email').forEach(el => {
      const icon = el.querySelector('i');
      el.textContent = '';
      if (icon) el.appendChild(icon);
      el.appendChild(document.createTextNode(' ' + t['committee.contact']));
    });
  }

  // Re-render gallery so album titles update in the new language
  if (typeof buildGallery === 'function' && qs('#gallery-grid')) buildGallery();

  // Re-render events so category labels and ticket text update in the new language
  if (typeof buildEvents === 'function' && qs('#events-grid')) buildEvents();

  // Re-render membership cards so tier names, features, and CTAs update
  if (typeof buildMembership === 'function' && qs('#membership-grid')) buildMembership();

  // Update lang switcher button active state
  qsa('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update HTML lang attribute
  const langMap = { en: 'en', fr: 'fr', kr: 'ht' };
  document.documentElement.lang = langMap[lang] || 'en';

  // Persist preference
  localStorage.setItem('calunah-lang', lang);
}
window.applyTranslation = applyTranslation;


/* ============================================================
   30. LANGUAGE SWITCHER INIT
   ============================================================ */
function initLanguageSwitcher() {
  const savedLang = localStorage.getItem('calunah-lang') || 'en';

  qsa('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === savedLang);
    btn.addEventListener('click', () => applyTranslation(btn.dataset.lang));
  });

  // Apply saved language on load. For English we normally skip (it's the
  // HTML default) — but if the admin has edited any English text via the
  // Content editor, apply it so those overrides show.
  if (savedLang !== 'en') {
    applyTranslation(savedLang);
  } else if (CALUNAH_CONFIG.contentOverrides) {
    applyTranslation('en');
  }
}


/* ============================================================
   CMS, Load dynamic content from /data/*.json
   Fetches from GitHub (reflects admin saves instantly, no redeploy
   needed) and falls back to the local Vercel static copy.
   ============================================================ */
const GITHUB_RAW = 'https://raw.githubusercontent.com/boisrondrock-creator/calunah-website/main/';

async function loadCMSContent() {
  const files = {
    events:      'data/events.json',
    blog:        'data/blog.json',
    gallery:     'data/gallery.json',
    chapters:    'data/chapters.json',
    committee:   'data/committee.json',
    newsletters: 'data/newsletters.json',
    donors:      'data/donors.json',
    menu:        'data/menu.json',
    content:     'data/content.json',
    sections:    'data/sections.json',
    scholars:     'data/scholars.json',
    testimonials: 'data/testimonials.json',
    partners:     'data/partners.json'
  };
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  await Promise.all(Object.entries(files).map(async ([key, path]) => {
    try {
      /* Try GitHub raw first — admin saves appear without redeploy */
      let r;
      try {
        if (isLocal) throw new Error('local');
        r = await fetch(GITHUB_RAW + path + '?t=' + Date.now(), { cache: 'no-cache' });
        if (!r.ok) throw new Error('gh');
      } catch {
        r = await fetch(path + '?t=' + Date.now());
      }
      if (!r.ok) return;
      const json = await r.json();
      if (key === 'events'      && json.events)      CALUNAH_CONFIG.events      = json.events;
      if (key === 'blog')                             CALUNAH_CONFIG.blog        = json.posts || [];
      if (key === 'gallery'     && json.items)        CALUNAH_CONFIG.gallery     = json.items;
      if (key === 'chapters'    && json.chapters)     CALUNAH_CONFIG.chapters    = json.chapters;
      if (key === 'committee'   && json.committee)    CALUNAH_CONFIG.committee   = json.committee;
      if (key === 'newsletters' && json.newsletters)  CALUNAH_CONFIG.newsletters = json.newsletters;
      if (key === 'donors'      && json.platinum)     CALUNAH_CONFIG.donors      = { platinum: json.platinum, gold: json.gold, silver: json.silver };
      if (key === 'menu'        && json.menu && json.menu.length) CALUNAH_CONFIG.menu = json.menu;
      if (key === 'content'     && json.content && typeof json.content === 'object') {
        // Admin-edited English text overrides — merge into the EN dictionary
        // so the existing data-i18n translation system applies them.
        if (typeof CALUNAH_LANG !== 'undefined' && CALUNAH_LANG.en) {
          Object.assign(CALUNAH_LANG.en, json.content);
        }
        CALUNAH_CONFIG.contentOverrides = json.content;
      }
      if (key === 'content'     && json.fundraiser) CALUNAH_CONFIG.fundraiser = json.fundraiser;
      if (key === 'sections'    && Array.isArray(json.sections)) CALUNAH_CONFIG.customSections = json.sections;
      if (key === 'scholars'    && Array.isArray(json.scholars))     CALUNAH_CONFIG.scholars     = json.scholars;
      if (key === 'testimonials'&& Array.isArray(json.testimonials)) CALUNAH_CONFIG.testimonials = json.testimonials;
      if (key === 'partners'    && Array.isArray(json.partners))     CALUNAH_CONFIG.partners     = json.partners;
    } catch (e) { /* silently fall back to config defaults */ }
  }));
}

/* Fetches live YTD fundraising total from CALUNAH Connect CRM.
   Primary path: RPC get_public_fundraising_total() (sums all non-rejected
   donations for the current year via SECURITY DEFINER — bypasses RLS).
   Fallback: sums campaigns.current_amount for active global campaigns.
   Silently no-ops on network error or timeout. */
async function loadCRMFundraiser() {
  const CRM_URL  = 'https://fcxfdsqfjwkgcoprvmzx.supabase.co/rest/v1';
  const CRM_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZjeGZkc3FmandrZ2NvcHJ2bXp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg5NjE3OTgsImV4cCI6MjA4NDUzNzc5OH0.qOjFdpHiGqdI1pJeZKlpaAya012iV4MOiBCWgCzYO_E';
  const hdrs = { apikey: CRM_ANON, Authorization: 'Bearer ' + CRM_ANON, 'Content-Type': 'application/json' };
  try {
    const ctrl = new AbortController();
    const tid  = setTimeout(() => ctrl.abort(), 5000);
    let totalRaised = null;

    /* Primary: secure RPC that sums actual donation records */
    try {
      const r = await fetch(CRM_URL + '/rpc/get_public_fundraising_total', {
        method: 'POST', headers: hdrs, body: '{}', signal: ctrl.signal
      });
      if (r.ok) {
        const data = await r.json();
        if (data && typeof data.total_raised === 'number') totalRaised = data.total_raised;
      }
    } catch (e) { /* RPC not yet deployed — fall through to campaign fallback */ }

    /* Fallback: sum campaigns.current_amount (only populated by webhooks) */
    if (totalRaised === null) {
      const r2 = await fetch(
        CRM_URL + '/campaigns?select=current_amount&status=eq.active&is_global=eq.true',
        { headers: hdrs, signal: ctrl.signal }
      );
      clearTimeout(tid);
      if (r2.ok) {
        const rows = await r2.json();
        if (Array.isArray(rows)) totalRaised = rows.reduce((s, c) => s + (Number(c.current_amount) || 0), 0);
      }
    } else {
      clearTimeout(tid);
    }

    if (totalRaised === null) return;
    if (!CALUNAH_CONFIG.fundraiser) CALUNAH_CONFIG.fundraiser = {};
    CALUNAH_CONFIG.fundraiser.raised = totalRaised;
  } catch (e) { /* network error or timeout — keep default */ }
}

/* Fundraising tracker — fills the progress bar from CALUNAH_CONFIG.fundraiser
   { raised, goal } (editable in admin). Falls back to goal 150000 / raised 0. */
function buildFundraiser() {
  const fill   = qs('#ft-fill');
  if (!fill) return;
  const f      = CALUNAH_CONFIG.fundraiser || {};
  const goal   = Number(f.goal)   > 0 ? Number(f.goal)   : 150000;
  const raised = Number(f.raised) >= 0 ? Number(f.raised) : 0;
  const pct    = Math.max(0, Math.min(100, Math.round((raised / goal) * 100)));
  const money  = n => '$' + Math.round(n).toLocaleString('en-US');

  const raisedEl = qs('#ft-raised');
  const goalEl   = qs('#ft-goal-amt');
  const pctEl    = qs('#ft-pct');
  const goalSpan = qs('.ft-goal');
  if (raisedEl) raisedEl.textContent = money(raised);
  if (goalEl)   goalEl.textContent   = money(goal);
  if (pctEl)    pctEl.textContent    = pct + '%';
  if (goalSpan) goalSpan.textContent = money(goal);
  // animate fill after a tick
  requestAnimationFrame(() => { fill.style.width = pct + '%'; });
}

/* Render admin-created custom sections into #custom-sections.
   Each section: { title, subtitle, body (HTML allowed), image, bg } */
function buildCustomSections() {
  const wrap = qs('#custom-sections');
  const list = CALUNAH_CONFIG.customSections;
  if (!wrap || !list || !list.length) return;
  wrap.innerHTML = list.filter(s => s && s.visible !== false).map((s, i) => {
    const alt = i % 2 === 1;
    const img = s.image
      ? `<div class="cx-media"><img src="${s.image}" alt="${(s.title||'').replace(/"/g,'&quot;')}" loading="lazy" decoding="async"></div>`
      : '';
    return `<section class="section cx-section ${alt ? 'cx-alt' : ''}" ${s.bg ? `style="background:${s.bg}"` : ''}>
      <div class="container cx-inner ${img ? 'cx-haswide' : ''}">
        <div class="cx-text">
          ${s.badge ? `<span class="section-badge">${s.badge}</span>` : ''}
          ${s.title ? `<h2 class="section-title">${s.title}</h2>` : ''}
          ${s.subtitle ? `<p class="section-sub">${s.subtitle}</p>` : ''}
          ${s.body ? `<div class="cx-body">${s.body}</div>` : ''}
          ${s.ctaLabel && s.ctaHref ? `<a href="${s.ctaHref}" class="btn btn-gold cx-cta">${s.ctaLabel}</a>` : ''}
        </div>
        ${img}
      </div>
    </section>`;
  }).join('');
}

/* Render the top navigation from CALUNAH_CONFIG.menu (managed in admin).
   If no menu config is present, the existing hardcoded HTML is left as-is. */
function buildNav() {
  const menu = CALUNAH_CONFIG.menu;
  const ul = qs('#nav-links');
  if (!ul || !menu || !menu.length) return;   // safe fallback: keep HTML nav

  ul.innerHTML = menu.map(item => {
    const i18n = item.i18n ? ` data-i18n="${item.i18n}"` : '';
    const icon = item.icon ? `<i class="${item.icon} nav-icon"></i>` : '';
    if (item.dropdown && item.dropdown.length) {
      const dd = item.dropdown.map(d => {
        const di18n = d.i18n ? ` data-i18n="${d.i18n}"` : '';
        const dicon = d.icon ? `<i class="${d.icon}"></i>` : '';
        return `<li><a href="${d.href}" class="nav-dd-item">${dicon}<span${di18n}>${d.label}</span></a></li>`;
      }).join('');
      return `<li class="nav-item has-dropdown">
        <a href="${item.href}" class="nav-link nav-has-arrow">
          <i class="${item.icon || 'fas fa-info-circle'} nav-icon"></i><span${i18n}>${item.label}</span>
          <i class="fas fa-chevron-down nav-arrow"></i>
        </a>
        <ul class="nav-dropdown">${dd}</ul>
      </li>`;
    }
    if (item.donate) {
      return `<li class="nav-item"><a href="${item.href}" class="nav-link btn-nav-donate"><i class="${item.icon || 'fas fa-heart'}"></i><span${i18n}>${item.label}</span></a></li>`;
    }
    return `<li class="nav-item"><a href="${item.href}" class="nav-link">${icon}<span${i18n}>${item.label}</span></a></li>`;
  }).join('');
}

function buildBlog() {
  const posts = CALUNAH_CONFIG.blog || [];
  const section = qs('#blog-section');
  if (!section) return;
  const published = posts.filter(p => p.published !== false);
  if (!published.length) { section.style.display = 'none'; return; }
  section.style.display = '';
  const grid = qs('#blog-grid', section);
  if (!grid) return;
  grid.innerHTML = published.slice(0, 6).map(p => `
    <article class="blog-card" data-aos="fade-up">
      ${p.coverImage ? `<div class="blog-card-img"><img src="${p.coverImage}" alt="${p.title}" loading="lazy"></div>` : ''}
      <div class="blog-card-body">
        <span class="section-badge">${p.category || 'News'}</span>
        <h3>${p.title}</h3>
        <p>${p.excerpt || ''}</p>
        <div class="blog-card-meta">
          ${p.author ? `<span><i class="fas fa-user"></i> ${p.author}</span>` : ''}
          ${p.date ? `<span><i class="fas fa-calendar"></i> ${p.date}</span>` : ''}
        </div>
      </div>
    </article>`).join('');
}


/* ============================================================
   BOOT, DOMContentLoaded
   ============================================================ */
document.addEventListener('DOMContentLoaded', async () => {

  /* Load CMS JSON data first, then build */
  await loadCMSContent();
  await loadCRMFundraiser();

  /* Core experience */
  initSplash();
  initParticles();
  initFallingLogos();
  initHeroSlider();
  buildNav();        // render nav from menu.json (if present) before wiring handlers
  initNav();
  initAOS();
  initSmoothScroll();
  initAccessibility();

  /* Build dynamic content */
  initStats();
  buildCommittee();
  buildChapters();
  buildDonors();
  buildScholars();
  buildTestimonials();
  buildPartners();
  buildEvents();
  buildGallery();
  buildVideos();
  buildBlog();
  buildNewsletterIssues();
  buildMembership();
  buildCustomSections();
  buildFundraiser();

  /* Re-scan AOS after all dynamic content is injected */
  if (window.AOS) AOS.refresh();

  /* Interactive widgets */
  initLightbox();
  initLivestream();
  initLogoCanvas();
  initContactForm();
  initMembershipForm();
  initRecurringMembership();
  initNLSignupForm();
  initTicketReturn();

  /* Event spotlight — auto-populate from first upcoming event */
  buildSpotlight();

  /* Event spotlight dismiss */
  const spotlightClose = qs('#spotlight-close');
  const spotlight = qs('#event-spotlight');
  if (spotlightClose && spotlight) {
    spotlightClose.addEventListener('click', () => {
      spotlight.classList.add('hidden');
    });
  }
  initDonation();
  updateSocialLinks();
  updateYear();
  initBackToTop();
  initReadProgress();

  /* Performance & UX extras */
  initLazyIframes();
  initCookieBanner();

  /* Language switcher */
  initLanguageSwitcher();

  /* If arrived via a #hash (e.g. QR code), scroll to it after content builds */
  initHashLanding();

  /* New Year 2027 keepsake video */
  initNewYear();

  /* AI Writing Assistant */
  setTimeout(initAIAssist, 400); // slight delay so all forms are rendered

  /* Done */
  console.log(
    '%c CALUNAH Website v3.0, Ready ✓ ',
    'background:#0a2714;color:#c9a227;font-weight:bold;padding:4px 10px;border-radius:4px;font-size:13px;'
  );
});
