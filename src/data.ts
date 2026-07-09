export interface Project {
  id: string;
  brand: string;
  title: string;
  role: string;
  challenge: string;
  insight: string;
  strategy: string;
  planningScope: string;
  impact: string;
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
  description: string;
  outcome: string;
  images: string[];
}

export const PORTFOLIO_DATA = {
  hero: {
    tagline: "HOME. I connect Business Objectives. Human Insight. Creative Ideas. Into campaigns people actually remember.",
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
      "Fast learner"
    ],
    philosophy: "I enjoy solving business problems more than creating advertisements. For me, every campaign starts with understanding people before creating communication. That's why planning naturally became my career.",
    process: [
      { step: "Discover", desc: "Understand market dynamics, brand challenges, and competitive landscapes." },
      { step: "Understand", desc: "Identify consumer tensions, psychological barriers, and behavioral insights." },
      { step: "Define", desc: "Formulate the core strategic challenge and campaign objectives clearly." },
      { step: "Strategize", desc: "Create the guiding communication foundation and creative propositions." },
      { step: "Execute", desc: "Deploy cross-channel plans, partnerships, and activation blueprints." },
      { step: "Optimize", desc: "Analyze real-time feedback, social listening, and optimize performance." }
    ]
  },
  whatIDo: [
    { title: "Consumer Research", desc: "Deep qualitative and quantitative analysis of audience habits, tensions, and emerging digital behaviors." },
    { title: "Communication Strategy", desc: "Crafting central creative concepts and message frameworks that resonate across customer touchpoints." },
    { title: "Campaign Planning", desc: "Architecting end-to-end, multi-channel integrated marketing plans from briefing to launch." },
    { title: "Content Strategy", desc: "Developing persistent content pillars, social calendars, and copy direction for digital resonance." },
    { title: "Brand Activation", desc: "Designing high-touch offline experiences, workshops, pop-up events, and experimental setups." },
    { title: "Digital Campaign", desc: "Structuring programmatic, performance-oriented, and highly targeted digital activation funnel models." },
    { title: "Performance Optimization", desc: "Monitoring traffic, CTRs, engagement metrics, and iterating on media distribution tactics." },
    { title: "Partnership Strategy", desc: "Brokering value-aligned co-branding agreements with globally recognized artists and labels." },
    { title: "Community Growth", desc: "Fostering brand loyalty circles through interactive threads, challenges, and user-generated content." },
    { title: "Integrated Marketing", desc: "Synchronizing retail, PR, digital, and content teams around a single powerful brand direction." }
  ],
  selectedWork: [
    {
      id: "viet-thuong-music",
      brand: "Việt Thương Music",
      title: "Việt Thương Music Rebranding",
      role: "Marketing Executive",
      challenge: "How can Việt Thương Music modernize its brand image while maintaining its heritage as the oldest musical instrument distributor in Vietnam, and appeal to a younger, digital-native demographic of aspiring musicians?",
      insight: "Today's musicians don't just buy instruments; they buy into a creative lifestyle and a supportive artistic ecosystem where they can learn, perform, and connect with other creators.",
      strategy: "Built the communication foundation focusing on emotional storytelling, local talent collaborations, and interactive experience centers.",
      planningScope: "Rebranding communication planning, digital content strategy, and launch event execution.",
      impact: "6M+ Monthly Social Views, Steinway, Fender, Casio, Kawai partnership activation.",
      logos: ["Steinway", "Fender", "Casio", "Kawai", "Roland", "Taylor"],
      images: {
        hero: "Campaign Key Visual",
        events: ["Event Photo 1", "Workshop Photo 2"],
        socials: ["Social Feed Post 1", "Social Feed Post 2", "Social Feed Post 3"]
      }
    },
    {
      id: "loreal",
      brand: "L'Oréal",
      title: "L'ORÉAL GROUP Digital Acceleration",
      role: "Brand Activation Planner",
      challenge: "How can L'Oréal increase its active connection with younger skincare and beauty enthusiasts in a highly fragmented digital ecosystem?",
      insight: "Consumers crave authentic, scientific verification of skincare efficacy alongside relatable daily routines rather than just high-polished commercial beauty ads.",
      strategy: "Developed 'Skin Science' interactive campaigns and micro-influencer product advocacy trials.",
      planningScope: "Integrated digital campaign planning, influencer strategy, and pop-up experience mapping.",
      impact: "Double-digit growth in digital engagement, established new community benchmark.",
      logos: ["L'Oréal Paris", "La Roche-Posay", "CeraVe", "Vichy"],
      images: {
        hero: "15th Anniversary Key Visual",
        events: ["Brand SOV Ranking"],
        socials: []
      }
    },
    {
      id: "vinamilk",
      brand: "Vinamilk FM100%",
      title: "VINAMILK FM100% Launch Campaign",
      role: "Integrated Marketing Planner",
      challenge: "Introduce Vinamilk FM100% fresh milk to health-conscious urban consumers in a highly competitive FMCG market.",
      insight: "Modern parents and young professionals seek clean-label transparency and nutrient integrity that fits seamlessly into their high-speed morning routines.",
      strategy: "Positioned the product around '100% Raw Freshness' via sensory activation and direct consumer trial touchpoints.",
      planningScope: "Product positioning strategy, sampling activation layout, and offline-to-online communication strategy.",
      impact: "High awareness rates, driving retail penetration across tier-1 cities.",
      logos: ["Vinamilk", "FM100% Brand"],
      images: {
        hero: "Fresh Milk Launch KV",
        events: ["Farming Sensory Booth", "Parenting Nutrition Forum"],
        socials: ["Breakfast Pair Routine", "100% Organic Trace Post", "Farm-to-Table Reel Snippet"]
      }
    },
   
  ] as Project[],
  freelanceProjects: [
    {
      id: "koichi-studio",
      title: "KOICHI STUDIO",
      description: "Launch Koichi Studio - a modern photography space. Formulated brand tone, launching strategy, and social content concepts to build credibility.",
      outcome: "Established Koichi Studio's initial social presence, yielding 25+ booked sessions within the first month.",
      images: ["Studio Space Layout", "Behind The Scenes", "Launch Promo Asset"]
    },
    {
      id: "nha-tot",
      title: "NHÀ TỐT",
      description: "Position Nhà Tốt as more than a property platform. Developed a strategic angle highlighting home-seeking journeys and consumer aspirations.",
      outcome: "8 social assets • 400K+ Reach • 15% improvement in click-through-rate for property listings.",
      images: ["Property Buying Guide", "Interactive Quiz Feed", "Consumer Story Banner"]
    },
    {
      id: "cho-tot",
      title: "CHỢ TỐT",
      description: "Develop a communication approach for Chợ Tốt's first activation on Threads. Built organic conversational starters about thrifting and vintage trends.",
      outcome: "800K+ Reach • 12K+ organic interactions • Top 3 trending retail brand accounts on local Threads.",
      images: ["Threads Starter Post", "Vintage Thrifting Carousel", "Audience Response Board"]
    },
    {
      id: "acnes-rohto",
      title: "ACNES & ROHTO",
      description: "Increase authentic product conversations on social channels. Recruited and trained micro-nano influencers to share real, unfiltered recovery stories.",
      outcome: "85% positive sentiment rate • 1.2M+ combined impressions • 2.4x increase in product reviews.",
      images: ["Real Skin Recovery Diary", "Product Trial Highlight", "Q&A with Skincare Expert"]
    }
  ] as FreelanceProject[],
  impactNumbers: [
    { id: "campaigns", count: "10+", label: "Integrated Campaigns" },
    { id: "brands", count: "26+", label: "Global Brands" },
    { id: "views", count: "6M+", label: "Monthly Views" },
    { id: "artists", count: "800+", label: "Artist Database" },
    { id: "guests", count: "300+", label: "Event Guests" },
    { id: "revenue", count: "112.5%", label: "Revenue Achievement" },
    { id: "earned", count: "$21.8K", label: "Earned Media Value" }
  ],
  skillsAndTools: {
    strategic: ["Consumer Research", "Communication Planning", "Brand Strategy", "Data Analysis", "Insight Mining", "Competitor Audit"],
    marketing: ["Meta Business Suite", "Google Analytics 4", "SEO/SEM", "Threads & TikTok Content", "PR Strategy", "KOLs/KOCs Recruitment"],
    creative: ["Canva", "Adobe Photoshop", "Illustrator", "Figma", "Video Storyboarding", "Copywriting"],
    ai: ["ChatGPT Plus", "Microsoft Copilot", "Midjourney", "Claude Pro", "Gemini Advanced"]
  }
};
