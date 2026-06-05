import { useState, useEffect, useRef } from "react";
import grainBankThumb from "@/imports/Screenshot_2026-06-05_at_3.18.25_PM.png";
import {
  RouterProvider, createBrowserRouter, Outlet,
  Link, useNavigate, useLocation, useOutletContext,
} from "react-router";
import {
  Sun, Moon, ArrowRight, Play, ChevronDown,
  Check, Clock, Layout, Target, BarChart3,
  Smartphone, Palette, TrendingUp, Award,
  Menu, X, Zap,
} from "lucide-react";

/* ─── Constants ─────────────────────────────────────────────────── */
const YELLOW = "#ffe95a";
const NAVY   = "#18143b";
const DARK   = "#080808";

type ThemeCtx = { isDark: boolean; setIsDark: (v: boolean) => void };

/* ─── Data ──────────────────────────────────────────────────────── */
const services = [
  { icon: Layout,    title: "Landing Page Design",    desc: "Pixel-perfect pages built to convert from the first fold — every element earns its place." },
  { icon: Target,    title: "Conversion Strategy",    desc: "CRO principles baked into every headline, button, and layout decision we make." },
  { icon: Smartphone,title: "Mobile-First Build",     desc: "Flawless on every screen, from 320px to 4K. No compromises on the experience." },
  { icon: BarChart3, title: "Analytics Integration",  desc: "GA4, Hotjar, Meta Pixel — wired, verified, and ready the moment we hand over the files." },
  { icon: Palette,   title: "Brand-Aligned Design",   desc: "We match your brand voice while amplifying your offer. No templates that look off-brand." },
  { icon: Clock,     title: "24-Hour Delivery",        desc: "Live page in one business day. No waitlists, no follow-up emails, no delays." },
];

const caseStudies = [
  {
    client: "FreshCart", category: "E-Commerce", result: "3.8× Conversion Rate",
    detail: "Redesigned their product landing page with a sharper above-fold and social proof stack. Revenue jumped 287% in the first 30 days.",
    image: "1556742049-0cfed4f6a45d", badge: "#4ade80",
  },
  {
    client: "Stackly SaaS", category: "B2B Software", result: "+280% Sign-Ups",
    detail: "Rebuilt their free trial page with a tighter value proposition and a benefit-led pricing section. Trial-to-paid jumped 41%.",
    image: "1551288049-bebda4e38f71", badge: "#60a5fa",
  },
];

const testimonials = [
  {
    type: "video" as const,
    name: "Priya Sharma",
    role: "Founder, FreshCart",
    avatar: "1494790108377-be9c29b29330",
    thumb: "1556742049-0cfed4f6a45d",
    dur: "1:42",
    quote: "We went from 1.2% to 6.8% conversion rate in the first week. The page We Think built didn't just look great — it actually sold.",
  },
  {
    type: "youtube" as const,
    youtubeId: "98BjStRfwGs",
    name: "On Road Mobile App",
    role: "UI/UX Design Client",
    avatar: "1557862921-37829c790f19",
    quote: "Extremely clean execution — they understood the on-road user experience from day one and delivered beyond expectations.",
  },
  {
    type: "image" as const,
    name: "Gaurav Bedi",
    role: "Founder @ Shaping Agile · GrainBank Farmer App",
    avatar: "1589386417686-0d34b5903d23",
    thumb: "1773415587579-21cdc2ac6f53",
    localThumb: grainBankThumb,
    quote: "Working with Robin was extremely satisfying and he provided all the support in making the projects successful.",
    meta: "5.0 · August 19, 2023",
    linkedin: "https://www.linkedin.com/services/page/85481b307900b2a386/",
  },
];

const faqs = [
  { q: "What exactly do I get for ₹9,999?",    a: "A complete, responsive landing page — design, copy structuring, development, and deployment-ready files — delivered within 24 hours of brief approval." },
  { q: "Do I need to provide content?",         a: "A rough brief is enough. We handle copy structuring and layout. Existing brand guide or content helps, but is not required to get started." },
  { q: "How many revisions are included?",      a: "Two rounds of revisions are included in every order. Most clients approve after round one. Additional rounds are available at a flat per-round rate." },
  { q: "What platforms can you deploy to?",     a: "We deliver code compatible with Webflow, Framer, WordPress, Shopify, or any custom stack. We also handle Vercel and Netlify deployment setups on request." },
  { q: "Is the 24-hour guarantee real?",        a: "Yes. If we miss the deadline, your next page is free. We have hit the deadline on 98.4% of all orders since launch." },
  { q: "Do I get the Figma source files?",      a: "Full Figma source files are included with every order — no upsell, no extra charge. They are yours from the moment you pay." },
];

