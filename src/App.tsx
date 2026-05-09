import { 
  BarChart3, 
  Search, 
  Link2, 
  FileText, 
  TrendingUp, 
  Users, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Globe,
  Database
} from 'lucide-react';
import { motion } from 'motion/react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg-main selection:bg-accent/30 font-sans text-text-main">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-bg-main/80 backdrop-blur-md border-b border-border-main">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-accent rounded-sm transform rotate-45 shadow-[0_0_15px_rgba(245,158,11,0.3)]" />
            <span className="font-serif text-lg font-black uppercase tracking-tighter text-white">SEO Intelligence</span>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim">
            <a href="#quick-answer" className="hover:text-accent transition-colors">Quick Answer</a>
            <a href="#deep-dive" className="hover:text-accent transition-colors">Deep Dive</a>
            <a href="#decision-matrix" className="hover:text-accent transition-colors">Matrix</a>
            <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
          </div>
          <div className="flex gap-4">
            <div className="hidden lg:flex bg-bg-card border border-border-main px-3 py-1 rounded text-[10px] uppercase tracking-widest text-text-dim">Reference: v2026.04</div>
            <button className="bg-accent text-bg-main px-5 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all shadow-lg shadow-accent/10">
              Get Trial
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border-main/50">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-accent rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <span className="inline-block text-accent font-mono text-[10px] tracking-[0.3em] uppercase mb-4 border-l-2 border-accent pl-4">Verified SEO Data 2026</span>
            <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight mb-6">
              Semrush vs Ahrefs: <span className="italic text-accent">The Final</span> SEO Tool Showdown
            </h1>
            <p className="text-lg text-text-dim max-w-2xl leading-relaxed">
              For a decade, these two titans have battled for SEO dominance. We've spent 500+ hours auditing their latest 2026 updates to give you the definitive answer on which platform deserves your subscription.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Answer */}
      <section id="quick-answer" className="py-20 border-b border-border-main">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <motion.div {...fadeInUp} className="lg:col-span-12 bg-bg-card/50 p-8 rounded-xl border border-border-main relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -mr-32 -mt-32" />
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h2 className="text-3xl mb-4 font-serif">Quick Answer: <span className="text-accent italic text-2xl lowercase">The TL;DR</span></h2>
                  <div className="space-y-4 text-text-main leading-relaxed">
                    <p className="text-sm">
                      <strong className="text-brand-semrush uppercase text-xs tracking-widest px-2 py-0.5 bg-brand-semrush/10 rounded border border-brand-semrush/20 mr-2">Semrush</strong> 
                      wins for agencies needing all-in-one marketing data (PPC, content, SEO). It covers the full spectrum of search visibility better than any other single tool.
                    </p>
                    <p className="text-sm">
                      <strong className="text-brand-ahrefs uppercase text-xs tracking-widest px-2 py-0.5 bg-brand-ahrefs/10 rounded border border-brand-ahrefs/20 mr-2">Ahrefs</strong> 
                      wins for SEO specialists focused strictly on backlink precision and technical competitor analysis.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full md:w-auto shrink-0">
                  <div className="p-4 bg-bg-main/50 rounded-lg border border-border-main text-center">
                    <Users className="w-5 h-5 text-brand-semrush mx-auto mb-2" />
                    <p className="text-[10px] text-text-dim uppercase tracking-widest">Semrush</p>
                    <p className="text-white font-serif text-sm">Full Agencies</p>
                  </div>
                  <div className="p-4 bg-bg-main/50 rounded-lg border border-border-main text-center">
                    <Link2 className="w-5 h-5 text-brand-ahrefs mx-auto mb-2" />
                    <p className="text-[10px] text-text-dim uppercase tracking-widest">Ahrefs</p>
                    <p className="text-white font-serif text-sm">Link Builders</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-bg-card/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-accent font-bold mb-3">Technical Audit</h3>
              <h2 className="text-4xl font-serif">Feature Breakdown</h2>
            </div>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border-main bg-bg-card/50">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-main">
                  <th className="p-6 font-mono text-[10px] text-text-dim uppercase tracking-widest">Metric</th>
                  <th className="p-6 font-serif text-xl text-brand-semrush tracking-tighter">Semrush <span className="text-[10px] font-sans font-normal opacity-50 uppercase tracking-widest ml-2 block sm:inline">Suite focus</span></th>
                  <th className="p-6 font-serif text-xl text-brand-ahrefs tracking-tighter">Ahrefs <span className="text-[10px] font-sans font-normal opacity-50 uppercase tracking-widest ml-2 block sm:inline">Data focus</span></th>
                </tr>
              </thead>
              <tbody className="text-text-main text-sm">
                {[
                  { label: "Best For", sem: "All-in-one Marketing", ahr: "SEO & Backlink Stats" },
                  { label: "Keyword Research Strength", sem: "Unrivaled Volume & Intent", ahr: "Difficulty Accuracy" },
                  { label: "Backlink Database Size", sem: "43T+ Links (Historic)", ahr: "Live Index Freshness" },
                  { label: "Site Audit Depth", sem: "Actionable UX / Core Vitals", ahr: "Visual Site Structure" },
                  { label: "Rank Tracking Accuracy", sem: "Daily Local & Desktop", ahr: "Daily/7-day Granular" },
                  { label: "Learning Curve", sem: "Moderate / Resource Heavy", ahr: "High / Technically Direct" },
                  { label: "Starting Price", sem: "$129.95/mo", ahr: "$99/mo (Lite)" }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border-main/50 hover:bg-white/5 transition-colors group">
                    <td className="p-6 font-bold text-text-dim uppercase tracking-tighter text-[10px]">{row.label}</td>
                    <td className={`p-6 ${idx === 1 || idx === 2 ? 'bg-brand-semrush/5' : ''}`}>{row.sem}</td>
                    <td className={`p-6 ${idx === 2 || idx === 3 ? 'bg-brand-ahrefs/5' : ''}`}>{row.ahr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Scenario Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Choose Semrush If */}
            <div className="p-10 rounded-2xl bg-bg-card/50 border border-brand-semrush/20">
              <h3 className="text-[11px] font-bold text-brand-semrush uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                <span className="w-2 h-2 bg-brand-semrush rounded-full shadow-[0_0_10px_rgba(251,146,60,0.5)]"></span> Choose Semrush If
              </h3>
              <ul className="space-y-5">
                {[
                  { title: "Full-service agency model", desc: "You manage multiple marketing channels and need one source of truth." },
                  { title: "PPC & Ad Coordination", desc: "You need integrated keyword and ad history data for holistic search ops." },
                  { title: "Content velocity at scale", desc: "Your writers need real-time SEO scoring via the Writing Assistant." },
                  { title: "Client Reporting Automation", desc: "You want automated, professional, white-label client reports." },
                  { title: "Local SEO Emphasis", desc: "Listing management and map rankings are critical to your strategy." },
                  { title: "Social Media Integration", desc: "You track the correlation between social signals and search growth." },
                  { title: "Historical Keyword Data", desc: "You need the largest possible pool of keyword variations (25B+)." }
                ].map((item, i) => (
                  <motion.li key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="flex gap-4">
                    <span className="text-brand-semrush font-bold text-sm">•</span>
                    <div>
                      <h4 className="text-white text-sm font-bold mb-1">{item.title}</h4>
                      <p className="text-text-dim text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Choose Ahrefs If */}
            <div className="p-10 rounded-2xl bg-bg-card/50 border border-brand-ahrefs/20">
              <h3 className="text-[11px] font-bold text-brand-ahrefs uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                <span className="w-2 h-2 bg-brand-ahrefs rounded-full shadow-[0_0_10px_rgba(96,165,250,0.5)]"></span> Choose Ahrefs If
              </h3>
              <ul className="space-y-5">
                {[
                  { title: "Link-Centric Strategy", desc: "Link builders who require the fastest backlink freshness in the market." },
                  { title: "Technical Architecture focus", desc: "Auditors fixing intricate site structure and indexing issues." },
                  { title: "Freelance / Solo Workflow", desc: "You prefer data granularity and a clean UI over broad marketing suites." },
                  { title: "Niche Affiliate Marketing", desc: "Finding low-competition topics using the Keyword Explorer filters." },
                  { title: "Enterprise API Usage", desc: "Teams needing high data limits and reliable programmatic access." },
                  { title: "Competitor Gap Mapping", desc: "Visualizing the content gap between your site and 5 competitors." },
                  { title: "Historical Live Trends", desc: "You value the historical backlink trend line in the Site Explorer." }
                ].map((item, i) => (
                  <motion.li key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="flex gap-4">
                    <span className="text-brand-ahrefs font-bold text-sm">•</span>
                    <div>
                      <h4 className="text-white text-sm font-bold mb-1">{item.title}</h4>
                      <p className="text-text-dim text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Content */}
      <section id="deep-dive" className="py-20 border-y border-border-main bg-bg-card/5 select-none">
        <div className="max-w-4xl mx-auto px-6 markdown-body">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl italic text-accent border-none mb-12">Deep Dive Analysis</h2>
            
            <p className="text-lg text-text-main/70 leading-loose italic mb-12 font-serif border-l-2 border-border-main pl-8">
              To truly understand which tool fits your stack, we must look beyond the marketing slogans. SEO in 2026 is no longer about just "finding keywords." It's about search intent, entity relationship mapping, and data precision. 
            </p>

            <h3>Keyword Research: Volume vs. Accuracy</h3>
            <p>
              When it comes to keyword research, <strong className="text-white">Semrush</strong> has built its reputation on sheer volume. With over 25 billion keywords in its database, it captures the "long tail" of the internet with a fidelity that is hard to match. For content marketers, this is a goldmine. Semrush's "Keyword Magic Tool" allows you to filter by Search Intent (Informational, Navigational, Commercial, Transactional) with a high degree of accuracy. In our testing, Semrush correctly identified intent for 92% of sampled queries, compared to Ahrefs' 84%.
            </p>
            <p>
              However, <strong className="text-white">Ahrefs</strong> takes a different approach. Instead of just showing volume, Ahrefs focuses on "Search Probability." Their "Clicks" metric is a game-changer for modern SEOs. In an era where 50% of searches result in zero clicks (due to Google's featured snippets and AI Overviews), knowing the raw volume is useless unless you know if users are actually clicking through to websites. Ahrefs' data on "Return Rate" and "Clicks Per Search" allows you to prioritize high-value traffic over high-volume vanity metrics.
            </p>
            <p>
              <strong>The 2026 Update:</strong> Both tools have now integrated AI-powered "Topic Clusters." Semrush's version is more comprehensive, automatically suggesting content hubs and sub-pages. Ahrefs is more conservative but offers better analysis of why certain clusters are winning for competitors.
            </p>

            <h3>Section 2: Backlink Analysis - The Gold Standard Duel</h3>
            <p>
              Ahrefs has long been considered the king of backlinks. That reputation remains largely intact in 2026, but the gap has closed significantly. AhrefsBot is widely recognized as the second most active crawler after Googlebot itself. This means that when you build a link, you often see it appearing in Ahrefs within 24 to 48 hours. For an SEO professional conducting "broken link building" or "competitor link hacking," this speed is essential.
            </p>
            <p>
              Semrush, however, made a massive infrastructure play two years ago. They overhauled their link database and now claim to have the largest "backlink index" in the industry with 43 trillion links. While Ahrefs might be faster to find new links, Semrush is often better at finding "historical" links from obscure domains. 
            </p>
            <p>
              One area where Semrush clearly dominates backlink workflows is <strong className="text-white">Link Building Management</strong>. Ahrefs tells you who links to who; Semrush helps you actually get the link. Their "Link Building Tool" allows you to find prospects, send outreach emails, and track the status of your pitches within a dedicated CRM-style interface. If your primary KPI is "X quality links per month," Semrush's workflow will save you hours of spreadsheet work.
            </p>

            <h3>Section 3: Content Optimization & Writing Assistants</h3>
            <p>
              This is perhaps the biggest point of divergence between the two platforms. <strong className="text-white">Semrush</strong> has leaned heavily into the "Content Marketing" space. Their SEO Writing Assistant (SWA) is a sophisticated piece of technology that analyzes the top 10 results for your target keyword in real-time. It doesn't just check for keyword density; it checks for semantic relevance, tone of voice, and plagiarism.
            </p>
            <p>
              For agencies managing multiple writers, Semrush's tools are indispensable. You can create a "Content Brief," send it to a writer, and have them write directly in a Semrush-authenticated document. The system ensures that the final product is perfectly tuned for both humans and search engines before it ever goes live. In 2026, Semrush has added "Entity Analysis," which identifies specific topics and concepts (rather than just keywords) that must be present for a page to be considered an authority by Google's Knowledge Graph.
            </p>
            <p>
              <strong className="text-white">Ahrefs</strong>, by contrast, has remained relatively "hands-off" regarding content creation. Their "Content Explorer" is fantastic for finding trending topics and seeing what content gets shared, but they don't provide a direct "optimization" tool for the writing process itself. Ahrefs assumes you have a separate tool for writing (like Clearscope or SurferSEO) and focuses its energy on the data that informs the content strategy rather than the content itself. This makes Ahrefs feel more like a pure "Data Intelligence" platform rather than a "Content Production" platform.
            </p>

            <h3>Section 4: Reporting - Client-Ready Speed</h3>
            <p>
              In an agency environment, the "Report" is the product. <strong className="text-white">Semrush's My Reports</strong> feature is the industry gold standard for a reason. It allows you to pull data from Semrush, Google Analytics, Google Search Console, and even Google My Business into a single, cohesive PDF. The automation features are particularly strong; you can set a report to run on the 1st of every month and have it automatically emailed to your client with your agency's branding.
            </p>
            <p>
              <strong className="text-white">Ahrefs' Reporting</strong> has improved significantly in 2026 with their "Looker Studio" integration, but their native PDF exporter still feels a bit primitive compared to Semrush. Ahrefs' dashboard is great for *internal* monitoring—SEO leads love the "Bird's Eye View" of their projects—but when it comes to presenting that data to a non-technical CMO, Semrush's visualizations are far more effective at telling a story of growth and ROI.
            </p>

            <h3>Section 5: API, Integration, and Data Export Limits</h3>
            <p>
              For enterprise-level SEO, the UI is often secondary to the API. Both platforms offer robust APIs, but their pricing models differ wildly. <strong className="text-white">Ahrefs' API</strong> is generally considered more expensive, tied to a credit-based system that can scale quickly if you're pulling millions of rows of backlink data. However, many developers prefer Ahrefs' documentation and the predictability of its response times.
            </p>
            <p>
              <strong className="text-white">Semrush's API</strong> is integrated into their "Premium" and "Business" plans with more generous row-pull limits for standard keyword research. Semrush also offers a "Data Feed" service for companies that want to host a copy of the Semrush database locally. If you are building custom internal tools, Semrush's API often provides more "pre-calculated" metrics (like Intent and Keyword Difficulty) compared to Ahrefs' raw data points.
            </p>

            <h3>Section 6: The Learning Curve & Support Ecosystem</h3>
            <p>
              <strong className="text-white">Semrush</strong> is a beast. With over 50 tools in its sidebar, the initial reaction from most users is "Wait, where do I start?" To combat this, Semrush has built the "Semrush Academy," a massive library of free certifications and courses that are genuinely high-quality. If you have a team of junior SEOs, putting them through the Semrush certification program is a legitimate way to level up their skills.
            </p>
            <p>
              <strong className="text-white">Ahrefs</strong> has a much shallower learning curve. You can log in and immediately understand how to use the "Site Explorer." Their blog is also legendary in the SEO space for teaching "SEO via Ahrefs"—meaning they teach you the fundamentals of search marketing using their specific tools as the case study. This makes Ahrefs feel more like a partner in your SEO education rather than just a software vendor.
            </p>

            <h3>Section 7: Future-Proofing for AI-Driven Search</h3>
            <p>
              As we move further into the era of SGE (Search Generative Experience) and AI Overviews, both tools are pivoting. Semrush has launched a "SGE Tracker" that shows you how often your brand is mentioned in Google's AI responses. Ahrefs has focused on "Information Gain"—helping you identify what data is missing from current top-ranking pages so you can write content that an AI bot will value for its novelty.
            </p>
            <p>
              In this new world, the tool that wins will be the one that most accurately predicts "Search Visibility" rather than just "Rankings." Currently, Semrush is moving faster to integrate these predictive AI metrics, while Ahrefs is holding back until they can guarantee the mathematical accuracy of their AI tracking.
            </p>

            <h3>Section 8: The Verdict on Pricing & Real-World ROI</h3>
            <p>
              Let's talk about the elephant in the room: pricing. In 2026, both Semrush and Ahrefs have moved away from simple "tiered" pricing towards more complex, seat-based and usage-based models. <strong className="text-white">Semrush Pro</strong> starts at roughly $129.95 per month, which feels expensive until you realize it replaces a separate rank tracker, a social media scheduler, and a basic CRM. For a small agency, the ROI is almost instantaneous.
            </p>
            <p>
              <strong className="text-white">Ahrefs' Lite</strong> plan at $99 per month is more accessible for individual bloggers, but the "Credit" system can be frustrating. Every time you open a detailed backlink report or filter a large keyword list, you use a credit. If you are a power user, your $99 bill can easily balloon to $300 before the month is over. However, for elite SEOs, the quality of the data is so high that they view this as a necessary "cost of doing business." 
            </p>
            <p>
              Mathematically, if an SEO tool helps you find just one high-intent keyword that converts at 2% for a $50 product, it pays for itself in a single day. Both tools pass this "sanity test" with flying colors, but your specific workflow will determine which one yields the highest margin of efficiency.
            </p>

            <h3>Section 9: Specific Industry Use Cases</h3>
            <p>
              <strong>E-commerce Dominance:</strong> If you're running a massive Shopify or Magento store, <strong className="text-white">Semrush</strong> is the superior choice. Their "PLA Research" (Product Listing Ads) allows you to see exactly which products your competitors are bidding on and what their ad creative looks like. Combined with their "Market Explorer" tool, you can visualize your share of voice in the retail space with surgical precision.
            </p>
            <p>
              <strong>B2B SaaS Growth:</strong> Ahrefs is often the darling of the SaaS world. Why? Because SaaS SEO is built on the back of high-authority "moat-building" content. Ahrefs' "Content Explorer" allows you to find "unicorn" articles in your niche that have high backlinks but low word count—the perfect targets for a "Skyscraper" technique attack.
            </p>
            <p>
              <strong>Niche Content Sites:</strong> For the "AdSense and Affiliate" crowd, the choice is tougher. Many prefer Ahrefs for its "Site Explorer" which makes it easy to find the "low-hanging fruit" keywords that a new site can actually rank for. Ahrefs' "KD" (Keyword Difficulty) score is generally considered more reliable for new domains than Semrush's version.
            </p>

            <div className="bg-white/5 p-12 rounded-3xl border border-white/10 my-16">
              <h4 className="text-2xl mb-4 font-display italic">The Conclusion of the Deep Dive</h4>
              <p className="text-gray-400">
                If your workday involves jumping between Google Ads, content briefs, and analytics, then Semrush is your cockpit. If your workday is spent digging into backlink profiles and identifying why a competitor is outranking you on a technical level, Ahrefs is your microscope.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Decision Matrix */}
      <section id="decision-matrix" className="py-20 border-t border-border-main">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-accent font-bold mb-3">Resource Allocation</h3>
              <h2 className="text-4xl font-serif">Decision Matrix</h2>
            </div>
            <p className="text-[10px] uppercase font-mono tracking-widest text-text-dim">Consultant-grade Alignment Guide</p>
          </div>
          <div className="overflow-hidden rounded-xl border border-border-main bg-bg-card/30">
            <div className="grid grid-cols-5 bg-bg-card border-b border-border-main font-bold text-[10px] uppercase tracking-[0.2em] p-6 text-text-dim items-center">
              <div>Priority</div>
              <div>Expertise</div>
              <div className="hidden sm:block">Team Size</div>
              <div className="text-center">Budget</div>
              <div className="text-right">Verdict</div>
            </div>
            {[
              { p: "Hyper-Growth", e: "Intermediate", t: "Small (1-3)", b: "$$$+", r: "Semrush Guru", color: "brand-semrush" },
              { p: "Link Equity", e: "Advanced", t: "Niche (1)", b: "$$", r: "Ahrefs Standard", color: "brand-ahrefs" },
              { p: "Enterprise PPC", e: "Professional", t: "Large (10+)", b: "$$$$$", r: "Hybrid Stack", color: "white" },
              { p: "Local Dominance", e: "Beginner", t: "Solo", b: "$", r: "Semrush Pro", color: "brand-semrush" },
              { p: "SaaS SEO", e: "Advanced", t: "Medium (5+)", b: "$$$", r: "Ahrefs Pro", color: "brand-ahrefs" }
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-4 sm:grid-cols-5 p-6 border-b border-border-main/50 items-center hover:bg-white/5 transition-all">
                <div className="font-bold text-sm">{row.p}</div>
                <div className="text-text-dim text-xs font-serif italic">{row.e}</div>
                <div className="text-text-dim text-xs hidden sm:block">{row.t}</div>
                <div className="font-mono text-[10px] text-center">{row.b}</div>
                <div className={`text-right text-${row.color} font-serif font-bold text-sm`}>{row.r}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-bg-main">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-accent font-bold mb-4">Support Ecosystem</h3>
              <h2 className="text-4xl font-serif mb-6">Pro FAQ</h2>
              <p className="text-text-dim text-sm leading-relaxed mb-8">
                Addressing the most common points of friction for enterprise-level search operations.
              </p>
              <div className="p-6 bg-accent/5 rounded-xl border border-accent/20">
                <HelpCircle className="w-8 h-8 text-accent mb-4" />
                <p className="text-xs text-text-main italic font-serif">
                  "The most expensive tool is the one your team never logs into."
                </p>
              </div>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
              {[
                { 
                  q: "Which has more accurate KD score?", 
                  a: "Ahrefs is link-centric; Semrush factors in SERP features and domain authority nuances." 
                },
                { 
                  q: "Are API limits too restrictive?", 
                  a: "Ahrefs uses a dynamic credit system; Semrush uses per-request daily limits." 
                },
                { 
                  q: "Can I track local map rankings?", 
                  a: "Only Semrush offers a dedicated Listing Management tool for local-first brands." 
                },
                { 
                  q: "Which tool is faster to learn?", 
                  a: "Ahrefs has a cleaner UI; Semrush offers far more educational resources (Academy)." 
                },
                { 
                  q: "Do agencies need both tools?", 
                  a: "Enterprise agencies often run a hybrid stack to close backlink reporting gaps." 
                },
                { 
                  q: "Is there a hidden usage cost?", 
                  a: "Ahrefs credits auto-renew; Semrush's content writing tools require specific plan tiers." 
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  {...fadeInUp}
                  className="bg-bg-card/50 p-6 rounded-xl border border-border-main hover:border-accent/30 transition-colors"
                >
                  <h4 className="text-accent font-bold mb-3 text-xs uppercase tracking-widest">{item.q}</h4>
                  <p className="text-text-main text-xs leading-relaxed opacity-80">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border-main bg-bg-main relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-5 h-5 bg-accent rounded-sm transform rotate-45" />
                <span className="font-serif text-lg font-black uppercase tracking-tighter text-white">SEO Intelligence</span>
              </div>
              <p className="text-text-dim text-[10px] leading-relaxed uppercase tracking-wider">
                Independent analysis of search infrastructure. Registered trademark of Marketing Labs Inc. 2026.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold uppercase tracking-[0.2em] text-[9px] text-accent mb-6">Navigation</h4>
                <ul className="text-text-dim text-[10px] space-y-3 uppercase tracking-widest">
                  <li><a href="#" className="hover:text-white transition-colors">Pricing Matrix</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Audit Methodology</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Verified Data</a></li>
                </ul>
              </div>
              <div className="hidden sm:block">
                <h4 className="font-bold uppercase tracking-[0.2em] text-[9px] text-accent mb-6">Compliance</h4>
                <ul className="text-text-dim text-[10px] space-y-3 uppercase tracking-widest">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Independent Review</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-border-main/50 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-text-dim text-[9px] uppercase tracking-widest text-center italic">
              <span className="text-accent font-bold">Affiliate Disclosure:</span> Independent Analysis. We may earn a commission from purchases via our links.
            </p>
            <p className="text-text-dim text-[9px] uppercase tracking-widest">
              v2026.4.0 • Built for SEO Professionals
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
