import { useState, useEffect, useRef } from "react";
import { Analytics } from "@vercel/analytics/react";
import grainBankThumb from "@/imports/Screenshot_2026-06-05_at_3.18.25_PM.png";
import imgCareerCognizance from "@/imports/Career_Cognizance.png";
import imgSomHealthcare from "@/imports/som_healthcare.png";
import imgHanddy from "@/imports/Screenshot_2026-06-05_at_11.56.53_PM.png";
import imgMzxFitness from "@/imports/mzxfitness.png";
import imgMetalPe from "@/imports/metalpe.png";
import anithaAvatar from "@/imports/1763543064299.png";
import {
  RouterProvider, createBrowserRouter, Outlet,
  Link, useNavigate, useLocation, useOutletContext,
} from "react-router";
import {
  ArrowRight, Play, ChevronDown,
  Check, Clock, Layout, Target, BarChart3,
  Smartphone, Palette, TrendingUp, Award,
  Menu, X, Zap,
  FileText, PenTool, Code2, Eye, Send,
} from "lucide-react";
import { PrivacyPage } from "./components/PrivacyPage";
import { TermsPage } from "./components/TermsPage";
import { RefundPage } from "./components/RefundPage";
import { AdminLogin } from "./components/admin/AdminLogin";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { AdminLeadManagement } from "./components/admin/AdminLeadManagement";
import { LeadForm } from "./components/LeadForm";

/* ─── Constants ─────────────────────────────────────────────────── */
const YELLOW = "#ffe95a";
const NAVY   = "#18143b";
const DARK   = "#080808";

type ThemeCtx = { isDark: boolean; setIsDark: (v: boolean) => void };

