export interface Project {
  id: string;
  brand: string;
  title: string;
  role: string;
  challenge: string;
  insight: string;
  strategy: string;
  planningScope: string;
  impact: { count: string; label: string }[];
  logos?: string[];
  images: {
    hero: string;
    events: string[];
    socials: string[];
  };
}

export interface FreelanceProject {
  id: string;
  title: string;
  challenge?: string;
  role?: string;
  description: string;
  outcome: string;
  link?: string;
  linkLabel?: string;
  images: string[];
}

export const PORTFOLIO_DATA = {
  hero: {
    tagline:
      "HOME. I connect Business Objectives. Human Insight. Creative Ideas. Into campaigns people actually remember.",
    cta: "View My Work ↓",
    portraitLabel: "Insert Professional Portrait",
  },
  whoIAm: {
    title: "Planner who turns Consumer Behaviour into Business Growth. ↓",
    attributes: [
      "Curious",
      "Structured",
      "Commercial-minded",
      "Insight-driven",
      "Fast learner",
    ],
    philosophy:
      "I enjoy solving business problems more than creating advertisements. For me, every campaign starts with understanding people before creating communication. That's why planning naturally became my career.",
    process: [
      {
        step: "Discover",
        desc: "Understand market dynamics, brand challenges, and competitive landscapes.",
      },
      {
        step: "Understand",
        desc: "Identify consumer tensions, psychological barriers, and behavioral insights.",
      },
      {
        step: "Define",
        desc: "Formulate the core strategic challenge and campaign objectives clearly.",
      },
      {
        step: "Strategize",
        desc: "Create the guiding communication foundation and creative propositions.",
      },
      {
        step: "Execute",
        desc: "Deploy cross-channel plans, partnerships, and activation blueprints.",
      },
      {
        step: "Optimize",
        desc: "Analyze real-time feedback, social listening, and optimize performance.",
      },
    ],
  },
  whatIDo: [
    {
      title: "Consumer Research",
      desc: "Deep qualitative and quantitative analysis of audience habits, tensions, and emerging digital behaviors.",
    },
    {
      title: "Communication Strategy",
      desc: "Crafting central creative concepts and message frameworks that resonate across customer touchpoints.",
    },
    {
      title: "Campaign Planning",
      desc: "Architecting end-to-end, multi-channel integrated marketing plans from briefing to launch.",
    },
    {
      title: "Content Strategy",
      desc: "Developing persistent content pillars, social calendars, and copy direction for digital resonance.",
    },
    {
      title: "Brand Activation",
      desc: "Designing high-touch offline experiences, workshops, pop-up events, and experimental setups.",
    },
    {
      title: "Digital Campaign",
      desc: "Structuring programmatic, performance-oriented, and highly targeted digital activation funnel models.",
    },
    {
      title: "Performance Optimization",
      desc: "Monitoring traffic, CTRs, engagement metrics, and iterating on media distribution tactics.",
    },
    {
      title: "Partnership Strategy",
      desc: "Brokering value-aligned co-branding agreements with globally recognized artists and labels.",
    },
    {
      title: "Community Growth",
      desc: "Fostering brand loyalty circles through interactive threads, challenges, and user-generated content.",
    },
    {
      title: "Integrated Marketing",
      desc: "Synchronizing retail, PR, digital, and content teams around a single powerful brand direction.",
    },
  ],
  selectedWork: [
    {
      id: "viet-thuong-music",
      brand: "Việt Thương Music",
      title: "Việt Thương Music Rebranding",
      role: "Marketing Executive",
      challenge:
        "How can Việt Thương Music modernize its brand image while preserving the trust and legacy built over nearly 30 years?",
      insight:
        "Today's musicians don't just buy instruments—they seek inspiration, self-expression and a brand that grows with their creative journey.",
      strategy:
        "Built the communication foundation for the brand repositioning by aligning social content, integrated campaigns and brand experiences under one consistent narrative—transforming Việt Thương Music from a music retailer into a destination for music lovers.",
      planningScope: `Rebranding communication planning
Social content strategy
Integrated campaign planning
Event & partnership coordination
Performance marketing optimization`,
      impact: [
        { count: "6M+", label: "Monthly Social Views" },
        { count: "15+", label: "Marketing Events Executed" },
        { count: "30+", label: "Artists & KOLs Coordinated" },
        { count: "112.5%", label: "Sales Target Achieved (Year-End Campaign)" },
      ],
      logos: ["Steinway", "Fender", "Casio", "Kawai", "Roland", "Taylor"],
      images: {
        hero: "Campaign Key Visual",
        events: ["Event Photo 1", "Workshop Photo 2"],
        socials: [
          "Social Feed Post 1",
          "Social Feed Post 2",
          "Social Feed Post 3",
        ],
      },
    },
    {
      id: "loreal",
      brand: "L'Oréal",
      title: "Beauty For A Better Life – 15th Anniversary",
      role: "Corporate Communications Executive",
      challenge:
        "How can we celebrate 15 years of Beauty For A Better Life in a way that attracts VIP stakeholders, generates media attention, and reinforces L'Oréal's long-term commitment to women's empowerment?",
      insight:
        "An anniversary alone isn't compelling enough. People connect more deeply with real stories of achievement and transformation than with a corporate milestone.",
      strategy:
        "Designed an integrated anniversary experience by combining the 15-year celebration with the Color of Life Trophy 2024, transforming the event into a platform that honored real success stories while increasing its appeal to media, partners and key stakeholders.",
      planningScope: `Event & communication planning
Guest & stakeholder engagement
PR & media relations
Partnership coordination
Event execution & reporting`,
      impact: [
        { count: "200+", label: "Guests attended" },
        { count: "150+", label: "BFBL Students" },
        { count: "20+", label: "Media Partners" },
        { count: "€25K+", label: "Earned Media Value" },
        { count: "50K+", label: "Campaign Reach" },
      ],
      logos: ["L'Oréal Paris", "La Roche-Posay", "CeraVe", "Vichy"],
      images: {
        hero: "15th Anniversary Event",
        events: ["L'Oréal Beauty For A Better Life 15th Anniversary"],
        socials: [],
      },
    },
    {
      id: "vinamilk",
      brand: "Vinamilk FM100%",
      title: "Packaging Launch Campaign",
      role: "Planning Executive | POPS Worldwide",
      challenge:
        "How can Vinamilk introduce its new packaging without disrupting consumers' trust in the product?",
      insight:
        "Parents seek reassurance when familiar products change, while children are naturally drawn to fresh and visually engaging experiences.",
      strategy:
        'Position the packaging redesign as a positive brand experience by partnering with trusted family creators to spark authentic conversations and reinforce the message: "Fresh Look, Same Trusted Freshness."',
      planningScope: `Consumer & competitor research
Creator evaluation framework
KOL planning & selection
Communication planning
Content direction`,
      impact: [
        { count: "6M+", label: "Campaign Views" },
        { count: "17K+", label: "Conversations" },
        { count: "80%", label: "Positive Sentiment" },
        { count: "4×", label: "KPI on packaging discussions" },
        { count: "10×", label: "Benchmark on product introduction" },
      ],
      logos: ["Vinamilk", "FM100% Brand"],
      images: {
        hero: "Campaign Content Direction",
        events: [],
        socials: [],
      },
    },
  ] as Project[],
  freelanceProjects: [
    {
      id: "koichi-studio",
      title: "KOICHI STUDIO",
      challenge:
        "Launch Koichi Studio and introduce it as one of Ho Chi Minh City's first dedicated art toy studios.",
      role: "Social Strategy, Content Planning, Copywriting & Creative Production.",
      description:
        "Built a social-first content strategy across TikTok, Instagram and Facebook, combining educational storytelling, behind-the-scenes content and creator-style videos to drive discovery before launch.",
      outcome:
        "Built early awareness and positioned Koichi Studio as a top-of-mind destination for art toy enthusiasts in Ho Chi Minh City",
      link: "https://www.instagram.com/koichistudio?igsh=czVuMWF5MWFhNjl0",
      linkLabel: "View on Instagram",
      images: ["Studio Launch BTS", "Target Audience & Channel Strategy"],
    },
    {
      id: "nha-tot",
      title: "NHÀ TỐT",
      challenge:
        "Position Nhà Tốt as more than a property platform—becoming the neighborhood expert users can trust.",
      role: "Content Strategy, Scriptwriting & Video Production.",
      description:
        "Turned trending property news into fast, relatable social content while reinforcing Nhà Tốt's practical, community-first brand voice.",
      outcome: "1M+ Reach • 300+ Discussions",
      link: "https://www.facebook.com/share/r/1G8unYrp6y/?mibextid=wwXIfr",
      linkLabel: "View on Facebook",
      images: ["Gen Z Property Content", "Social Guidelines"],
    },
    // {
    //   id: "cho-tot",
    //   title: "CHỢ TỐT",
    //   challenge:
    //     "Develop a communication approach for Chợ Tốt's first activation on Threads.",
    //   role: "Community Content Strategy & Seeding Framework.",
    //   description:
    //     "Researched platform behavior, built conversation frameworks, defined content angles and visual directions to create native, engagement-driven discussions.",
    //   outcome: "800K+ Reach • 2,000+ Community Discussions",
    //   images: [
    //     "Threads Starter Post",
    //     "Vintage Thrifting Carousel",
    //     "Audience Response Board",
    //   ],
    // },
    {
      id: "acnes-rohto",
      title: "ACNES & ROHTO",
      role: " Community Content Planning & Copywriting",
      description:
        " Increase authentic product conversations across beauty communities on Threads.",
      outcome:
        " Planned conversation angles based on platform behavior and audience interests, then developed native Threads content that encouraged authentic discussions while staying aligned with each brand’s voice.",
      images: ["Threads Content Product"],
    },
  ] as FreelanceProject[],
  impactNumbers: [
    { id: "campaigns", count: "10+", label: "Integrated Campaigns Delivered" },
    { id: "brands", count: "26+", label: "Global Brands Managed" },
    { id: "views", count: "6M+", label: "Monthly Content Views" },
    { id: "artists", count: "800+", label: "Artists & KOL Database Managed" },
    { id: "guests", count: "300+", label: "Guests at CSR Event" },
    { id: "revenue", count: "112.5%", label: "Revenue Target Achieved" },
    { id: "earned", count: "21.8K€", label: "Earned Media Value" },
  ],
  skillsAndTools: {
    coreSkills: [
      "Campaign Planning",
      "Communication Strategy",
      "Consumer Insights",
      "Market Research",
      "Performance Analysis",
      "Stakeholder Management",
    ],
    tools: [
      "Meta Ads Manager",
      "Google Analytics",
      "Canva",
      "Adobe Photoshop",
      "Premiere Pro",
      "ChatGPT",
      "Claude",
      "Google AI Studio",
    ],
  },
};