/* ─── ParticleCanvas ────────────────────────────────────────────── */
function ParticleCanvas({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let raf: number;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width  = rect.width  * dpr;
      canvas.height = rect.height * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const COUNT = 72;
    const LINK  = 130 * dpr;
    interface Pt { x: number; y: number; vx: number; vy: number; r: number; accent: boolean }

    const pts: Pt[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.55 * dpr,
      vy: (Math.random() - 0.5) * 0.55 * dpr,
      r:  (Math.random() * 1.4 + 0.8) * dpr,
      accent: Math.random() < 0.15,
    }));

    const tick = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const base = isDark ? "255,255,255" : "24,20,59";
      const acc  = "255,233,90";
      const lineAlpha = isDark ? 0.20 : 0.10;
      const dotAlpha  = isDark ? 0.55 : 0.28;

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            const a = (1 - d / LINK) * lineAlpha;
            const isAcc = pts[i].accent || pts[j].accent;
            ctx.beginPath();
            ctx.strokeStyle = isAcc ? `rgba(${acc},${a * 0.8})` : `rgba(${base},${a})`;
            ctx.lineWidth   = 0.6 * dpr;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of pts) {
        if (p.accent) {
          ctx.shadowColor = `rgba(${acc}, 1)`;
          ctx.shadowBlur  = 10 * dpr;
          ctx.fillStyle   = `rgba(${acc}, 0.88)`;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle  = `rgba(${base}, ${dotAlpha})`;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [isDark]);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

/* ─── SectionLink — scrolls to section, navigates home first if needed ── */
function SectionLink({ id, children, className, style, onClick }: {
  id: string; children: React.ReactNode; className?: string; style?: React.CSSProperties; onClick?: () => void;
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  return <a href={`#${id}`} onClick={handleClick} className={className} style={style}>{children}</a>;
}

/* ─── Header ────────────────────────────────────────────────────── */
function Header({ isDark, setIsDark }: ThemeCtx) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  const sectionNav = [
    ["Services",     "services"],
    ["Why Us",       "why-us"],
    ["Case Studies", "case-studies"],
    ["FAQ",          "faq"],
  ] as const;

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border backdrop-blur-md bg-background/80">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-[1.6rem] font-black tracking-tight leading-none">
          We <span style={{ color: YELLOW }}>Think</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
          {sectionNav.map(([label, id]) => (
            <SectionLink key={id} id={id} className="text-muted-foreground hover:text-foreground transition-colors">
              {label}
            </SectionLink>
          ))}
          <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <SectionLink id="cta" className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold text-[#080808] transition-transform hover:scale-105" style={{ backgroundColor: YELLOW }}>
            Get Started <ArrowRight size={13} />
          </SectionLink>
          <button className="md:hidden w-9 h-9 flex items-center justify-center" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md px-5 py-4 flex flex-col gap-4">
          <Link to="/" onClick={close} className="text-sm font-medium">Home</Link>
          {sectionNav.map(([label, id]) => (
            <SectionLink key={id} id={id} onClick={close} className="text-sm font-medium">{label}</SectionLink>
          ))}
          <Link to="/about" onClick={close} className="text-sm font-medium">About</Link>
          <SectionLink id="cta" onClick={close} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold text-[#080808] w-fit" style={{ backgroundColor: YELLOW }}>
            Get Started <ArrowRight size={13} />
          </SectionLink>
        </div>
      )}
    </header>
  );
}

