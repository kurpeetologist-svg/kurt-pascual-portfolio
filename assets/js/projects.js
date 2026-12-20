/* Single source of truth for every project on the site.
   The homepage orbit, the depth carousel and project.html all read from this list.
   To add a project: copy one block, give it a new slug, and drop its files in assets/work/<slug>/. */
window.PROJECTS = [
  {
    slug: 'nxt-campaign-os',
    title: 'NXT-USA Growth Engine',
    kicker: 'B2B growth · Marketing ops',
    client: 'NXT-USA · ingredient supplier to Tylenol, Schiff and GNC',
    year: '2025–2026',
    role: 'Growth Marketing & Marketing Ops Lead',
    cover: 'assets/images/nxt/webinar-banner.png',
    color: '#2f6bff',
    summary: 'Built the company’s first paid ads, webinar and lead engine from zero, then handed the team a playbook they now run without me.',
    metrics: [['50+', 'qualified leads'], ['95.7%', 'form drop-off found & fixed'], ['2 hrs', 'lead sourcing, down from a full day']],
    challenge: 'A science-heavy B2B supplier with no paid program, no webinar motion and lead sourcing that ate most of a workday.',
    approach: [
      'Launched the first LinkedIn and Google Ads programs and the first live webinar.',
      'Diagnosed a 95.7% drop-off at the lead form, cut the form down and relaunched.',
      'Built HubSpot lead scoring, sequences and Slack alerts, plus custom GPT workflows for research, drafts and QA.',
      'Produced the SupplySide Global trade show booth and presented results to the MD, CGO and Chief Storytelling Officer.'
    ],
    results: ['50+ qualified leads from the first webinar campaign', 'Lead sourcing cut from most of a day to about 2 hours', 'A webinar playbook the team now runs on its own'],
    tools: ['HubSpot', 'LinkedIn Ads', 'Google Ads', 'GA4', 'Slack', 'Custom GPTs'],
    gallery: [
      { type: 'image', src: 'assets/images/nxt/webinar-banner.png', caption: 'Webinar launch creative' },
      { type: 'image', src: 'assets/images/nxt/ziegler-expert-insights.png', caption: 'Expert insights series' },
      { type: 'image', src: 'assets/images/nxt/tamaflex-fast-acting.png', caption: 'Product education: TamaFlex' },
      { type: 'image', src: 'assets/images/nxt/earned-media-cover.png', caption: 'Earned media program' },
      { type: 'image', src: 'assets/images/nxt/blunad-applications.png', caption: 'BluNAD applications' },
      { type: 'video', src: 'assets/videos/nxt/founder-series-episode-1.mp4', caption: 'Founder series, episode 1' }
    ],
    links: [['Full case study', 'nxt-usa.html'], ['Live campaign dashboard', 'https://kurpeetologist-svg.github.io/nxt-analytics/']]
  },
  {
    slug: 'nad-webinar',
    title: 'The Missing Half of NAD+',
    kicker: 'Webinar · Technical storytelling',
    client: 'NXT-USA Ingredient Live · LinkedIn Live',
    year: '2026',
    role: 'Webinar strategy, deck and promotion',
    cover: 'assets/work/nad-webinar/slide-01.jpg',
    coverFit: 'contain',
    coverBg: '#e8edf6',
    color: '#3d7bff',
    summary: 'A 15-minute LinkedIn Live that turned dense enzyme science (CD38, NAD+ pathways) into a story formulators could follow and act on.',
    metrics: [['15 min', 'live format'], ['3', 'executive speakers'], ['1', 'clear story: boost it, then keep it']],
    challenge: 'Make a complex mechanism, NAD+ preservation via CD38, clear enough for brand owners and R&D teams in a short live slot.',
    approach: [
      'Framed the whole session around one metaphor: NAD+ as a reservoir, precursors as rain, CD38 as the open sluice.',
      'Built the narrative arc from “why NAD matters” to clinical proof to a partner call to action.',
      'Designed the deck and speaker flow for the Chief Storytelling Officer, Chief Growth Officer and science lead.'
    ],
    results: ['Live session hosted by three NXT-USA executives', 'Paired with a paid ads concept to drive registrations'],
    tools: ['LinkedIn Live', 'Google Slides', 'Canva', 'HubSpot'],
    gallery: [1,2,3,4,5,6,7,8,9,10,11,12,13,14].map((n) => ({ type: 'image', src: `assets/work/nad-webinar/slide-${String(n).padStart(2,'0')}.jpg`, caption: `Slide ${n}` })),
    links: [['Paid ads concept', 'project.html?p=webinar-ads']]
  },
  {
    slug: 'webinar-ads',
    title: 'Webinar Paid Ads Concept',
    kicker: 'Paid social · Creative strategy',
    client: 'NXT-USA · LinkedIn and Meta',
    year: '2026',
    role: 'Ad concept, copy and creative direction',
    cover: 'assets/work/webinar-ads/ad-02.jpg',
    color: '#4c8dff',
    summary: 'Two hooks, one audience. Paid creative that sold a webinar seat to formulators by leading with the problem they already had.',
    metrics: [['2', 'hook strategies tested'], ['4', 'ad variations'], ['1', 'CTA: reserve your seat']],
    challenge: 'Fill a niche technical webinar with the right people, not just more people.',
    approach: [
      'Preservation hook: “Boosting NAD+ is only half the story.”',
      'Formulation hook: “Building an NAD+ formula? Don’t ignore CD38.”, aimed at R&D teams.',
      'Wrote headline, primary text and CTA for each hook so the test isolates the message.'
    ],
    results: ['Part of the webinar campaign that generated 50+ qualified leads'],
    tools: ['LinkedIn Campaign Manager', 'Meta Ads', 'Canva', 'Midjourney'],
    gallery: [
      { type: 'image', src: 'assets/work/webinar-ads/ad-02.jpg', caption: 'Ad 1 · Preservation hook' },
      { type: 'image', src: 'assets/work/webinar-ads/ad-03.jpg', caption: 'Ad 2 · Formulation hook, A' },
      { type: 'image', src: 'assets/work/webinar-ads/ad-04.jpg', caption: 'Ad 2 · Formulation hook, B' },
      { type: 'image', src: 'assets/work/webinar-ads/ad-05.jpg', caption: 'Ad 2 · Formulation hook, C' },
      { type: 'image', src: 'assets/work/webinar-ads/slide-02.jpg', caption: 'Proposal: preservation hook' },
      { type: 'image', src: 'assets/work/webinar-ads/slide-03.jpg', caption: 'Proposal: formulation hook' }
    ],
    links: [['The webinar deck', 'project.html?p=nad-webinar']]
  },
  {
    slug: 'linkedin-report',
    title: 'LinkedIn Organic Performance',
    kicker: 'Organic social · Analytics',
    client: 'NXT-USA · December 2025 report',
    year: '2025',
    role: 'Strategy, content and executive reporting',
    cover: 'assets/work/linkedin-report/slide-01.jpg',
    color: '#2fae4e',
    summary: 'The smallest page in the category out-grew its larger competitors, and the report showed leadership exactly why.',
    metrics: [['+205%', 'followers in 30 days'], ['87', 'organic followers in Dec (vs 20–40 benchmark)'], ['11%', 'engagement rate']],
    challenge: 'A 772-follower page competing for attention with ingredient brands 4–7x its size.',
    approach: [
      'Benchmarked against PLT Health and Verb Biotics on followers, posting and engagement.',
      'Cut a 45-minute expert interview into short clips split by topic and audience.',
      'Mixed trust content, authority content and earned media, then reported which ones to scale with paid.'
    ],
    results: ['#1 in new-follower growth vs. larger competitors', 'Engagement +98.6% in 30 days', 'A scale-ready list of posts worth boosting'],
    tools: ['LinkedIn Analytics', 'Canva', 'CapCut', 'Google Sheets'],
    gallery: Array.from({ length: 14 }, (_, i) => ({ type: 'image', src: `assets/work/linkedin-report/slide-${String(i + 1).padStart(2,'0')}.jpg`, caption: `Report page ${i + 1}` })),
    links: []
  },
  {
    slug: 'beaubello',
    title: 'BeauBello Brera Launch',
    kicker: 'DTC · UGC · Social content',
    client: 'BeauBello · Shopify menswear',
    year: '2024–2025',
    role: 'Product Marketing & Growth Ops (contract)',
    cover: 'assets/work/beaubello/post-19.jpg',
    color: '#f26f21',
    summary: 'A launch content system for a bamboo shirt brand: weekly content pillars, a 10-creator UGC program and Meta ads tuned with funnel data.',
    metrics: [['+25%', 'site traffic'], ['+20%', 'conversion'], ['10', 'UGC creators'], ['~30%', 'faster launches']],
    challenge: 'A new brand with a fit-tech story (the EasyFit Quiz) that needed to feel premium, not gimmicky.',
    approach: [
      'Built four content pillars: fabric education, fit tech, gifting and aspirational lifestyle.',
      'Ran a 10-creator UGC program end to end: outreach, discount codes, samples and post terms.',
      'Planned a monthly calendar with captions and hashtags, then iterated Meta creative with funnel data.'
    ],
    results: ['+25% traffic and +20% conversion', 'Launch trackers that cut turnaround by about 30%'],
    tools: ['Shopify', 'Meta Ads', 'Canva', 'Notion', 'UGC'],
    gallery: [
      { type: 'video', src: 'assets/work/beaubello/beaubello-reel.mp4', poster: 'assets/work/beaubello/reel-poster.jpg', caption: 'Launch content reel' },
      { type: 'video', src: 'assets/work/beaubello/july-content-calendar.mp4', poster: 'assets/work/beaubello/july-poster.jpg', caption: 'July content calendar walkthrough' },
      ...['Content plan', 'Content pillars', 'Week 1 goal: fabric education', 'Week 2 goal: fit & tech', 'Week 3 goal: community & gifting', 'Week 4 goal: lifestyle']
        .concat(Array(20).fill('Social post'))
        .map((c, i) => ({ type: 'image', src: `assets/work/beaubello/post-${String(i + 1).padStart(2,'0')}.jpg`, caption: c }))
    ],
    links: [['Brand guide (PDF)', 'assets/work/beaubello/beaubello-brand-guide.pdf']]
  },
  {
    slug: 'endless-summer',
    title: 'Summer Never Ends',
    kicker: 'Brand revival · Pitch',
    client: 'The Endless Summer · concept pitch (sample work)',
    year: '2025',
    role: 'Strategy, social plan and pitch deck',
    cover: 'assets/work/endless-summer/slide-01.jpg',
    color: '#c58a1c',
    summary: 'A plan to relaunch a 1966 surf film as a premium digital lifestyle brand, from teaser reels to a 50K-follower growth path.',
    metrics: [['50K', 'follower target'], ['10 wks', 'launch timeline'], ['4', 'growth phases']],
    challenge: 'Make a cultural icon matter to 18–35 surf, skate and streetwear fans who never saw the film.',
    approach: [
      'Positioned the brand at the meeting point of nostalgia, slow living and surf streetwear.',
      'Built the social plan: 4–5 posts a week, UGC and micro-influencers, waitlist-first conversion.',
      'Mapped competitors (Quiksilver, Billabong, Rip Curl, Hang Ten, Body Glove) and the visual aesthetic.',
      'Laid out a 10-week launch, contractor budget and phased growth milestones.'
    ],
    results: ['Full go-to-market pitch: audience, creative, channels, budget and timeline'],
    tools: ['Canva', 'Instagram', 'Shopify', 'Market research'],
    gallery: Array.from({ length: 15 }, (_, i) => ({ type: 'image', src: `assets/work/endless-summer/slide-${String(i + 1).padStart(2,'0')}.jpg`, caption: `Slide ${i + 1}` })),
    links: []
  },
  {
    slug: 'wealthos',
    title: 'WealthOS',
    kicker: 'Product building · Fintech',
    client: 'Founder project · React Native app',
    year: '2026',
    role: 'Founder & builder',
    cover: 'assets/images/wealthos/brand-ui-concept.png',
    color: '#1f8a5b',
    summary: 'A personal finance app that reads like a calm morning paper. Built in React Native with Claude and Codex, now in beta.',
    metrics: [['20', 'live beta users'], ['100%', 'of in-app copy written by me'], ['0', 'shame in the messaging']],
    challenge: 'Money apps show every number at once. People need to know what changed, why it matters and what to do next.',
    approach: [
      'Designed the Morning Edition: a short daily briefing instead of a dashboard.',
      'Built components, state and animations in React Native using Claude and Codex.',
      'Wrote every line of in-app messaging around clarity over alarm.'
    ],
    results: ['In beta with 20 live users'],
    tools: ['React Native', 'Claude Code', 'Codex', 'Figma'],
    gallery: [
      { type: 'image', src: 'assets/images/wealthos/brand-ui-concept.png', caption: 'Brand and UI concept' },
      { type: 'image', src: 'assets/images/wealthos/wealthos-brand-showcase.png', caption: 'Identity system and mockups' }
    ],
    links: [['Try the live prototype', 'https://kurpeetologist-svg.github.io/wealthos/'], ['Full case study', 'wealthos.html']]
  },
  {
    slug: 'beyond-dashboard',
    title: 'Beyond the Dashboard',
    kicker: 'Decision intelligence',
    client: 'Paid freelance project · creator strategy report',
    year: '2026',
    role: 'Concept, design and build',
    cover: 'assets/work/covers/beyond-dashboard.jpg',
    color: '#7a5cff',
    summary: 'A paid creator strategy report built as a live web experience: reporting designed to move people from “what happened” to a decision.',
    metrics: [['3', 'layers: signal, meaning, action']],
    challenge: 'Most dashboards stop at observation. Stakeholders still have to work out what to do.',
    approach: ['Designed a signal → meaning → action pattern for executive reporting.', 'Built it as a live HTML experience.'],
    results: ['A reusable pattern for decision-ready reporting'],
    tools: ['HTML', 'CSS', 'JavaScript', 'Data storytelling'],
    gallery: [{ type: 'image', src: 'assets/work/covers/beyond-dashboard.jpg', caption: 'Beyond the Dashboard' }],
    links: [['Open the live experience', 'https://kurpeetologist-svg.github.io/beyond-the-dashboard/'], ['Full case study', 'beyond-dashboard.html']]
  },
  {
    slug: 'nxt-analytics',
    title: 'Campaign Analytics Dashboard',
    kicker: 'Analytics · Executive reporting',
    client: 'NXT-USA · webinar campaign',
    year: '2026',
    role: 'Analysis and build',
    cover: 'assets/work/covers/nxt-analytics.jpg',
    color: '#00a3a3',
    summary: 'A self-contained executive dashboard that traces the webinar campaign from ad click to registration.',
    metrics: [['50', 'event registrations'], ['11', 'countries reached'], ['1', 'conversion barrier found: the lead form']],
    challenge: 'Leadership needed one view of a multi-channel campaign, not five platform exports.',
    approach: ['Pulled ads, landing page and registration data into one funnel.', 'Built the dashboard as a single HTML file anyone could open.'],
    results: ['Showed the lead gen form, not initial interest, was the main conversion barrier', 'One shareable view from ad click to registration'],
    tools: ['GA4', 'UTM tracking', 'HubSpot', 'HTML / JS'],
    gallery: [{ type: 'image', src: 'assets/work/covers/nxt-analytics.jpg', caption: 'Dashboard overview' }],
    links: [['Open the live dashboard', 'https://kurpeetologist-svg.github.io/nxt-analytics/'], ['Local copy', 'nxt-analytics.html']]
  }
];