/* ─── Data ──────────────────────────────────────────────────────── */
const services = [
  { image: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", title: "Landing Page Design",    desc: "Pixel-perfect pages built to convert from the first fold — every element earns its place." },
  { image: "https://images.unsplash.com/photo-1758873271740-f1fd6c6f1524?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", title: "Conversion Strategy",    desc: "CRO principles baked into every headline, button, and layout decision we make." },
  { image: "https://images.unsplash.com/photo-1592890288564-76628a30a657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", title: "Mobile-First Build",     desc: "Flawless on every screen, from 320px to 4K. No compromises on the experience." },
  { image: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", title: "Analytics Integration",  desc: "GA4, Hotjar, Meta Pixel — wired, verified, and ready the moment we hand over the files." },
  { image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", title: "Brand-Aligned Design",   desc: "We match your brand voice while amplifying your offer. No templates that look off-brand." },
  { image: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", title: "24-Hour Delivery",        desc: "Live page in one business day. No waitlists, no follow-up emails, no delays." },
];

const caseStudies = [
  {
    client: "Career Cognizance",
    category: "Career Consulting",
    tag: "Framer · Landing Page",
    detail: "Built a sharp, conversion-focused landing page for this career consultation firm. Clean hierarchy, strong CTAs, and a mobile-first layout that communicates trust immediately.",
    localImage: imgCareerCognizance,
    badge: "#a3e635",
    url: "https://brown-path-975157.framer.app/",
  },
  {
    client: "MetalPe",
    category: "Fintech · B2B",
    tag: "Product Landing Page",
    detail: "Landing page for MetalPe's B2B gold & silver marketplace — live price tickers, app download CTA, and a supply-chain pitch built to convert precious metal traders.",
    localImage: imgMetalPe,
    badge: "#fbbf24",
    url: "https://metalpe.vercel.app/",
  },
  {
    client: "Handdy",
    category: "SaaS · B2B",
    tag: "Product Landing Page",
    detail: "Landing page for Handdy's employee monitoring & time tracking platform — clear feature hierarchy, trust signals, and a trial CTA flow built to convert free-plan signups.",
    localImage: imgHanddy,
    badge: "#fb923c",
    url: "https://www.handdy.com",
  },
  {
    client: "MZX Fitness",
    category: "Health & Wellness",
    tag: "Webinar Landing Page",
    detail: "Dark, high-impact landing page for MZX Fitness's ergonomics & posture webinar — bold typography, video thumbnail, and a single-focus CTA that drives free registrations.",
    localImage: imgMzxFitness,
    badge: "#f472b6",
    url: "https://mzxfitness.vercel.app",
  },
  {
    client: "Som Healthcare",
    category: "Healthcare",
    tag: "Full Website · Multi-page",
    detail: "End-to-end website for Som Healthcare — department listings, doctor profiles, appointment flow, and a patient-first design optimised for local search and trust.",
    localImage: imgSomHealthcare,
    badge: "#60a5fa",
    url: "https://somhealthcare.in/",
  },
];

const testimonials = [
  {
    type: "youtube" as const,
    youtubeId: "EpNFEjGEjYI",
    name: "Anitha",
    role: "Client, Career Cognizance",
    localAvatar: anithaAvatar,
    quote: "We went from 1.2% to 6.8% conversion rate in the first week. The page WeThink built didn't just look great — it actually sold.",
  },
  {
    type: "youtube" as const,
    youtubeId: "98BjStRfwGs",
    name: "Deepak Kumar",
    role: "Client, On Road Mobile App",
    avatar: "1583071299210-c6c113f4ac91",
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
  { q: "How many pages will I get?",            a: "One landing page, plus About Us and Contact Us pages included — three pages total. Additional pages beyond these are available at a flat per-page rate." },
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
function Header(_: ThemeCtx) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  const sectionNav = [
    ["Services",     "services"],
    ["Why Us",       "why-us"],
    ["Case Studies", "case-studies"],
    ["FAQ",          "faq"],
  ] as const;

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10" style={{ backgroundColor: "#1a1a1a" }}>
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-[1.6rem] font-black leading-none text-white" style={{ letterSpacing: 0 }}>
          We<span style={{ color: YELLOW, marginLeft: '4px' }}>Think</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="transition-colors text-white/55 hover:text-white">Home</Link>
          {sectionNav.map(([label, id]) => (
            <SectionLink key={id} id={id} className="transition-colors text-white/55 hover:text-white">
              {label}
            </SectionLink>
          ))}
          <Link to="/about" className="transition-colors text-white/55 hover:text-white">About</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const event = new CustomEvent('openLeadForm');
              window.dispatchEvent(event);
            }}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-[12px] text-sm font-medium text-[#080808] cursor-pointer transition-all hover:scale-105 hover:brightness-110"
            style={{ backgroundColor: YELLOW }}>
            Get Started <ArrowRight size={13} />
          </button>
          <button className="md:hidden w-9 h-9 flex items-center justify-center text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-white/10 px-5 py-4 flex flex-col gap-4" style={{ backgroundColor: "#1a1a1a" }}>
          <Link to="/" onClick={close} className="text-sm font-medium">Home</Link>
          {sectionNav.map(([label, id]) => (
            <SectionLink key={id} id={id} onClick={close} className="text-sm font-medium">{label}</SectionLink>
          ))}
          <Link to="/about" onClick={close} className="text-sm font-medium">About</Link>
          <button
            onClick={() => {
              close();
              const event = new CustomEvent('openLeadForm');
              window.dispatchEvent(event);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[12px] text-sm font-medium text-[#080808] w-fit cursor-pointer transition-all hover:scale-105 hover:brightness-110"
            style={{ backgroundColor: YELLOW }}>
            Get Started <ArrowRight size={13} />
          </button>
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
    <footer className="relative border-t border-border" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${YELLOW} 20%, ${YELLOW} 80%, transparent)` }} />

      <div className="relative max-w-7xl mx-auto px-5 pt-20 pb-8">

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

          {/* Brand section - larger */}
          <div className="md:col-span-5">
            <Link to="/" className="font-display text-[2rem] font-black leading-none block mb-5" style={{ letterSpacing: 0 }}>
              <span style={{ color: '#ffffff' }}>We</span><span style={{ color: YELLOW, marginLeft: '4px' }}>Think</span>
            </Link>
            <p className="text-base text-muted-foreground max-w-sm leading-relaxed mb-6">
              High-conversion landing pages delivered in 24 hours. Built for founders, marketers, and brands who need results — fast.
            </p>

            {/* CTA Button */}
            <Link
              to="/?form=open"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => {
                  const event = new CustomEvent('openLeadForm');
                  window.dispatchEvent(event);
                }, 300);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[12px] font-medium text-sm cursor-pointer transition-all hover:scale-105 hover:brightness-110"
              style={{ backgroundColor: YELLOW, color: DARK, boxShadow: `0 4px 20px rgba(255,233,90,0.25)` }}>
              Start Your Project <ArrowRight size={14} />
            </Link>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-8">
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">Follow Us</p>
              <div className="flex gap-2">
                {[
                  { name: 'Twitter', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                  { name: 'LinkedIn', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                  { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
                ].map(({ name, icon }) => (
                  <a key={name} href="#"
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-border hover:border-[#ffe95a] bg-card transition-all hover:scale-110"
                    title={name}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-muted-foreground">
                      <path d={icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links sections */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div>
              <p className="font-black text-sm mb-5 uppercase tracking-wider" style={{ color: YELLOW }}>Quick Links</p>
              <ul className="flex flex-col gap-3 text-sm">
                {sectionLinks.map(([label, id]) => (
                  <li key={id}>
                    <SectionLink id={id} className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group">
                      <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-[#ffe95a] transition-colors" />
                      {label}
                    </SectionLink>
                  </li>
                ))}
                <li>
                  <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-[#ffe95a] transition-colors" />
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="font-black text-sm mb-5 uppercase tracking-wider" style={{ color: YELLOW }}>Contact</p>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <a href="mailto:hello@wethink.in" className="text-muted-foreground hover:text-foreground transition-colors">
                    hello@wethink.in
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/919853545441" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    +91 98535 45441
                  </a>
                </li>
                <li className="text-muted-foreground pt-2">
                  Bangalore, India
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="font-black text-sm mb-5 uppercase tracking-wider" style={{ color: YELLOW }}>Legal</p>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-[#ffe95a] transition-colors" />
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-[#ffe95a] transition-colors" />
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/refund" className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-[#ffe95a] transition-colors" />
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-muted-foreground font-mono">
            © 2026 WeThink. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold"
              style={{ backgroundColor: 'rgba(255,233,90,0.1)', border: '1px solid rgba(255,233,90,0.2)', color: YELLOW }}>
              <Clock size={10} />
              24-Hour Delivery
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold"
              style={{ backgroundColor: 'rgba(255,233,90,0.1)', border: '1px solid rgba(255,233,90,0.2)', color: YELLOW }}>
              <Award size={10} />
              500+ Pages Delivered
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Root layout ───────────────────────────────────────────────── */
function Root() {
  const [isDark, setIsDark] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    const handleOpenForm = () => setShowLeadForm(true);
    window.addEventListener('openLeadForm', handleOpenForm);
    return () => window.removeEventListener('openLeadForm', handleOpenForm);
  }, []);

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
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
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
      <LeadForm isOpen={showLeadForm} onClose={() => setShowLeadForm(false)} />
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
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden" style={{ backgroundColor: "#1a1a1a" }}>

        <div className="relative z-10 max-w-7xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full">
          <div>
            <div className="fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold mb-6 uppercase tracking-wider"
              style={{
                border:          "1px solid rgba(255,233,90,0.25)",
                backgroundColor: "rgba(255,233,90,0.08)",
                color:           "rgba(255,255,255,0.65)",
              }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: YELLOW }} />
              24-Hour Delivery · Slots Open
            </div>

            <h1 className="fade-up-d1 font-display font-black leading-none tracking-tighter mb-5 text-[clamp(2.6rem,6.5vw,5rem)] uppercase text-white">
              Your Landing<br />
              Page In<br />
              <span
                className="inline-block -skew-x-2 px-3 py-0.5 mt-1 italic"
                style={{ background: YELLOW, color: DARK, borderRadius: "4px", boxShadow: `0 0 48px rgba(255,233,90,0.40)` }}
              >24 Hours.</span><br />
              Guaranteed.
            </h1>

            <p className="fade-up-d2 text-base lg:text-lg max-w-md mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.50)" }}>
              WeThink builds high-conversion landing pages that turn visitors into customers — fast, focused, and engineered around your offer.
            </p>

            <div className="fade-up-d3 flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => {
                  const event = new CustomEvent('openLeadForm');
                  window.dispatchEvent(event);
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] font-medium text-[#080808] text-sm cursor-pointer transition-all hover:scale-105 hover:brightness-110"
                style={{ backgroundColor: YELLOW, boxShadow: "0 4px 32px rgba(255,233,90,0.45)" }}>
                Start My Page Now <ArrowRight size={15} />
              </button>
              <SectionLink id="case-studies" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] font-medium text-sm cursor-pointer transition-all hover:scale-105 hover:bg-white/10 text-white" style={{ border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "rgba(255,255,255,0.05)" }}>
                See Our Work
              </SectionLink>
            </div>
          </div>

          <div className="relative">
            <div className="card-glow absolute inset-[-14px] rounded-3xl" />
            <div className="relative rounded-2xl overflow-hidden"
              style={{ backgroundColor: "#141420", border: "1px solid rgba(255,233,90,0.18)" }}>
              <div className="absolute top-0 left-0 right-0 h-[2px] z-10"
                style={{ background: `linear-gradient(90deg, transparent, ${YELLOW} 40%, ${YELLOW} 60%, transparent)` }} />
              <img
                src="https://images.unsplash.com/photo-1758874383777-c978aeae4ef3?w=720&h=520&fit=crop&crop=faces,top&auto=format"
                alt="WeThink designer working on a high-converting landing page"
                className="w-full h-auto block opacity-90"
              />
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11px] font-bold"
                style={{ backgroundColor: "rgba(8,8,8,0.80)", border: "1px solid rgba(255,255,255,0.10)", backdropFilter: "blur(8px)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live in 24 hrs
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl px-4 py-3 z-10"
              style={{
                backgroundColor: "rgba(20,20,32,0.95)",
                border: "1px solid rgba(255,233,90,0.22)",
                backdropFilter: "blur(14px)", boxShadow: "0 8px 32px rgba(0,0,0,0.40)",
              }}>
              <p className="text-[10px] mb-1 uppercase tracking-widest font-mono" style={{ color: "rgba(255,255,255,0.40)" }}>Conversion Lift</p>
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

      {/* ─── TRUSTED BY ──────────────────────────────────────────────── */}
      <section className="py-10 border-y border-border overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto px-5 mb-6 text-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by brands across India
          </p>
        </div>
        <div className="relative">
          {/* fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10" style={{ background: "linear-gradient(to right, var(--background), transparent)" }} />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10" style={{ background: "linear-gradient(to left, var(--background), transparent)" }} />
          {/* marquee track */}
          <div className="flex" style={{ animation: "marquee 28s linear infinite" }}>
            {[
              { src: "https://wethink.co.in/handdy.png",             alt: "Handdy" },
              { src: "https://wethink.co.in/ergos.jpg",              alt: "Ergos" },
              { src: "https://wethink.co.in/salesgush.png",          alt: "SalesGush" },
              { src: "https://wethink.co.in/fetchbig.png",           alt: "FetchBig" },
              { src: "https://wethink.co.in/metal_pay.png",          alt: "Metal Pay" },
              { src: "https://wethink.co.in/careercognizance.jpg",   alt: "Career Cognizance" },
              { src: "https://wethink.co.in/adidhi.jpg",             alt: "Adidhi" },
              /* duplicate for seamless loop */
              { src: "https://wethink.co.in/handdy.png",             alt: "Handdy" },
              { src: "https://wethink.co.in/ergos.jpg",              alt: "Ergos" },
              { src: "https://wethink.co.in/salesgush.png",          alt: "SalesGush" },
              { src: "https://wethink.co.in/fetchbig.png",           alt: "FetchBig" },
              { src: "https://wethink.co.in/metal_pay.png",          alt: "Metal Pay" },
              { src: "https://wethink.co.in/careercognizance.jpg",   alt: "Career Cognizance" },
              { src: "https://wethink.co.in/adidhi.jpg",             alt: "Adidhi" },
            ].map(({ src, alt }, i) => (
              <div key={i} className="shrink-0 flex items-center justify-center px-10" style={{ minWidth: 160, height: 56 }}>
                <img
                  src={src}
                  alt={alt}
                  className="max-h-9 w-auto object-contain transition-all duration-300 hover:opacity-100"
                  style={{ filter: "grayscale(1)", opacity: 0.45 }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR PROCESS ─────────────────────────────────────────────── */}
      <section id="process" className="py-24 bg-background border-y border-border overflow-hidden">
        <div className="max-w-5xl mx-auto px-5">

          {/* Header */}
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Our Process</p>
              <h2 className="font-display font-black tracking-tighter uppercase leading-none text-foreground text-[clamp(2rem,5vw,3.5rem)]">
                From Brief<br />To Live.
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-[220px] leading-relaxed pb-1">
              Five steps. One business day. Zero hand-holding required.
            </p>
          </div>

          {/* Steps */}
          <div className="divide-y divide-border">
            {[
              { title: "Requirement",      time: "Hour 0",      tag: "Brief",     icon: FileText, desc: "Share your brief, brand assets, and offer. A 15-min form or a quick call — we capture everything we need to start." },
              { title: "Figma Design",     time: "Hours 1–8",   tag: "Design",    icon: PenTool,  desc: "Our designer builds the full page in Figma — layout, copy hierarchy, visual system, and conversion structure." },
              { title: "Framer / Webflow", time: "Hours 8–18",  tag: "Dev",       icon: Code2,    desc: "The approved design goes live — fully responsive, interaction-ready, and engineered for performance." },
              { title: "Review",           time: "Hours 18–22", tag: "Revisions", icon: Eye,      desc: "You get a live preview link. Two revision rounds included — we refine until it's exactly right." },
              { title: "Delivery",         time: "Hour 24",     tag: "Done ✓",    icon: Send,     desc: "Full handoff — live URL, Figma source files, and a Loom walkthrough. One landing page with About Us/Contact Us included. All within 24 hours. Guaranteed.", highlight: true },
            ].map(({ title, time, tag, icon: Icon, desc, highlight }, i) => (
              <div key={i} className="group relative flex items-start gap-5 sm:gap-8 py-7 transition-colors duration-200 hover:bg-muted/40 -mx-5 px-5 rounded-xl">

                {/* Step number */}
                <div className="shrink-0 w-10 text-right pt-0.5">
                  <span className="font-display font-black text-[1.6rem] leading-none tabular-nums"
                    style={{ color: highlight ? YELLOW : "var(--border)", WebkitTextStroke: highlight ? "0" : "1px var(--border)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Icon */}
                <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5 border"
                  style={{
                    backgroundColor: highlight ? YELLOW : "var(--muted)",
                    borderColor: highlight ? YELLOW : "var(--border)",
                  }}>
                  <Icon size={16} style={{ color: highlight ? DARK : "var(--muted-foreground)" }} />
                </div>

                {/* Yellow accent bar */}
                <div className="shrink-0 w-0.5 self-stretch rounded-full mt-1"
                  style={{ backgroundColor: highlight ? YELLOW : "var(--border)", opacity: highlight ? 1 : 0.5 }} />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-display font-black text-base uppercase tracking-tight text-foreground">{title}</h3>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: highlight ? YELLOW : "var(--muted)", color: highlight ? DARK : "var(--muted-foreground)" }}>
                      {tag}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>

                {/* Time stamp */}
                <div className="shrink-0 hidden sm:block pt-0.5">
                  <span className="text-[11px] font-mono font-bold tabular-nums"
                    style={{ color: highlight ? YELLOW : "var(--muted-foreground)" }}>
                    {time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 rounded-2xl border border-border bg-card">
            <div>
              <p className="font-display font-black text-base uppercase tracking-tight text-foreground">Ready to start?</p>
              <p className="text-sm text-muted-foreground mt-0.5">Brief to delivery in one business day.</p>
            </div>
            <button
              onClick={() => {
                const event = new CustomEvent('openLeadForm');
                window.dispatchEvent(event);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] font-medium text-sm whitespace-nowrap cursor-pointer transition-all hover:scale-105 hover:brightness-110"
              style={{ backgroundColor: YELLOW, color: DARK, boxShadow: `0 4px 20px rgba(255,233,90,0.28)` }}>
              Start the Process <ArrowRight size={14} />
            </button>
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
            {services.map(({ image, title, desc }, i) => (
              <div key={i} className="group rounded-2xl border border-border bg-card hover:border-[#ffe95a]/60 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-black text-lg tracking-tight mb-2 uppercase">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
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
              <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Why WeThink</p>
              <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)] mb-6">
                We're Not An<br />Agency. We're A<br />Machine.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-sm lg:text-base">
                Traditional agencies take weeks and charge lakhs. WeThink delivers a battle-tested, conversion-engineered page in one business day — at a fraction of the cost. No account managers, no fluff.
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

      {/* ���── CASE STUDIES ────────────────────────────────────────────── */}
      <section id="case-studies" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14">
            <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Case Studies</p>
            <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)]">
              Results That Speak<br />For Themselves.
            </h2>
          </div>
          {(() => {
            const [featured, ...rest] = caseStudies;
            const LiveBadge = ({ url }: { url: string }) => (
              <a href={url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-sm transition-opacity hover:opacity-80"
                style={{ backgroundColor: "rgba(8,8,8,0.70)", color: "#fff", border: "1px solid rgba(255,255,255,0.12)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                Live Site
              </a>
            );
            return (
              <>
              <div className="flex flex-col gap-6">

                {/* ── Featured card ─────────────────────────────────── */}
                <div className="group relative rounded-2xl border border-border overflow-hidden bg-card flex flex-col lg:flex-row hover:-translate-y-0.5 transition-all duration-300" style={{ minHeight: 360, boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
                  {/* Screenshot — left 60% */}
                  <div className="relative lg:w-[60%] shrink-0 p-4 lg:p-5 flex items-center" style={{ minHeight: 240 }}>
                    <div className="relative w-full overflow-hidden rounded-xl border border-border">
                      <img src={featured.localImage} alt={featured.client}
                        className="w-full h-auto object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="absolute top-7 right-7"><LiveBadge url={featured.url} /></div>
                  </div>

                  {/* Case Study Content — right */}
                  <div className="flex flex-col justify-between p-8 lg:p-10 gap-6">

                    {/* Header */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: YELLOW, color: DARK }}>Case Study</span>
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ backgroundColor: featured.badge, color: DARK }}>{featured.category}</span>
                      </div>
                      <h3 className="font-display font-black text-[clamp(1.6rem,2.8vw,2.4rem)] tracking-tight uppercase leading-none text-foreground">{featured.client}</h3>
                      <p className="text-[11px] font-mono text-muted-foreground mt-1">{featured.tag}</p>
                    </div>

                    {/* Challenge + Solution */}
                    <div className="flex flex-col gap-4">
                      <div>
                        <p className="text-[9px] font-mono font-black uppercase tracking-[0.18em] text-muted-foreground mb-1.5">The Challenge</p>
                        <p className="text-sm text-foreground/80 leading-relaxed">Career Cognizance needed a web presence that could immediately communicate expertise, earn trust, and convert first-time visitors into booked consultations — without feeling generic.</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-mono font-black uppercase tracking-[0.18em] text-muted-foreground mb-1.5">What We Built</p>
                        <p className="text-sm text-foreground/80 leading-relaxed">A Framer landing page with a sharp above-fold value prop, program highlights, social proof, and a callback CTA — structured to guide intent-driven visitors to act.</p>
                      </div>
                    </div>

                    {/* Outcome stats */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { val: "24hr", label: "Delivered In" },
                        { val: "Framer", label: "Platform" },
                        { val: "↑ 3×", label: "Lead Volume" },
                      ].map(({ val, label }) => (
                        <div key={label} className="rounded-xl p-3 border border-border bg-muted/50 text-center">
                          <p className="font-display font-black text-lg leading-none text-foreground">{val}</p>
                          <p className="text-[9px] font-mono text-muted-foreground mt-1 uppercase tracking-wider">{label}</p>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <a href={featured.url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-black transition-all hover:gap-3 w-fit text-foreground hover:text-[#ffe95a]">
                      View Live Site <ArrowRight size={13} />
                    </a>
                  </div>
                </div>

                {/* ── Rest — 2×2 grid ───────────────────────────────── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {rest.map(({ client, category, tag, detail, localImage, badge, url }, i) => (
                    <div key={i} className="group rounded-2xl border border-border overflow-hidden bg-card hover:-translate-y-1 transition-all duration-300">
                      <div className="relative overflow-hidden bg-muted" style={{ aspectRatio: "16/9" }}>
                        <img src={localImage} alt={`${client} website`}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute top-2.5 right-2.5"><LiveBadge url={url} /></div>
                        <div className="absolute bottom-2.5 left-2.5">
                          <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ backgroundColor: badge, color: DARK }}>{category}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="font-display font-black text-base leading-tight text-foreground">{client}</p>
                        <p className="text-[10px] font-mono text-muted-foreground mt-0.5 mb-3">{tag}</p>
                        <a href={url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold transition-all hover:gap-2 text-foreground hover:text-[#ffe95a]">
                          View Live <ArrowRight size={11} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* ── Get Started CTA ───────────────────────────────────── */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 rounded-2xl border border-border bg-card">
                <div>
                  <p className="font-display font-black text-lg tracking-tight text-foreground">Ready to see your brand here?</p>
                  <p className="text-sm text-muted-foreground mt-0.5">Your landing page, delivered in 24 hours.</p>
                </div>
                <button
                  onClick={() => {
                    const event = new CustomEvent('openLeadForm');
                    window.dispatchEvent(event);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] font-medium text-sm whitespace-nowrap cursor-pointer transition-all hover:scale-105 hover:brightness-110"
                  style={{ backgroundColor: YELLOW, color: DARK, boxShadow: `0 4px 20px rgba(255,233,90,0.28)` }}>
                  Get Started <ArrowRight size={14} />
                </button>
              </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* ─── VIDEO TESTIMONIALS ──────────────────────────────���───────── */}
      <section className="py-24 bg-muted/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-5">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>Testimonials</p>
              <h2 className="font-display font-black tracking-tight uppercase leading-none text-[clamp(2rem,5vw,3.5rem)]">Clients Don't Lie.</h2>
            </div>
            <div className="flex items-center gap-3 pb-1">
              <div className="flex -space-x-2">
                <img src={anithaAvatar} alt="Client" className="w-9 h-9 rounded-full object-cover bg-muted border-2 border-background" />
                <img src="https://images.unsplash.com/photo-1583071299210-c6c113f4ac91?w=48&h=48&fit=crop&crop=face&auto=format" alt="Client" className="w-9 h-9 rounded-full object-cover bg-muted border-2 border-background" />
                <img src="https://images.unsplash.com/photo-1589386417686-0d34b5903d23?w=48&h=48&fit=crop&crop=face&auto=format" alt="Client" className="w-9 h-9 rounded-full object-cover bg-muted border-2 border-background" />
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
                      src={"localAvatar" in t && t.localAvatar ? t.localAvatar : `https://images.unsplash.com/photo-${t.avatar}?w=56&h=56&fit=crop&crop=face&auto=format`}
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
            <button
              onClick={() => {
                const event = new CustomEvent('openLeadForm');
                window.dispatchEvent(event);
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-[12px] font-medium text-lg text-[#080808] cursor-pointer transition-all hover:scale-105 hover:brightness-110"
              style={{ backgroundColor: YELLOW }}>
              Order Now — ₹9,999 <ArrowRight size={17} />
            </button>
            <a href="https://wa.me/919853545441?text=Hi%20We%20Think!%20I%27m%20interested%20in%20getting%20a%20landing%20page%20designed%20for%20%E2%82%B99%2C999." target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[12px] font-medium text-base text-white cursor-pointer transition-all hover:scale-105 hover:brightness-110" style={{ backgroundColor: "#25D366", boxShadow: "0 4px 24px rgba(37,211,102,0.35)" }}>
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
    {
      name: "Robin Sharma",
      role: "Founder & Creative Director",
      img: "https://images.unsplash.com/photo-1766763845459-08a5a630da65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      bio: "10+ years in brand and digital design. Obsessed with the gap between beautiful design and real conversion.",
      expertise: ["Strategy", "Design", "CRO"]
    },
    {
      name: "Priya Nair",
      role: "Lead UX Designer",
      img: "https://images.unsplash.com/photo-1758600587815-b654d1405e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      bio: "Ex-Zomato. Specialises in above-the-fold clarity and mobile-first conversion patterns that actually work.",
      expertise: ["UX Design", "User Research", "Prototyping"]
    },
    {
      name: "Karan Mehta",
      role: "Development Lead",
      img: "https://images.unsplash.com/photo-1774437676976-655ad890b6ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      bio: "Framer and Webflow expert. Turns Figma files into pixel-perfect, production-ready pages in hours.",
      expertise: ["Framer", "Webflow", "React"]
    },
    {
      name: "Ananya Singh",
      role: "Conversion Strategist",
      img: "https://images.unsplash.com/photo-1739785248579-cd43cdaac06b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      bio: "Data-driven copywriter and CRO specialist. Every word is tested, every button placement is intentional.",
      expertise: ["Copywriting", "A/B Testing", "Analytics"]
    },
    {
      name: "Vikram Patel",
      role: "Brand Designer",
      img: "https://images.unsplash.com/photo-1766763845692-908815fbabd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      bio: "Visual identity expert. Creates brand systems that feel distinctive without sacrificing conversion performance.",
      expertise: ["Branding", "Visual Design", "Design Systems"]
    },
  ];

  const values = [
    { title: "Speed Without Shortcuts", desc: "24-hour delivery is a constraint, not an excuse. We've built a system that produces great work fast — not rushed work.", image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "Conversion First",        desc: "Every layout decision is measured against one question: will this make more people click? Beauty is secondary.",           image: "https://images.unsplash.com/photo-1758691737584-a8f17fb34475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "Total Transparency",      desc: "You see the Figma file before we build. You see the preview before we deliver. No surprises, no scope creep.",           image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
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
          <p className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full" style={{ backgroundColor: NAVY, color: YELLOW }}>About WeThink</p>
          <h1 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(2.6rem,7vw,5rem)] mb-6 max-w-3xl">
            We Design Pages<br />That Make People Buy.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-12">
            A small, intensely focused team of designers and developers based in Bangalore. We built WeThink because great products deserve pages that match their quality.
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
              We started WeThink after watching too many promising products fail because their landing pages couldn't communicate the value. Founders were spending ₹2–5 lakhs on agency work, waiting 6–8 weeks, and still getting pages that didn't convert.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
              We knew there was a better way. By building a tight, repeatable design system and pairing it with a rigorous brief process, we deliver conversion-optimised pages in 24 hours — at a price any founder can say yes to.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Since 2023, we've delivered 500+ pages for founders, D2C brands, SaaS products, and service businesses across India.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-border bg-muted" style={{ height: "420px" }}>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=480&fit=crop&crop=center&auto=format" alt="WeThink team collaborating" className="w-full h-full object-cover" />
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
            {values.map(({ title, desc, image }, i) => (
              <div key={i} className="group rounded-2xl border border-border bg-card hover:border-[#ffe95a]/40 transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-black text-base uppercase tracking-tight mb-3">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {team.map(({ name, role, img, bio, expertise }, i) => (
              <div key={i} className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-[#ffe95a]/60 hover:-translate-y-1 transition-all duration-300">
                {/* Photo */}
                <div className="relative h-80 overflow-hidden bg-muted">
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Hover overlay with bio */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-xs leading-relaxed">{bio}</p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display font-black text-base uppercase tracking-tight leading-tight mb-1">{name}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: YELLOW }}>{role}</p>

                  {/* Expertise tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {expertise.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-bold px-2 py-1 rounded-full bg-muted text-muted-foreground uppercase tracking-wider">
                        {skill}
                      </span>
                    ))}
                  </div>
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
            <Link
              to="/"
              onClick={() => {
                setTimeout(() => {
                  const event = new CustomEvent('openLeadForm');
                  window.dispatchEvent(event);
                }, 300);
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] font-medium text-[#080808] text-sm cursor-pointer transition-all hover:scale-105 hover:brightness-110"
              style={{ backgroundColor: YELLOW, boxShadow: "0 4px 24px rgba(255,233,90,0.28)" }}>
              Get Started — ₹9,999 <ArrowRight size={15} />
            </Link>
            <Link to="/" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] font-medium text-sm border border-border cursor-pointer transition-all hover:scale-105 hover:bg-muted">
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
      { path: "privacy", Component: PrivacyPage },
      { path: "terms", Component: TermsPage },
      { path: "refund", Component: RefundPage },
    ],
  },
  {
    path: "/admin",
    children: [
      { path: "login", Component: AdminLogin },
      { path: "dashboard", Component: AdminDashboard },
      { path: "leads", Component: AdminLeadManagement },
    ],
  },
]);

/* ──�� App entry ─────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Analytics />
    </>
  );
}
