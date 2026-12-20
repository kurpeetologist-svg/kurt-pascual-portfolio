/* Single source of truth for every project on the site.
   The homepage orbit, the depth carousel and project.html all read from this list.
   To add a project: copy one block, give it a new slug, and drop its files in assets/work/<slug>/. */
window.PROJECTS = [
  {
    slug: 'nad-webinar',
    title: 'The Missing Half of NAD+',
    kicker: 'Webinar launch · Paid LinkedIn · Funnel analysis',
    client: 'NXT-USA Ingredient Live · first-ever webinar',
    year: 'June 2026',
    role: 'Campaign strategy, ad creative, targeting, LinkedIn Campaign Manager, reporting',
    cover: 'assets/work/nad-webinar/slide-01.jpg',
    coverFit: 'contain',
    coverBg: '#e8edf6',
    color: '#3d7bff',
    summary: 'A company’s first webinar: 50 registrations from 40 organizations in 11 countries and 85 viewers, on $526 of paid media. I found the funnel’s bottleneck in a day and routed spend around it.',
    metrics: [['$526', 'paid spend, half the $1,000 budget'], ['50', 'registrations · 40 orgs · 11 countries'], ['65 + 20', 'live attendees + replay views'], ['$10.52', 'blended cost per registration']],
    challenge: 'NXT-USA had never run a webinar or a paid campaign. The topic (CD38 and NAD+ preservation) is technical, the audience of formulators, R&D teams and brand owners is small, and the budget was $1,000 for eight days.',
    approach: [
      'Wrote the ad brief: lead with CD38 as the tension, not “webinar” as the hook. One truth, one object, one action per ad.',
      'Launched two cold-audience angles head to head on June 9, and read the results within 24 hours.',
      'Spotted the real bottleneck: 82.1% of clickers opened the form, but only 4.3% finished it, a 95.7% drop-off.',
      'Tried a fix on June 13 with a new form and targeting. When it still didn’t convert, I moved the last $150 to send people straight to the event page.',
      'Built an executive dashboard that separates platform metrics from business outcomes, now the template for future launches.'
    ],
    results: [
      '50 registrations (41 external) from 40 organizations across 11 countries',
      '65 people watched live and 20 more watched the replay',
      '20 registrations came in on June 15, the day spend moved to the direct event path',
      'Follow-up meetings and product questions came in through LinkedIn DMs',
      'Finished with $474 of the budget unspent'
    ],
    funnel: {
      title: 'Where the funnel broke',
      note: 'Paid Lead Gen path, June 9–15. Interest was real; the form was the wall.',
      steps: [['Impressions', 5198], ['Ad clicks', 28], ['Form opens', 23], ['Paid form leads', 1]],
      callouts: [['82.1%', 'of clickers opened the form'], ['4.3%', 'of form opens became a lead'], ['95.7%', 'drop-off at the form step']]
    },
    spend: {
      title: 'Spend by campaign',
      cols: ['Campaign', 'Spend', 'Clicks', 'CTR', 'CPC', 'Result'],
      rows: [
        ['Ad 1 · Ingredient Live event creative', '$125.45', '12', '0.61%', '$10.45', '9 form opens · 1 lead'],
        ['Ad 2 · “Building an NAD+ formula?”', '$124.55', '9', '0.46%', '$13.84', '9 form opens · 0 leads'],
        ['Push 1 · new form + targeting', '$125.92', '7', '0.55%', '$17.99', '5 form opens · 0 leads'],
        ['Push 2 · direct to event page', '$150.00', '7', '0.50%', '$21.43', '7 event-page clicks']
      ],
      note: 'The form path cost $250 per lead (Ads 1 and 2). The direct path cost $21 per event-page click. Event-page clicks are not counted as form leads.'
    },
    timeline: [
      ['June 9', 'Launch', 'Two message angles start testing against cold audiences.'],
      ['June 10', '24-hour read', 'Ad 1 wins on CTR and CPC and becomes the baseline.'],
      ['June 13', 'Fix attempt', 'Revised form, messaging and targeting. Opens, but no leads.'],
      ['June 15', 'Route around it', 'Last $150 goes to direct event-page traffic. 20 registrations that day.'],
      ['June 16', 'Live', '65 attend live; 20 more watch the replay.']
    ],
    lessons: [
      ['Friction, not interest', 'An 82% click-to-open rate proves the message worked. The form killed it.'],
      ['Read early, move fast', 'A 24-hour read and a willingness to abandon the plan beat perfecting a broken step.'],
      ['Separate metrics from outcomes', 'Platform “leads” told one story. Registrations, attendance and DMs told the real one.']
    ],
    tools: ['LinkedIn Campaign Manager', 'LinkedIn Live', 'Lead Gen Forms', 'Canva', 'HTML dashboard'],
    gallery: [
      { type: 'image', src: 'assets/work/nad-webinar/slide-01.jpg', caption: 'Ad 1 · the winner', note: 'The event creative itself: three executives, one question. Best CTR (0.61%) and CPC ($10.45), and the only paid form lead.' },
      { type: 'image', src: 'assets/work/webinar-ads/ad-02.jpg', caption: 'From the ad brief', note: '“Boosting NAD+ is only half the story.” The brief’s rule: lead with CD38 as the tension, one object, one action.' },
      { type: 'image', src: 'assets/work/webinar-ads/ad-03.jpg', caption: 'Ad 2 · the formulator hook', note: 'Aimed at R&D teams. It lost the 24-hour read (0.46% CTR, $13.84 CPC), so budget moved to Ad 1.' },
      { type: 'image', src: 'assets/work/covers/nxt-analytics.jpg', caption: 'Executive dashboard', note: 'One view from impression to registration. It showed leadership that the form, not interest, was the bottleneck.' }
    ],
    links: [['Open the live campaign dashboard', 'https://kurpeetologist-svg.github.io/nxt-analytics/']]
  },
  {
    slug: 'signal-to-slack',
    title: 'Signal-to-Slack',
    kicker: 'GTM engineering · AI lead scoring · CRM automation',
    client: 'Independent build · one weekend, free plans only',
    year: '2026',
    role: 'ICP and list building, enrichment, AI lead scoring, CRM architecture, workflow automation, RevOps',
    status: 'Prototype · tested end to end with sample records, no outreach sent',
    cover: 'assets/work/signal-to-slack/hubspot-pipeline.jpg',
    coverFit: 'contain',
    coverBg: '#ffffff',
    color: '#ff7a59',
    summary: 'A Clay, HubSpot, Zapier and Slack pipeline that sources, scores and tracks leads, with instant stage alerts. Built over one weekend to reach a hard-to-reach audience: US neuro and MSK radiologists. I cut AI scoring cost from almost 4 credits per row to 0.1.',
    metrics: [['4 → 0.1', 'AI scoring credits per row'], ['7 of 50', 'test profiles met the outreach threshold'], ['10', 'custom HubSpot pipeline stages'], ['9 min', 'from broken alert to revised alert live']],
    challenge: 'Turn a broad market into a ranked shortlist, then show the team pipeline movement without anyone checking the CRM.',
    approach: [
      'Narrowed about 15,000 US profiles to 1,500 by job title in Clay, then pulled a test batch of 50.',
      'Scored the test batch of 50 profiles against a 10-point rubric. Seven met the outreach threshold of 6 or higher.',
      'Set up a 10-stage HubSpot pipeline with custom properties for fit score, source channel, verification and outreach variant.',
      'Connected HubSpot to Slack through Zapier, so a deal stage change posts to the team channel within seconds.',
      'Drafted an A/B message test and a follow-up sequence, ready for the first live batch.'
    ],
    results: [
      'A tested, end-to-end workflow from sourcing to Slack alert',
      'A reusable Clay template that adapts to a new audience by changing the search, brief and rubric',
      'The CRM test used five sample records, and no outreach was sent'
    ],
    funnel: {
      title: 'From market to shortlist',
      note: 'Only the test batch of 50 was scored. Market size is approximate.',
      steps: [['US profiles in the market', 15000], ['Matched by job title', 1500], ['AI-scored test batch', 50], ['Met the 6+ threshold', 7]],
      callouts: [['10%', 'of the market kept by the title filter'], ['14%', 'of the scored batch cleared the threshold'], ['0.1', 'credits per row to score, down from almost 4']]
    },
    system: {
      title: 'Six steps, signal to Slack',
      steps: [
        ['ICP and list building', 'Job-title search in Clay narrows the market, then a small batch is pulled for testing.'],
        ['Enrichment and AI scoring', 'Each profile is scored out of 10 against a custom rubric, using data already in the table.'],
        ['Manual credential check', 'Scores set the review order. A person checks credentials and decides who qualifies.'],
        ['CRM pipeline', '10 HubSpot stages from Sourced to Active, with fit score, source channel, verification and outreach variant on every record.'],
        ['Instant Slack alerts', 'A Zapier instant trigger covers the whole pipeline and posts each stage change to the team channel.'],
        ['Outreach testing', 'An A/B message test and follow-up sequence, drafted for the first live batch.']
      ]
    },
    lessonsTitle: 'Problems I solved',
    lessons: [
      ['Enrichment cost', 'AI scoring used almost 4 credits per row. Reusing data already in the table and switching to a smaller model brought it to 0.1.'],
      ['Failed trigger', 'A Zapier trigger kept erroring, so I replaced it with an instant trigger that covers the whole pipeline.'],
      ['Inconsistent AI scores', 'One person scored 4, then 2. Scores now only set priority, and a manual credential check decides who qualifies.'],
      ['Wrong success metric', 'I moved “won” from Applied to Active, so the pipeline tracks real outcomes.'],
      ['An alert nobody could read', 'The first test posted “moved to 4422501109”, because HubSpot sends an ID for custom stages, not the name. Looking up the name needed a paid Zapier feature, so I rewrote the alert to name the record and pipeline and point the team to HubSpot. The revised alert was live nine minutes later.']
    ],
    tools: ['Clay', 'HubSpot', 'Zapier', 'Slack', 'AI lead scoring'],
    gallery: [
      { type: 'image', src: 'assets/work/signal-to-slack/hubspot-pipeline.jpg', caption: 'HubSpot pipeline', note: 'Custom stages from Sourced to Active. Each stage change triggers a Slack alert through Zapier. Sample data shown.' },
      { type: 'image', src: 'assets/work/signal-to-slack/slack-alerts.jpg', caption: 'Slack pipeline alerts', note: 'Sent by Zapier when a HubSpot deal changes stage. The first test returned HubSpot’s internal stage ID, so I rewrote the alert to tell the team what to do next. Sample data shown.' },
      { type: 'image', src: 'assets/work/signal-to-slack/clay-scoring.jpg', caption: 'AI lead scoring in Clay', note: 'Profiles scored out of 10 against a custom rubric, then ranked for manual review. Top 10 of 50 shown. Names covered and profile columns removed for privacy.' }
    ],
    links: [['What came next: the GTM Automation Agent', 'project.html?p=gtm-agent']]
  },
  {
    slug: 'gtm-agent',
    title: 'GTM Automation Agent',
    kicker: 'AI-native GTM · Signal-based outbound',
    client: 'Independent build · designed in Claude',
    year: '2026',
    role: 'GTM strategy, workflow design, prompt engineering, AI governance, measurement',
    status: 'System design complete · live campaign testing next',
    cover: 'assets/work/gtm-agent/system-diagram.jpg',
    color: '#a878ff',
    summary: 'A human-in-the-loop AI agent that runs the GTM workflow from positioning and prospecting to outreach, inbound triage and campaign learning. The agent researches and drafts; a person approves every message.',
    metrics: [['7', 'workflow stages, positioning to learning'], ['1:1', 'approval per message, recipient and channel'], ['0', 'external actions without sign-off']],
    challenge: 'Outbound automation usually optimizes for volume, which brings generic personalization, unsupported claims and poor-fit leads. The goal: more efficient pipeline generation without losing accuracy, brand voice or buyer trust.',
    approach: [
      'Designed the full workflow in Claude, from offer and ICP briefs through signal capture, research, outreach, inbound triage and learning.',
      'Made evidence a first-class rule: every signal carries source, date and confidence, and research keeps facts apart from inference.',
      'Put a human approval gate in front of every external action, tied to one exact message, recipient and channel.'
    ],
    results: ['System design complete across seven stages', 'Measurement plan built around pipeline, not sends', 'Live campaign testing is next'],
    system: {
      title: 'Seven stages, one approval gate',
      steps: [
        ['Offer and ICP briefs', 'Target buyer, pain points, differentiators, proof points, approved claims and CTA, kept separate by campaign.'],
        ['Signal-based prospecting', 'Funding, executive hires, hiring activity, product launches and inbound engagement, each logged with source, date and confidence.'],
        ['Account research and qualification', 'Fit, decision-maker, likely objections, CRM history and next best action, with facts kept separate from inference.'],
        ['Personalized outreach', 'Every message is tied to the buyer’s role and a verified signal.'],
        ['Inbound triage', 'Intent, qualification level, risks and a proposed reply. High-intent leads and pricing or legal questions escalate to a person.'],
        ['Human approval', 'Each approval covers one exact message, recipient and channel. Any change resets it.'],
        ['Closed-loop learning', 'Hypotheses, message versions and outcomes are logged, and edits become reviewable rules.']
      ]
    },
    guardrails: ['Suppression and opt-out compliance', 'Evidence-backed claims only', 'Prompt-injection protection', 'No external action without sign-off'],
    measures: ['Positive reply rate', 'Qualified conversations', 'Meetings', 'Opportunities', 'Pipeline', 'Cost per qualified conversation', 'Edit rate', 'Factual error rate'],
    measuresNote: 'Sends and opens are not the goal.',
    tools: ['Claude', 'Prompt engineering', 'CRM', 'Workflow design'],
    gallery: [{ type: 'image', src: 'assets/work/gtm-agent/system-diagram.jpg', caption: 'System overview', note: 'Research and drafting are automated. Every external action waits at the approval gate.' }],
    links: []
  },
  {
    slug: 'nxt-campaign-os',
    title: 'NXT-USA Growth Engine',
    kicker: 'B2B growth · Organic social · Marketing ops',
    client: 'NXT-USA · ingredient supplier to Tylenol, Schiff and GNC',
    year: '2025–2026',
    role: 'Growth Marketing & Marketing Ops Lead',
    cover: 'assets/work/linkedin-report/slide-01.jpg',
    color: '#2fae4e',
    summary: 'As NXT-USA’s first growth lead, I built the engine around the campaigns: an organic LinkedIn system that out-grew larger competitors, and HubSpot automation that cut lead sourcing from a full day to two hours.',
    metrics: [['+205%', 'LinkedIn followers in 30 days'], ['+98.6%', 'engagement in 30 days'], ['87', 'organic followers in Dec (benchmark: 20–40)'], ['2 hrs', 'daily lead sourcing, down from most of a day']],
    challenge: 'A 772-follower LinkedIn page competing with ingredient brands 4–7x its size, no marketing automation, and lead sourcing that ate most of a workday.',
    approach: [
      'Cut a 45-minute expert interview into short LinkedIn clips split by topic and audience.',
      'Benchmarked every month against PLT Health and Verb Biotics, then reported which posts deserved paid budget.',
      'Built HubSpot lead scoring, email sequences and Slack alerts on pipeline changes, plus custom GPT workflows for research, drafts and QA.',
      'Produced the SupplySide Global trade show booth and presented results to the Managing Director, CGO and Chief Storytelling Officer.'
    ],
    results: ['#1 in new-follower growth vs. larger competitors', 'Lead sourcing cut from most of a day to about 2 hours', 'A webinar playbook the team now runs on its own'],
    tools: ['HubSpot', 'LinkedIn', 'Slack', 'Custom GPTs', 'CapCut', 'Canva'],
    gallery: [
      { type: 'video', src: 'assets/videos/nxt/expert-insights-ziegler.mp4', poster: 'assets/images/nxt/ziegler-expert-insights.jpg', caption: 'Expert clip series', note: 'One 45-minute interview became a series of short clips, each cut for a specific topic and audience. Followers +205% in 30 days.' },
      { type: 'image', src: 'assets/work/linkedin-report/slide-04.jpg', caption: 'December audience report', note: '87 new organic followers in a month, against a typical 20–40 for B2B ingredient brands.' },
      { type: 'image', src: 'assets/work/linkedin-report/slide-05.jpg', caption: 'Competitive benchmark', note: 'The smallest page in the set led PLT Health and Verb Biotics in new-follower growth and engagement.' },
      { type: 'image', src: 'assets/work/linkedin-report/slide-13.jpg', caption: 'What to scale', note: 'Each report ends with a decision: which organic posts earned paid budget, and why.' }
    ],
    links: [['Full NXT-USA case study', 'nxt-usa.html']]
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
    metrics: [['+25%', 'site traffic'], ['+20%', 'conversion'], ['10', 'UGC creators'], ['~30%', 'faster launch turnaround']],
    challenge: 'A new brand with a fit-tech story (the EasyFit Quiz) that needed to feel premium, not gimmicky.',
    approach: [
      'Built four content pillars: fabric education, fit tech, gifting and aspirational lifestyle, with one job per week.',
      'Ran a 10-creator UGC program end to end: outreach, discount codes, samples and post terms.',
      'Planned each month with captions and hashtags, then iterated Meta creative with funnel data.'
    ],
    results: ['+25% traffic and +20% conversion', 'Launch trackers that cut turnaround by about 30%'],
    tools: ['Shopify', 'Meta Ads', 'Canva', 'Notion', 'UGC'],
    gallery: [
      { type: 'video', src: 'assets/work/beaubello/beaubello-reel.mp4', poster: 'assets/work/beaubello/reel-poster.jpg', caption: 'Launch content', note: 'A month of launch content in 30 seconds.' },
      { type: 'image', src: 'assets/work/beaubello/post-02.jpg', caption: 'Content pillars', note: 'Fabric, fit tech, gifting and lifestyle. Every post had to serve one pillar, and every week had one goal.' },
      { type: 'image', src: 'assets/work/beaubello/post-08.jpg', caption: 'Making fit tech tangible', note: 'A three-step carousel turned the EasyFit Quiz from a feature into a reason to buy.' },
      { type: 'image', src: 'assets/work/beaubello/post-19.jpg', caption: 'Collection launch', note: 'The Brera Collection, built to the brand guide: one bold orange, clean product, no clutter.' },
      { type: 'video', src: 'assets/work/beaubello/july-content-calendar.mp4', poster: 'assets/work/beaubello/july-poster.jpg', caption: 'Monthly calendar', note: 'A full month planned with captions, hashtags and posting days.' }
    ],
    links: [['Brand guide (PDF)', 'assets/work/beaubello/beaubello-brand-guide.pdf']]
  },
  {
    slug: 'wealthos',
    title: 'WealthOS',
    kicker: 'Product building · Fintech',
    client: 'Founder project · React Native app',
    year: '2026',
    role: 'Founder & builder',
    cover: 'assets/images/wealthos/brand-ui-concept.jpg',
    color: '#1f8a5b',
    summary: 'A personal finance app that reads like a calm morning paper. I built it in React Native with Claude and Codex, and it’s in beta with 20 users.',
    metrics: [['20', 'live beta users'], ['React Native', 'built with Claude and Codex']],
    challenge: 'Money apps show every number at once. People need to know what changed, why it matters and what to do next.',
    approach: [
      'Designed the Morning Edition: a short daily briefing instead of a dashboard.',
      'Built components, state and animations in React Native using Claude and Codex.',
      'Wrote all in-app messaging around clarity over alarm.'
    ],
    results: ['In beta with 20 live users'],
    tools: ['React Native', 'Claude Code', 'Codex', 'Figma'],
    gallery: [
      { type: 'image', src: 'assets/images/wealthos/brand-ui-concept.jpg', caption: 'Brand and UI concept', note: 'A morning paper, not a dashboard: one headline, a few signals, one next step.' },
      { type: 'image', src: 'assets/images/wealthos/wealthos-brand-showcase.jpg', caption: 'Identity system', note: 'Evergreen for healthy momentum; paper and ink to keep money calm.' }
    ],
    links: [['Try the live prototype', 'https://kurpeetologist-svg.github.io/wealthos/'], ['Full case study', 'wealthos.html']]
  },
];