/* ─── Footer ────────────────────────────────────────────────────── */
function Footer() {
  const sectionLinks = [
    ["Services",     "services"],
    ["Our Process",  "process"],
    ["Why Us",       "why-us"],
    ["Case Studies", "case-studies"],
    ["FAQ",          "faq"],
  ] as const;

  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-[1.6rem] font-black tracking-tight leading-none block mb-3">
              We <span style={{ color: YELLOW }}>Think</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              High-conversion landing pages delivered in 24 hours. Built for founders, marketers, and brands who need results — fast.
            </p>
          </div>

          <div>
            <p className="font-bold text-sm mb-4 uppercase tracking-wider font-mono text-[11px]">Quick Links</p>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              {sectionLinks.map(([label, id]) => (
                <li key={id}>
                  <SectionLink id={id} className="hover:text-foreground transition-colors">{label}</SectionLink>
                </li>
              ))}
              <li>
                <Link to="/about" className="hover:text-foreground transition-colors">About Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-sm mb-4 uppercase tracking-wider font-mono text-[11px]">Contact</p>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              {["hello@wethink.in", "Twitter / X", "LinkedIn", "Instagram"].map(l => (
                <li key={l}><a href="#" className="hover:text-foreground transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-muted-foreground font-mono">
          <p>© 2026 We Think. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Refund Policy"].map(l => (
              <a key={l} href="#" className="hover:text-foreground transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Root layout ───────────────────────────────────────────────── */
function Root() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes gridDrift {
          0%   { transform: translateY(0); }
          100% { transform: translateY(72px); }
        }
        @keyframes ringPulse {
          0%,100% { transform: translate(-50%,-50%) scale(1);    opacity: 1; }
          50%     { transform: translate(-50%,-50%) scale(1.06); opacity: 0.45; }
        }
        @keyframes ringPulse2 {
          0%,100% { transform: translate(-50%,-50%) scale(1);    opacity: 0.55; }
          50%     { transform: translate(-50%,-50%) scale(1.05); opacity: 1; }
        }
        @keyframes blobFloat {
          0%,100% { transform: translate(0,0) scale(1); }
          40%     { transform: translate(-30px,20px) scale(1.07); }
          70%     { transform: translate(20px,-15px) scale(0.95); }
        }
        @keyframes cardGlow {
          0%,100% { box-shadow: 0 0 40px rgba(255,233,90,0.15), 0 0 120px rgba(255,233,90,0.04); }
          50%     { box-shadow: 0 0 80px rgba(255,233,90,0.30), 0 0 180px rgba(255,233,90,0.10); }
        }
        .anim-grid  { animation: gridDrift 9s linear infinite; }
        .ring-a { animation: ringPulse  7s ease-in-out infinite; }
        .ring-b { animation: ringPulse2 7s 1.8s ease-in-out infinite; }
        .ring-c { animation: ringPulse  7s 3.5s ease-in-out infinite; }
        .blob-drift { animation: blobFloat 12s ease-in-out infinite; }
        .card-glow  { animation: cardGlow 5s ease-in-out infinite; }
        .fade-up    { animation: fadeSlideUp 0.8s ease both; }
        .fade-up-d1 { animation: fadeSlideUp 0.8s 0.15s ease both; }
        .fade-up-d2 { animation: fadeSlideUp 0.8s 0.32s ease both; }
        .fade-up-d3 { animation: fadeSlideUp 0.8s 0.50s ease both; }
        .cta-grid {
          background-image:
            linear-gradient(rgba(255,233,90,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,233,90,0.08) 1px, transparent 1px);
          background-size: 64px 64px;
        }
        ::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; }
      `}</style>

      <Header isDark={isDark} setIsDark={setIsDark} />
      <Outlet context={{ isDark, setIsDark } satisfies ThemeCtx} />
      <Footer />
    </div>
  );
}

/* ─── Home page ─────────────────────────────────────────────────── */
function HomePage() {
  const { isDark } = useOutletContext<ThemeCtx>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [ytPlaying, setYtPlaying] = useState<number | null>(null);

  return (
    <>
      {/* ─── HERO ────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute inset-0" style={{
            background: isDark
              ? `radial-gradient(ellipse 62% 72% at 5% 58%, rgba(255,233,90,0.17) 0%, transparent 55%),
                 radial-gradient(ellipse 52% 62% at 93% 6%,  rgba(24,20,59,0.98)   0%, transparent 52%),
                 radial-gradient(ellipse 38% 45% at 50% 108%, rgba(24,20,59,0.45)  0%, transparent 60%)`
              : `radial-gradient(ellipse 60% 68% at 5% 58%, rgba(255,233,90,0.22) 0%, transparent 52%),
                 radial-gradient(ellipse 48% 58% at 93% 6%,  rgba(24,20,59,0.07)  0%, transparent 48%),
                 radial-gradient(ellipse 35% 42% at 50% 105%, rgba(24,20,59,0.04) 0%, transparent 58%)`,
          }} />

          <div className="absolute inset-0 anim-grid" style={{
            backgroundImage: `
              linear-gradient(${isDark ? "rgba(255,255,255,0.055)" : "rgba(0,0,0,0.045)"} 1px, transparent 1px),
              linear-gradient(90deg, ${isDark ? "rgba(255,255,255,0.055)" : "rgba(0,0,0,0.045)"} 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }} />

          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              -52deg, transparent, transparent 52px,
              ${isDark ? "rgba(255,233,90,0.025)" : "rgba(24,20,59,0.028)"} 52px,
              ${isDark ? "rgba(255,233,90,0.025)" : "rgba(24,20,59,0.028)"} 53px
            )`,
          }} />

          <ParticleCanvas isDark={isDark} />

          <div className="blob-drift absolute rounded-full" style={{
            left: "-100px", top: "38%",
            width: "420px", height: "420px",
            background: `radial-gradient(circle at 55% 45%, rgba(255,233,90,${isDark ? 0.24 : 0.20}) 0%, transparent 60%)`,
            filter: "blur(50px)",
          }} />

          {([
            { size: 300, cls: "ring-a", dkOp: 0.20, ltOp: 0.14 },
            { size: 500, cls: "ring-b", dkOp: 0.12, ltOp: 0.08 },
            { size: 700, cls: "ring-c", dkOp: 0.07, ltOp: 0.05 },
            { size: 900, cls: "",       dkOp: 0.04, ltOp: 0.03 },
          ] as const).map(({ size, cls, dkOp, ltOp }, i) => (
            <div key={i} className={cls || undefined} style={{
              position: "absolute", left: "64%", top: "50%",
              width: size, height: size,
              transform: "translate(-50%,-50%)",
              borderRadius: "50%",
              border: `1px solid ${isDark ? `rgba(255,233,90,${dkOp})` : `rgba(24,20,59,${ltOp})`}`,
            }} />
          ))}

          <svg style={{ position: "absolute", width: 0, height: 0 }}>
            <filter id="grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </svg>
          <div style={{ position: "absolute", inset: 0, filter: "url(#grain)", opacity: isDark ? 0.08 : 0.04, mixBlendMode: "overlay" }} />

          <div className="absolute bottom-0 left-0 right-0 h-28" style={{
            background: isDark
              ? "linear-gradient(to bottom, transparent, rgba(8,8,8,0.65))"
              : "linear-gradient(to bottom, transparent, rgba(250,250,250,0.65))",
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full">
          <div>
            <div className="fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold mb-6 uppercase tracking-wider"
              style={{
                border:          `1px solid ${isDark ? "rgba(255,233,90,0.28)" : "rgba(24,20,59,0.20)"}`,
                backgroundColor:  isDark ? "rgba(255,233,90,0.07)" : "rgba(24,20,59,0.05)",
                color:            isDark ? "rgba(255,255,255,0.6)"  : "rgba(24,20,59,0.75)",
              }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: YELLOW }} />
              24-Hour Delivery · Slots Open
            </div>

            <h1 className="fade-up-d1 font-display font-black leading-none tracking-tighter mb-5 text-[clamp(2.6rem,6.5vw,5rem)] uppercase text-foreground">
              Your Landing<br />
              Page In<br />
              <span
                className="inline-block -skew-x-2 px-3 py-0.5 mt-1 italic"
                style={{
                  background: YELLOW,
                  color: DARK,
                  borderRadius: "4px",
                  boxShadow: isDark ? `0 0 48px rgba(255,233,90,0.45)` : "none",
                }}
              >24 Hours.</span><br />
              Guaranteed.
            </h1>

            <p className="fade-up-d2 text-base lg:text-lg text-muted-foreground max-w-md mb-8 leading-relaxed">
              We Think builds high-conversion landing pages that turn visitors into customers — fast, focused, and engineered around your offer.
            </p>

            <div className="fade-up-d2 mb-8">
              <div className="inline-flex items-stretch rounded-full overflow-hidden border border-border text-sm" style={{ backdropFilter: "blur(8px)" }}>
                <div className="flex items-center px-3.5 py-2 text-[10px] font-mono font-black uppercase tracking-widest" style={{ backgroundColor: NAVY, color: YELLOW }}>
                  Limited Time
                </div>
                <div className="flex items-center px-4 py-2 font-black text-[1.05rem] leading-none text-foreground" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)" }}>
                  ₹9,999
                </div>
                <div className="self-center w-px h-4 bg-border" />
                <div className="flex items-center px-3 py-2 text-[11px] font-mono text-muted-foreground line-through" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)" }}>
                  ₹29,999
                </div>
                <div className="self-center w-px h-4 bg-border" />
                <div className="flex items-center px-3.5 py-2 text-[10px] font-bold font-mono text-green-500" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)" }}>
                  −67%
                </div>
              </div>
            </div>

            <div className="fade-up-d3 flex flex-wrap gap-3 mb-10">
              <SectionLink id="cta" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-black text-[#080808] text-sm transition-all hover:scale-105 hover:brightness-110" style={{ backgroundColor: YELLOW, boxShadow: "0 4px 28px rgba(255,233,90,0.38)" }}>
                Start My Page Now <ArrowRight size={15} />
              </SectionLink>
              <SectionLink id="case-studies" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm border border-border hover:bg-muted transition-colors text-foreground">
                See Our Work
              </SectionLink>
            </div>
          </div>

          <div className="relative">
            <div className="card-glow absolute inset-[-14px] rounded-3xl" />
            <div className="relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: isDark ? "#0e0e0e" : "#f0f0ef",
                border: `1px solid ${isDark ? "rgba(255,233,90,0.22)" : "rgba(24,20,59,0.14)"}`,
              }}>
              <div className="absolute top-0 left-0 right-0 h-[2px] z-10"
                style={{ background: `linear-gradient(90deg, transparent, ${YELLOW} 40%, ${YELLOW} 60%, transparent)` }} />
              <img
                src="https://images.unsplash.com/photo-1758874383777-c978aeae4ef3?w=720&h=520&fit=crop&crop=faces,top&auto=format"
                alt="We Think designer working on a high-converting landing page"
                className="w-full h-auto block"
              />
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11px] font-bold"
                style={{ backgroundColor: "rgba(8,8,8,0.72)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live in 24 hrs
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl px-4 py-3 z-10"
              style={{
                backgroundColor: isDark ? "rgba(8,8,8,0.92)" : "rgba(255,255,255,0.95)",
                border: `1px solid ${isDark ? "rgba(255,233,90,0.28)" : "rgba(24,20,59,0.12)"}`,
                backdropFilter: "blur(14px)", boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
              }}>
              <p className="text-[10px] text-muted-foreground mb-1 uppercase tracking-widest font-mono">Conversion Lift</p>
              <p className="font-display text-3xl font-black leading-none" style={{ color: YELLOW }}>+94%</p>
            </div>
            <div className="absolute -top-5 -right-5 rounded-xl px-4 py-3 z-10"
              style={{
                backgroundColor: isDark ? "rgba(8,8,8,0.92)" : "rgba(255,255,255,0.95)",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.10)" : "rgba(24,20,59,0.10)"}`,
                backdropFilter: "blur(14px)", boxShadow: "0 8px 32px rgba(0,0,0,0.14)",
              }}>
              <p className="text-[10px] text-muted-foreground mb-1 uppercase tracking-widest font-mono">Pages Delivered</p>
              <p className="font-display text-3xl font-black leading-none text-foreground">500+</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR PROCESS ─────────────────────────────────────────────── */}
      <section id="process" className="py-24 bg-background border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-16 text-center">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Our Process</p>
            <h2 className="font-display font-black tracking-tighter uppercase text-[clamp(2rem,5vw,3.5rem)] leading-none">
              From Brief To Live<br />In 24 Hours.
            </h2>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent 0%, ${YELLOW} 20%, ${YELLOW} 80%, transparent 100%)`, opacity: 0.25 }} />
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4">
              {[
                { title: "Requirement",     desc: "Share your brief, brand assets, and goals. A 15-min form or a quick call — we capture everything we need.", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> },
                { title: "Figma Design",    desc: "Our designer builds the full page in Figma — layout, typography, copy hierarchy, and visual system.", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="8" cy="16" r="3"/><path d="M16 13a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg> },
                { title: "Framer / Webflow",desc: "The approved design is built live — fully responsive, interaction-ready, and optimised for conversion.", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
                { title: "Review",          desc: "You get a live preview link. Two revision rounds are included — we refine until it's exactly right.", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> },
                { title: "Delivery",        desc: "Full handoff — live URL, Figma source files, and a short loom walkthrough. All within 24 hours.", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> },
              ].map(({ title, desc, icon }, i) => (
                <div key={i} className="relative flex flex-col items-center text-center group">
                  <div className="relative mb-5 z-10">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle at 35% 35%, rgba(255,233,90,0.18) 0%, transparent 65%)`,
                        border: `1px solid ${i === 4 ? YELLOW : "rgba(255,233,90,0.25)"}`,
                        backgroundColor: i === 4 ? NAVY : "var(--card)",
                      }}>
                      <span style={{ color: i === 4 ? YELLOW : "var(--foreground)" }}>{icon}</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black" style={{ backgroundColor: YELLOW, color: DARK }}>
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="font-display font-black text-sm uppercase tracking-wider mb-2">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[180px]">{desc}</p>
                  {i < 4 && (
                    <div className="lg:hidden mt-6 mb-2 text-muted-foreground opacity-30">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 rounded-2xl border border-border bg-card">
            <div>
              <p className="font-display font-black text-base uppercase tracking-tight">Ready to start?</p>
              <p className="text-sm text-muted-foreground mt-0.5">Brief to delivery in one business day.</p>
            </div>
            <a href="https://wa.me/919853545441?text=Hi%20We%20Think!%20I%27m%20interested%20in%20getting%20a%20landing%20page%20designed%20for%20%E2%82%B99%2C999."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-black text-sm text-[#080808] whitespace-nowrap transition-transform hover:scale-105"
              style={{ backgroundColor: YELLOW, boxShadow: "0 4px 20px rgba(255,233,90,0.30)" }}>
              Start the Process <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ────────────────────────────────────────────────── */}
      <section id="services" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>What We Do</p>
            <h2 className="font-display font-black tracking-tighter uppercase text-[clamp(2rem,5vw,3.5rem)] leading-none">
              Everything You Need<br />To Convert.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="group p-6 rounded-2xl border border-border bg-card hover:border-[#ffe95a]/60 hover:-translate-y-1 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 text-[#080808] flex-shrink-0" style={{ backgroundColor: YELLOW }}>
                  <Icon size={20} strokeWidth={2} />
                </div>
                <h3 className="font-display font-black text-lg tracking-tight mb-2 uppercase">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ───────────────────────────────────────────── */}
      <section id="why-us" className="py-24 bg-muted/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Why We Think</p>
              <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)] mb-6">
                We're Not An<br />Agency. We're A<br />Machine.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-sm lg:text-base">
                Traditional agencies take weeks and charge lakhs. We Think delivers a battle-tested, conversion-engineered page in one business day — at a fraction of the cost. No account managers, no fluff.
              </p>
              <ul className="flex flex-col gap-4">
                {[
                  "Dedicated conversion strategist on every single project",
                  "Full Figma source files included — no upsell, no extra charge",
                  "24-hour delivery backed by a money-back guarantee",
                  "100+ proven page frameworks as our battle-tested foundation",
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 text-[#080808]" style={{ backgroundColor: YELLOW }}>
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "500+", label: "Pages Delivered",    icon: Layout,    accent: true },
                { val: "94%",  label: "Avg Conversion Lift",icon: TrendingUp, accent: false },
                { val: "24hr", label: "Delivery Guarantee", icon: Clock,     accent: false },
                { val: "100%", label: "Satisfaction Rate",  icon: Award,     accent: false },
              ].map(({ val, label, icon: Icon, accent }, i) => (
                <div key={i} className="p-6 rounded-2xl border border-border bg-card text-center flex flex-col items-center gap-2">
                  <Icon size={22} className="text-muted-foreground" />
                  <p className="font-display text-[2.5rem] font-black leading-none" style={{ color: accent ? YELLOW : undefined }}>{val}</p>
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-mono">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CASE STUDIES ────────────────────────────────────────────── */}
      <section id="case-studies" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Case Studies</p>
            <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)]">
              Results That Speak<br />For Themselves.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map(({ client, category, result, detail, image, badge }, i) => (
              <div key={i} className="group rounded-2xl border border-border overflow-hidden bg-card hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-60 overflow-hidden bg-muted">
                  <img src={`https://images.unsplash.com/photo-${image}?w=720&h=420&fit=crop&auto=format`} alt={`${client} case study`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full text-[#080808]" style={{ backgroundColor: badge }}>{category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-mono text-muted-foreground mb-2 uppercase tracking-wider">{client}</p>
                  <h3 className="font-display font-black text-[1.8rem] tracking-tighter uppercase leading-none mb-3">{result}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{detail}</p>
                  <button className="inline-flex items-center gap-1.5 text-sm font-bold transition-all hover:gap-3" style={{ color: YELLOW }}>
                    Read Full Case Study <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VIDEO TESTIMONIALS ──────────────────────────────────────── */}
      <section className="py-24 bg-muted/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Testimonials</p>
              <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)]">Clients Don't Lie.</h2>
            </div>
            <div className="flex items-center gap-3 pb-1">
              <div className="flex -space-x-2">
                {["1494790108377-be9c29b29330", "1507003211169-0a1dd7228f2d", "1438761681033-6461ffad8d80"].map((id, i) => (
                  <img key={i} src={`https://images.unsplash.com/photo-${id}?w=48&h=48&fit=crop&auto=format`} alt="Client" className="w-9 h-9 rounded-full object-cover bg-muted border-2 border-background" />
                ))}
              </div>
              <div>
                <div className="text-[11px] tracking-widest leading-none mb-1" style={{ color: YELLOW }}>★★★★★</div>
                <p className="text-[11px] text-muted-foreground font-mono">Trusted by 500+ founders & brands</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-background hover:border-foreground/20 transition-colors duration-300">
                {/* Thumbnail / Embed */}
                <div className="relative overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
                  {t.type === "youtube" ? (
                    ytPlaying === i ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${t.youtubeId}?autoplay=1&rel=0`}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={t.name}
                      />
                    ) : (
                      <>
                        <img
                          src={`https://img.youtube.com/vi/${t.youtubeId}/maxresdefault.jpg`}
                          alt={t.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <button
                          onClick={() => setYtPlaying(i)}
                          className="absolute inset-0 flex items-center justify-center cursor-pointer"
                          aria-label="Play video">
                          <div className="w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#FF0000" }}>
                            <Play size={18} fill="white" className="text-white ml-1" />
                          </div>
                        </button>
                        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-white text-[10px] font-mono tracking-wider flex items-center gap-1">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="#FF0000"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z"/><polygon fill="white" points="9.75,15.02 15.5,12 9.75,8.98"/></svg>
                          YouTube
                        </div>
                      </>
                    )
                  ) : (
                    <>
                      <img
                        src={"localThumb" in t && t.localThumb ? t.localThumb : `https://images.unsplash.com/photo-${"thumb" in t ? t.thumb : ""}?w=640&h=360&fit=crop&auto=format`}
                        alt={t.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {t.type === "video" ? (
                        <>
                          <div className="absolute inset-0 bg-black/30" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-white/90 bg-white/15 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                              <Play size={16} fill="white" className="text-white ml-0.5" />
                            </div>
                          </div>
                          <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-white text-[11px] font-mono tracking-wider">{t.dur}</div>
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      )}
                    </>
                  )}
                  {/* Stars badge — hide when iframe is playing */}
                  {!(t.type === "youtube" && ytPlaying === i) && (
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/50 backdrop-blur-sm text-[11px] tracking-widest" style={{ color: YELLOW }}>★★★★★</div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 gap-4">
                  {"meta" in t && t.meta && (
                    <p className="text-[11px] font-mono text-muted-foreground -mb-2">★ {t.meta} · User Experience Design (UED)</p>
                  )}
                  <p className="text-sm leading-relaxed text-foreground/80 flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <img
                      src={`https://images.unsplash.com/photo-${t.avatar}?w=56&h=56&fit=crop&crop=face&auto=format`}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover bg-muted border border-border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-black text-sm leading-none text-foreground">{t.name}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{t.role}</p>
                    </div>
                    {"linkedin" in t && t.linkedin && (
                      <a href={t.linkedin} target="_blank" rel="noopener noreferrer"
                        className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center transition-opacity hover:opacity-80"
                        style={{ backgroundColor: "#0A66C2" }}
                        title="LinkedIn">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────────────────── */}
      <section id="cta" className="relative py-28 overflow-hidden" style={{ backgroundColor: DARK }}>
        <div className="absolute inset-0 cta-grid" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, ${YELLOW} 0%, transparent 65%)`, filter: "blur(100px)", opacity: 0.25 }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, ${NAVY} 0%, transparent 65%)`, filter: "blur(90px)", opacity: 0.8 }} />
        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold mb-6 uppercase tracking-wider" style={{ backgroundColor: NAVY, color: YELLOW }}>
            <Zap size={11} style={{ color: YELLOW }} />
            Limited Slots Available
          </div>
          <h2 className="font-display font-black uppercase leading-none tracking-tighter text-white text-[clamp(2.8rem,8vw,6rem)] mb-6">
            Your Page.<br /><span style={{ color: YELLOW }}>24 Hours.</span><br />₹9,999.
          </h2>
          <p className="text-white/50 text-base lg:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Stop losing leads to a mediocre page. One brief, one day, one page that actually converts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/919853545441?text=Hi%20We%20Think!%20I%27m%20interested%20in%20getting%20a%20landing%20page%20designed%20for%20%E2%82%B99%2C999." target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-black text-lg text-[#080808] transition-transform hover:scale-105" style={{ backgroundColor: YELLOW }}>
              Order Now — ₹9,999 <ArrowRight size={17} />
            </a>
            <a href="https://wa.me/919853545441?text=Hi%20We%20Think!%20I%27m%20interested%20in%20getting%20a%20landing%20page%20designed%20for%20%E2%82%B99%2C999." target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-base text-white transition-all hover:scale-105" style={{ backgroundColor: "#25D366", boxShadow: "0 4px 24px rgba(37,211,102,0.35)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
          <p className="text-white/25 text-[11px] mt-8 font-mono tracking-wide">
            24-hour delivery guarantee &nbsp;·&nbsp; Full Figma files &nbsp;·&nbsp; 2 revision rounds included
          </p>
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────────────────────── */}
      <section id="faq" className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-5">
          <div className="mb-14 text-center">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>FAQ</p>
            <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)]">Good Questions.</h2>
          </div>
          <div className="divide-y divide-border">
            {faqs.map(({ q, a }, i) => (
              <div key={i}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left gap-4 group">
                  <span className="font-semibold text-sm lg:text-base group-hover:text-foreground transition-colors">{q}</span>
                  <ChevronDown size={16} className={`flex-shrink-0 text-muted-foreground transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <div className="pb-6 text-sm text-muted-foreground leading-relaxed">{a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── About page ────────────────────────────────────────────────── */
function AboutPage() {
  const { isDark } = useOutletContext<ThemeCtx>();

  const team = [
    { name: "Arjun Sharma", role: "Founder & Creative Director", img: "1519085360753-af0119f7cbe7", bio: "10+ years in brand and digital design. Obsessed with the gap between beautiful design and real conversion." },
    { name: "Priya Nair",   role: "Lead UX Designer",            img: "1573496359142-b8d87734a5a2", bio: "Ex-Zomato. Specialises in above-the-fold clarity and mobile-first conversion patterns that actually work." },
    { name: "Karan Mehta",  role: "Development Lead",            img: "1560250097-0b93528c311a",   bio: "Framer and Webflow expert. Turns Figma files into pixel-perfect, production-ready pages in hours." },
  ];

  const values = [
    { title: "Speed Without Shortcuts", desc: "24-hour delivery is a constraint, not an excuse. We've built a system that produces great work fast — not rushed work.", emoji: "⚡" },
    { title: "Conversion First",        desc: "Every layout decision is measured against one question: will this make more people click? Beauty is secondary.",           emoji: "🎯" },
    { title: "Total Transparency",      desc: "You see the Figma file before we build. You see the preview before we deliver. No surprises, no scope creep.",           emoji: "🔍" },
  ];

  return (
    <main className="bg-background text-foreground">

      {/* About Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: isDark
            ? `radial-gradient(ellipse 55% 65% at 92% 8%, rgba(24,20,59,0.95) 0%, transparent 52%), radial-gradient(ellipse 40% 50% at 4% 75%, rgba(255,233,90,0.12) 0%, transparent 55%)`
            : `radial-gradient(ellipse 55% 65% at 92% 8%, rgba(24,20,59,0.05) 0%, transparent 52%), radial-gradient(ellipse 40% 50% at 4% 75%, rgba(255,233,90,0.18) 0%, transparent 55%)`,
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-5">
          <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>About We Think</p>
          <h1 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(2.6rem,7vw,5rem)] mb-6 max-w-3xl">
            We Design Pages<br />That Make People Buy.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-12">
            A small, intensely focused team of designers and developers based in Bangalore. We built We Think because great products deserve pages that match their quality.
          </p>
          <div className="flex flex-wrap gap-10 border-t border-border pt-10">
            {[["500+","Pages Delivered"],["24hr","Avg. Turnaround"],["94%","Conversion Lift"],["₹9,999","Flat Rate"]].map(([val, label]) => (
              <div key={label}>
                <p className="font-display font-black text-[2.2rem] leading-none" style={{ color: YELLOW }}>{val}</p>
                <p className="text-[11px] text-muted-foreground mt-1.5 uppercase tracking-wider font-mono">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Our Story</p>
            <h2 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(1.8rem,4vw,2.8rem)] mb-6">
              Born From Frustration<br />With Slow Agencies.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
              We started We Think after watching too many promising products fail because their landing pages couldn't communicate the value. Founders were spending ₹2–5 lakhs on agency work, waiting 6–8 weeks, and still getting pages that didn't convert.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
              We knew there was a better way. By building a tight, repeatable design system and pairing it with a rigorous brief process, we deliver conversion-optimised pages in 24 hours — at a price any founder can say yes to.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Since 2023, we've delivered 500+ pages for founders, D2C brands, SaaS products, and service businesses across India.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-border bg-muted" style={{ height: "420px" }}>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=480&fit=crop&crop=center&auto=format" alt="We Think team collaborating" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14 text-center">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Our Values</p>
            <h2 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(1.8rem,4vw,2.8rem)]">What We Stand For.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map(({ title, desc, emoji }, i) => (
              <div key={i} className="p-7 rounded-2xl border border-border bg-card hover:border-[#ffe95a]/40 transition-colors duration-300">
                <div className="text-3xl mb-5">{emoji}</div>
                <h3 className="font-display font-black text-base uppercase tracking-tight mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>The Team</p>
            <h2 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(1.8rem,4vw,2.8rem)]">
              Small Team.<br />Serious Craft.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map(({ name, role, img, bio }, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden group">
                <div className="h-64 overflow-hidden bg-muted">
                  <img src={`https://images.unsplash.com/photo-${img}?w=420&h=320&fit=crop&crop=faces,top&auto=format`} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <p className="font-display font-black text-base uppercase tracking-tight leading-tight">{name}</p>
                  <p className="text-[11px] font-mono uppercase tracking-wider mt-1 mb-3" style={{ color: YELLOW }}>{role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(2rem,5vw,3.5rem)] mb-4">
            Ready For Your<br />Landing Page?
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed text-sm">Tell us about your product. A conversion-ready page, live in 24 hours.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/919853545441?text=Hi%20We%20Think!%20I%27m%20interested%20in%20getting%20a%20landing%20page%20for%20%E2%82%B99%2C999." target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-black text-[#080808] text-sm hover:scale-105 transition-transform"
              style={{ backgroundColor: YELLOW, boxShadow: "0 4px 24px rgba(255,233,90,0.28)" }}>
              Get Started — ₹9,999 <ArrowRight size={15} />
            </a>
            <Link to="/" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm border border-border hover:bg-muted transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ─── Router ────────────────────────────────────────────────────── */
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
    ],
  },
]);

/* ─── App entry ─────────────────────────────────────────────────── */
export default function App() {
  return <RouterProvider router={router} />;
}
