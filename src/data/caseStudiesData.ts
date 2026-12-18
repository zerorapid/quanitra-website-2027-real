export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  encodedSlug?: string;
  coverImage: string;
  brandBadge: string;
  authorPhoto: string;
  gallery: string[];
  youtubeId?: string;
  videoThumbnail?: string;
  stats: CaseStudyStat[];
  title: string;
  company: string;
  services: string;
  industry: string;
  website?: string;
  year: string;
  overview: string;
  authorName: string;
  authorRole: string;
  quote: string;
  bodyLines: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    "slug": "how-urban-threads-turned-a-single-boutique-into-a-2-8m-online-fashion-brand",
    "coverImage": "/media/FtnrqXJBMfpFNSvUVx7UK3lg.png",
    "brandBadge": "/media/EjGjQxtLR2u9oyYtz7cx6XxN9Ro.png",
    "authorPhoto": "/media/q7oRTpvESIXmncXe13zu8hqGc.jpg",
    "gallery": [
      "/media/T1QQ3sqfQfaRnwOI8gX0rTHQ67w.jpg",
      "/media/a138g4LslzfXIvqPbIMZaNge38.jpg",
      "/media/ZZaT3751kE2mDZ5qf9MWe7TuwpI.jpg",
      "/media/mnkdVqHMt9zDXgseN0Jbu8SLI.jpg"
    ],
    "stats": [
      {
        "value": "$2.8M",
        "label": "Online sales in the first year"
      },
      {
        "value": "120K",
        "label": "Instagram followers gained in 10 months"
      }
    ],
    "title": "How Urban Threads turned a single boutique into a $2.8M online fashion brand",
    "company": "Urban Threads",
    "services": "Market Research · Branding · E-commerce Setup · Digital Marketing · Growth Strategy",
    "industry": "Fashion Retail",
    "website": "urbantreads.com",
    "year": "2025",
    "overview": "Urban Threads began as a single boutique in a busy downtown street, offering trendy clothes to a loyal local crowd. Their challenge? They had no online presence, no scalable growth plan, and were losing customers to bigger brands that dominated social media and e-commerce. They came to us with one question: “How do we compete with the big guys?”",
    "authorName": "Dorian Levesque",
    "authorRole": "FOUNDER OF URBAN THREADS",
    "quote": "\"We always dreamed of scaling, but the truth is we didn’t know how to compete online. With the team’s help, we went from a single store to being a real brand people talk about — and we did it faster than we thought possible. It feels like we’ve jumped five years ahead.\"",
    "bodyLines": [
      "The challenges",
      "Expanding a boutique into a national fashion brand wasn’t going to be easy. Some of the major challenges included:",
      "Lack of online presence: They had no website, no online sales channel, and no social media strategy.",
      "Dependency on foot traffic: 100% of revenue came from walk-ins, which made scaling impossible.",
      "Weak brand identity: While customers loved their products, their brand looked inconsistent and unprofessional.",
      "Operational gaps: No systems for handling inventory or managing sales beyond the physical store.",
      "The founders were motivated but overwhelmed, unsure of where to even begin.",
      "Our approach",
      "We structured our work with Urban Threads into four key phases:",
      "Phase 1: Market research & audience analysis",
      "We analyzed industry trends, competitor strategies, and customer behavior to identify the sweet spot for Urban Threads. We discovered that their unique strength lay in affordable “fast-trendy” pieces — items that customers could wear to both casual and semi-formal events.",
      "Phase 2: Brand refresh",
      "We developed a cohesive brand identity with a new logo, color scheme, and voice that appealed to their target demographic (18–30-year-olds). This made Urban Threads look polished, professional, and trustworthy — essential for gaining traction online.",
      "Phase 3: Digital transformation",
      "We built a fully functional e-commerce website optimized for mobile, with secure payment integration and an easy shopping experience. Simultaneously, we launched their social media presence, with content that balanced lifestyle storytelling and product showcases.",
      "Phase 4: Growth strategy",
      "To accelerate growth, we designed targeted ad campaigns on Instagram and TikTok, collaborating with micro-influencers who matched the brand’s vibe. We also set up a loyalty program to increase repeat purchases and an inventory management system to prevent stockouts.",
      "The results",
      "The transformation was dramatic:",
      "$2.8M in online sales in the first year (from zero baseline).",
      "120K Instagram followers gained in 10 months.",
      "45% increase in repeat customers thanks to loyalty rewards.",
      "Expansion from 1 store to 6 stores across three cities in 3 years.",
      "Featured in two national fashion magazines as a rising brand.",
      "Urban Threads went from a boutique with local buzz to a recognized fashion retailer competing with much larger players.",
      "Lessons learned",
      "Brand consistency matters: Customers are more likely to trust and buy from a brand that looks and feels professional.",
      "Social media is a sales engine: Platforms like TikTok and Instagram aren’t just for likes — they drive measurable revenue.",
      "Systems create scale: Without inventory management and digital infrastructure, growth would have collapsed under its own weight.",
      "Small businesses can compete with giants if they play to their strengths and embrace digital tools.",
      "Key takeaways",
      "Urban Threads is proof that even a small boutique can grow into a multimillion-dollar brand with the right strategy. With clear positioning, a modern digital presence, and scalable systems, they not only survived in a competitive market but thrived."
    ]
  },
  {
    "slug": "how-lumora-home-turned-a-smart-lamp-into-a-10m-bestseller-in-two-years",
    "coverImage": "/media/td1PK5bFZ6oULuA3kgnAfTNI4ys.jpg",
    "brandBadge": "/media/m1axIsVqiU6k1UipktfEOvxSqvs.png",
    "authorPhoto": "/media/FhRVy1j5gXC3WEKAUVdic3Xo4.jpg",
    "gallery": [
      "/media/Fmu0GfEfDwTWEpAekxTg32da2sU.png",
      "/media/V4AqyCY8P5FUyV59l6On6GucjI0.png",
      "/media/qpoHJUrNpiCrkHAuKwSdxvDQ.png",
      "/media/fYYyssAS6LBQeWABKiNNN36kd4.png"
    ],
    "stats": [
      {
        "value": "$10M+",
        "label": "In revenue within 24 months"
      },
      {
        "value": "200,000+",
        "label": "Units sold globally"
      }
    ],
    "title": "How Lumora Home turned a smart lamp into a $10M bestseller in two years",
    "company": "Lumora Home",
    "services": "Product Launch Strategy · Branding & Positioning · Retail Partnerships · Pricing Strategy · Digital Marketing",
    "industry": "Consumer Technology",
    "website": "lumora.com",
    "year": "2024",
    "overview": "Lumora Home, a young tech company, had developed a smart lamp with voice control, mood lighting, and wireless charging. While the product was sleek and innovative, the founders struggled to figure out how to break into the crowded consumer electronics market. They came to us looking for a way to go beyond being just “another gadget” and build a recognizable, trusted lifestyle brand.",
    "authorName": "Malik Rowan",
    "authorRole": "CO-FOUNDER & CEO",
    "quote": "\"We had the product, but not the playbook. The team gave us direction, strategy, and the confidence to aim higher. Seeing our lamp on the shelves of stores we grew up shopping in was surreal. Now we’re not just a product — we’re a brand people love.\"",
    "bodyLines": [
      "The challenges",
      "Overcrowded market: Competing against giants like Philips and Xiaomi meant Lumora risked getting lost.",
      "Weak brand story: Their marketing focused on technical specs, not lifestyle appeal.",
      "Retail entry barriers: Big retailers were hesitant to stock a small startup brand.",
      "Unclear pricing: The lamp was priced too high for mass adoption, but too low for premium positioning.",
      "Our approach",
      "We built a structured go-to-market plan that combined brand storytelling, retail partnerships, and targeted marketing.",
      "Phase 1: Shaping the brand",
      "We reframed Lumora from “a smart lamp” into “the lamp that adapts to your life”. Campaign visuals showed everyday moments: reading, late-night work, cozy dinners — all enhanced by the product.",
      "Phase 2: Strategic pricing",
      "We introduced three product versions:",
      "A base model for entry-level customers",
      "A mid-tier model with wireless charging",
      "A premium model with advanced voice integration",
      "This tiered strategy broadened their market without diluting the brand.",
      "Phase 3: Retail partnerships",
      "We secured distribution deals with three major home & electronics chains, plus Amazon exclusives for early adopters.",
      "Phase 4: Digital marketing push",
      "We launched influencer collaborations, lifestyle ads, and user-generated content campaigns. Customers were encouraged to share “#MyLumoraMoments” — building organic buzz.",
      "The results",
      "The transformation was dramatic:",
      "$10M+ in revenue within 24 months",
      "200,000+ units sold globally",
      "Partnerships with 5 major retailers secured within the first year",
      "Named one of the Top 10 Smart Home Products of the Year by a leading tech magazine",
      "Customer satisfaction rate at 92% based on post-purchase surveys",
      "Testimonial",
      "\"We had the product, but not the playbook. The team gave us direction, strategy, and the confidence to aim higher. Seeing our lamp on the shelves of stores we grew up shopping in was surreal. Now we’re not just a product — we’re a brand people love.\"",
      "— Malik Rowan, Co-founder & CEO, Lumora Home",
      "Lessons learned",
      "Specs don’t sell, stories do: Customers care about how products fit into their lives, not just the tech behind them.",
      "Tiered pricing opens doors: Multiple versions capture different market segments without alienating anyone.",
      "Retail validation matters: Being on store shelves signals trust and drives adoption faster than online-only launches.",
      "Key takeaways",
      "Lumora Home’s journey proves that physical tech products need more than innovation to succeed — they need a brand story, strategic pricing, and retail trust. By shifting their positioning and pushing the right partnerships, they turned a smart lamp into a lifestyle icon"
    ]
  },
  {
    "slug": "how-skyline-developments-grew-from-a-small-builder-into-a-50m-property-brand",
    "coverImage": "/media/Nug7vX3dQXnM9KG8dJtm6PfE8.jpg",
    "brandBadge": "/media/rnn1j9t1MHCpruUgw22tTJXKfxM.png",
    "authorPhoto": "/media/2iHfHa3UKFUZGf2DDvlt0xiv6CI.jpg",
    "gallery": [
      "/media/V6fIQpHxHy9TAXgD7aASrP5WJd4.png",
      "/media/5lzr0p6sW0aNLtfmbPgZcqNbto.png"
    ],
    "stats": [
      {
        "value": "$20M",
        "label": "Secured in financing within 8 months."
      },
      {
        "value": "300%",
        "label": "Increase in buyer inquiries"
      }
    ],
    "title": "How Skyline Developments grew from a small builder into a $50M property brand",
    "company": "Skyline Developments",
    "services": "Market Research · Business Planning · Financial Structuring · Marketing Strategy",
    "industry": "Real Estate",
    "website": "skylinerealestate.com",
    "year": "2025",
    "overview": "Skyline Developments started as a family-run construction firm building small residential projects. They wanted to expand into larger commercial real estate, but lacked the branding, financial planning, and market strategy to position themselves as a serious player. That’s where we stepped in.",
    "authorName": "Ronan Velez",
    "authorRole": "CEO OF SKYLINE DEVELOPMENTS",
    "quote": "\"We always dreamed of playing in the big league, but we didn’t know how to get there. The team gave us the plan, the structure, and the confidence to take that leap. Now Skyline is not just a builder — we’re a brand people trust.\"",
    "bodyLines": [
      "The challenges they faced",
      "No strong brand identity to attract investors or buyers.",
      "Limited experience in structuring large-scale projects.",
      "Marketing was outdated and relied on word-of-mouth.",
      "Struggled to secure financing for expansion.",
      "Our approach",
      "We carried out detailed market research to identify the most profitable property segments. Next, we built a scalable business plan and financial structure that appealed to banks and investors. We rebranded Skyline with a modern, professional identity and launched digital marketing campaigns that showcased their projects in the best light. To support growth, we developed sales playbooks and introduced a CRM system for lead management.",
      "The results",
      "The transformation was dramatic:",
      "Secured $20M in financing within the first 8 months.",
      "Completed 3 large-scale developments worth over $50M in 2 years.",
      "Increased buyer inquiries by 300% through digital campaigns.",
      "Expanded from 12 employees → 60 employees in under 3 years.",
      "Recognized as a top 10 regional developer in industry rankings.",
      "Testimonial",
      "\"We always dreamed of playing in the big league, but we didn’t know how to get there. The team gave us the plan, the structure, and the confidence to take that leap. Now Skyline is not just a builder — we’re a brand people trust.\"",
      "— Ronan Velez, CEO of Skyline Developments",
      "Key takeaways",
      "Branding and financial planning are game-changers in real estate.",
      "Professional systems and processes create trust with investors.",
      "A strong marketing push can dramatically increase buyer confidence."
    ]
  },
  {
    "slug": "how-brew-bean-café-transformed-from-a-hidden-gem-into-a-local-hotspot",
    "encodedSlug": "how-brew-bean-caf%C3%A9-transformed-from-a-hidden-gem-into-a-local-hotspot",
    "coverImage": "/media/dWf5jMFQDhrYQkd9WwmPgA7ZVhc.png",
    "brandBadge": "/media/KSpYpcpEp0ABo7ewcjUU5gcWu2U.svg",
    "authorPhoto": "/media/aXxSTql4LeSzsv3ayZ9Upm2DSo.jpg",
    "gallery": [
      "/media/Yn49YfPhynEwkenwrRxwvHmJX8.png",
      "/media/ADU687sRAkOxADxALSiF3R3Usk.png"
    ],
    "stats": [
      {
        "value": "$250k → $480k",
        "label": "Revenue jumped in one year."
      },
      {
        "value": "70%",
        "label": "Foot traffic growth"
      }
    ],
    "title": "How Brew & Bean Café transformed from a hidden gem into a local hotspot",
    "company": "Brew & Bean Café",
    "services": "Brand Strategy · Website & Digital Setup · Local Marketing · SEO & Social Media",
    "industry": "Restaurant",
    "year": "2023",
    "overview": "Brew & Bean Café was a small independent coffee shop tucked into a quiet corner of the city. Their coffee was excellent, their team passionate, and their space inviting — yet sales flatlined at around $250k per year. The problem? Not enough people knew about them. They needed to attract more customers, improve their visibility, and turn occasional visitors into loyal regulars. We partnered with them for a year-long transformation, focusing on brand identity, digital presence, customer experience, and smart local marketing.",
    "authorName": "Callum Rhodes",
    "authorRole": "FOUNDER OF BREW & BEAN CAFÉ",
    "quote": "\"Before working with the team, we thought great coffee was enough. They showed us how to tell our story, connect with people, and grow smart without burning money. Now, every day feels like a good day at the café.\"",
    "bodyLines": [
      "The challenges they faced",
      "1. Low visibility",
      "Hidden on a side street, the café wasn’t benefiting from heavy foot traffic.",
      "2. Zero digital presence",
      "They had no website, no active social media, and weren’t showing up on Google searches.",
      "3. Small marketing budget",
      "Like many small businesses, they couldn’t afford expensive ads or flashy campaigns.",
      "4. Operational inefficiencies",
      "Orders were slow, upselling wasn’t happening, and data about sales trends was nonexistent.",
      "Our step-by-step approach",
      "Step 1: Clarifying the brand story",
      "We worked with the owners to define what made them different — a focus on storytelling around “community and comfort.” This became the anchor for all their marketing.",
      "Step 2: Building an online presence",
      "Created a simple but attractive website with menu, story, and online ordering.",
      "Set up and optimized their Google My Business profile, so people could find them easily.",
      "Launched social media accounts with content themes: barista stories, customer shout-outs, and brewing tips.",
      "Step 3: Low-cost local marketing campaigns",
      "Introduced loyalty cards (buy 9 coffees, get the 10th free).",
      "Partnered with nearby gyms and offices to give their members discounts.",
      "Ran “Student Happy Hours” with affordable prices between 3–5 pm.",
      "Step 4: Improving customer experience",
      "Introduced a basic POS system to speed up service and track sales.",
      "Trained staff in upselling techniques (“Would you like a croissant with your latte?”).",
      "Made small layout changes for better seating flow and comfort.",
      "Step 5: Tracking progress and adjusting",
      "Every month, we reviewed sales data and feedback. Campaigns that worked got doubled down; those that didn’t were replaced with fresh ideas.",
      "The results",
      "Revenue growth",
      "Annual revenue rose from $250k → $480k in just 12 months.",
      "Average order value increased by 22% thanks to upselling.",
      "Customer base",
      "Foot traffic grew by 70% after local campaigns.",
      "1,200+ loyalty cards issued within 8 months.",
      "Online reviews grew from 12 to 230 five-star ratings.",
      "Digital presence",
      "Website brought in 300+ online orders/month.",
      "Instagram following grew from 0 to 4,500+ followers, with consistent engagement.",
      "Client testimonial",
      "\"Before working with the team, we honestly thought success meant just ‘making good coffee.’ Turns out, there’s a lot more to it. They showed us how to tell our story, connect with people, and grow smart without huge spending. Now we’re busy every day, and I even get recognized as ‘the coffee guy’ around town. Best feeling ever!\"",
      "— Callum Rhodes, Founder of Brew & Bean Café",
      "Key takeaways",
      "You don’t need a huge budget — you need a smart plan.",
      "Community-focused campaigns create stronger loyalty than big ads.",
      "Simple digital presence can double visibility for small businesses."
    ]
  }
];
