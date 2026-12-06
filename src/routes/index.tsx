import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight, GraduationCap, Settings, Users, Briefcase, ShieldCheck, CalendarDays, MapPin, Star,
  Laptop, Wrench, BarChart3, PaintRoller, Zap, Leaf, LayoutGrid, Landmark, BookOpen, Phone, Mail,
  MessageCircle, Menu, X,
  Facebook, Twitter, Youtube, Instagram,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import news1 from "@/assets/news1.jpg";
import news2 from "@/assets/news2.jpg";
import ict from "@/assets/ict.jpg";
import business from "@/assets/business.jpg";
import interior from "@/assets/interior.jpg";
import agriculture from "@/assets/agriculture.jpg";
import mechanic from "@/assets/mechanic.jpg";
import mechanics from "@/assets/mechanics.jpg";
import energy from "@/assets/energy.jpg";
import other from "@/assets/other.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hargeisa Technical Institute — Skills Today, Better Tomorrow" },
      { name: "description", content: "Hargeisa Technical Institute offers eight technical and vocational departments since 1957. Apply now." },
      { property: "og:title", content: "Hargeisa Technical Institute" },
      { property: "og:description", content: "Technical and vocational education in Hargeisa, Somaliland since 1957." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["Home", "About", "Departments", "Admissions", "News & Events", "Contact"];
const ids = ["home", "about", "departments", "apply", "news", "contact"];
const PHONE = "672080964";
const PHONE_DISPLAY = "+252 67 208 0964";
const WHATSAPP_URL = "https://wa.me/252672080964";

const features = [
  { icon: GraduationCap, t: "Quality Education", d: "Experienced and dedicated instructors." },
  { icon: Settings, t: "Practical Skills", d: "Hands-on training for real-world experience." },
  { icon: Users, t: "Modern Facilities", d: "Well-equipped labs, workshops and classrooms." },
  { icon: Briefcase, t: "Better Opportunities", d: "Build your future with in-demand skills." },
  { icon: ShieldCheck, t: "Trusted Since 1957", d: "Over 67 years of service to the community." },
];

const depts: { icon: typeof Laptop; t: string; d: string; img?: string }[] = [
  { icon: Laptop, t: "ICT", d: "Computer Technology, Networking, Web & Software.", img: ict },
  { icon: Wrench, t: "Mechanic", d: "Automotive, Diesel, Machine and Auto Electrical.", img: mechanic },
  { icon: BarChart3, t: "Business", d: "Accounting, Marketing, Office Management.", img: business },
  { icon: PaintRoller, t: "Interior Design", d: "Design, Decoration, 3D Modeling.", img: interior },
  { icon: Settings, t: "General Mechanics", d: "Mechanical Engineering Basics and Workshop.", img: mechanics },
  { icon: Zap, t: "Energy", d: "Electrical, Solar and Renewable Energy.", img: energy },
  { icon: Leaf, t: "Agriculture", d: "Modern Farming, Animal Husbandry, Agribusiness.", img: agriculture },
  { icon: LayoutGrid, t: "Other Programs", d: "And more specialized courses...", img: other },
];

const stats = [
  { icon: Users, n: "10,000+", l: "Graduates" },
  { icon: Landmark, n: "67+", l: "Years of Excellence" },
  { icon: BookOpen, n: "8", l: "Departments" },
  { icon: Star, n: "100%", l: "Commitment to Quality" },
];

const news = [
  { img: news1, date: "Aug 20, 2025", t: "New Semester Begins", d: "We are excited to welcome all new and returning students for the 2025/2026 academic year." },
  { img: news2, date: "Aug 15, 2025", t: "Automotive Workshop Upgrade", d: "Our automotive department now has new equipment for better hands-on training." },
  { img: news1, date: "Aug 10, 2025", t: "Career Guidance Session", d: "Students attended a career guidance session to learn about future opportunities." },
  { img: about, date: "Aug 5, 2025", t: "Community Support", d: "HTI continues to support the local community through skills training and outreach." },
];

const btn = "inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors";

function Logo({ light }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`grid h-12 w-12 place-items-center rounded-full border-2 ${light ? "border-navy-foreground" : "border-primary text-primary"}`}>
        <GraduationCap className="h-6 w-6" />
      </div>
      <div className="leading-tight">
        <div className="text-sm font-extrabold uppercase tracking-wide">Hargeisa Technical<br />Institute</div>
        <div className={`text-[11px] ${light ? "opacity-70" : "text-muted-foreground"}`}>Skills Today • Better Tomorrow</div>
      </div>
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 text-primary">
          <Logo />
          <nav className="hidden gap-5 text-sm font-medium md:flex lg:gap-8">
            {nav.map((n, i) => (
              <a key={n} href={`#${ids[i]}`} className={`whitespace-nowrap py-1 hover:text-accent ${i === 0 ? "border-b-2 border-accent" : "text-foreground"}`}>{n}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <a href="#apply" className={`${btn} bg-primary text-primary-foreground hover:bg-accent`}>Apply Now <ArrowRight className="h-4 w-4" /></a>
            </span>
            <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-md border border-border text-primary md:hidden">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background md:hidden">
            <ul className="mx-auto max-w-7xl px-6 pb-2">
              {nav.map((n, i) => (
                <li key={n}>
                  <a href={`#${ids[i]}`} onClick={() => setMenuOpen(false)}
                    className="block border-b border-border py-3 text-sm font-medium text-foreground last:border-0 hover:text-accent">{n}</a>
                </li>
              ))}
            </ul>
            <a href="#apply" onClick={() => setMenuOpen(false)} className={`${btn} mx-6 mb-4 w-[calc(100%-3rem)] justify-center bg-primary text-primary-foreground hover:bg-accent`}>Apply Now <ArrowRight className="h-4 w-4" /></a>
          </nav>
        )}
      </header>

      <section id="home" className="relative">
        <img src={hero} alt="Hargeisa Technical Institute campus" width={1920} height={912} className="h-[520px] w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6 text-navy-foreground">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Welcome to</p>
          <h1 className="mt-3 max-w-lg text-5xl font-extrabold leading-tight">Hargeisa Technical Institute</h1>
          <p className="mt-5 max-w-md text-lg opacity-90">A leading technical and vocational institution since 1957, providing quality education and practical skills for a brighter future.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#departments" className={`${btn} bg-accent text-accent-foreground hover:bg-primary`}>Explore Our Departments <ArrowRight className="h-4 w-4" /></a>
            <a href="#about" className={`${btn} border border-navy-foreground hover:bg-navy-foreground/10`}>Learn More</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-5">
        {features.map((f) => (
          <div key={f.t} className="text-center">
            <f.icon className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-3 font-bold text-primary">{f.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
          </div>
        ))}
      </section>

      <section id="about" className="bg-muted py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_1.4fr_0.9fr]">
          <img src={about} alt="Institute building" loading="lazy" width={1024} height={640} className="rounded-lg shadow-card" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">About Us</p>
            <h2 className="mt-2 text-3xl font-extrabold text-primary">Building Skills, Shaping Futures</h2>
            <p className="mt-4 text-muted-foreground">Hargeisa Technical Institute (HTI) is a historic and respected vocational and technical education institution, established in 1957. We are committed to providing high-quality education and practical training that empowers young people with the skills they need to succeed in the workforce and contribute to the development of Somaliland and beyond.</p>
            <a href="#about" className={`${btn} mt-6 bg-accent text-accent-foreground hover:bg-primary`}>Our History <ArrowRight className="h-4 w-4" /></a>
          </div>
          <ul className="space-y-5 border-border lg:border-l lg:pl-8">
            {[[CalendarDays, "Founded", "1957"], [MapPin, "Location", "Hargeisa, Somaliland"], [Users, "Students", "Thousands of graduates"], [Star, "Motto", "Skills Today • Better Tomorrow"]].map(([I, a, b]) => {
              const Icon = I as typeof Star;
              return (
                <li key={a as string} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-icon-bg text-primary"><Icon className="h-5 w-5" /></span>
                  <div className="text-sm"><div className="text-muted-foreground">{a as string}</div><div className="font-medium">{b as string}</div></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="departments" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Our Departments</p>
            <h2 className="mt-2 text-3xl font-extrabold text-primary">Choose Your Path</h2>
            <p className="mt-3 max-w-md text-muted-foreground">We offer a wide range of technical and vocational programs designed to match industry needs and future opportunities.</p>
          </div>
          <a href="#departments" className={`${btn} border border-primary text-primary hover:bg-primary hover:text-primary-foreground`}>View All Departments <ArrowRight className="h-4 w-4" /></a>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {depts.map((d) => (
            <div key={d.t} className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition hover:-translate-y-1">
              {d.img && <img src={d.img} alt={`${d.t} department at Hargeisa Technical Institute`} loading="lazy" width={800} height={512} className="h-40 w-full object-cover" />}
              <div className="p-5">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-icon-bg text-primary group-hover:bg-primary group-hover:text-primary-foreground"><d.icon className="h-6 w-6" /></span>
                  <h3 className="font-bold text-primary">{d.t}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{d.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="flex items-center justify-center gap-4">
              <s.icon className="h-9 w-9" />
              <div><div className="text-2xl font-extrabold">{s.n}</div><div className="text-sm opacity-80">{s.l}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section id="apply" className="relative overflow-hidden">
        <img src={hero} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-cta-overlay" />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-12 text-navy-foreground">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Ready to start?</p>
            <h2 className="mt-2 text-3xl font-extrabold">Your Future Begins Here</h2>
            <p className="mt-3 max-w-md opacity-90">Join Hargeisa Technical Institute and gain the skills you need for a successful career.</p>
          </div>
          <div className="flex w-64 flex-col gap-3">
            <a href="#contact" className={`${btn} justify-center bg-accent text-accent-foreground hover:bg-primary`}>Apply Now <ArrowRight className="h-4 w-4" /></a>
            <a href="#contact" className={`${btn} justify-center border border-navy-foreground hover:bg-navy-foreground/10`}>Contact Us</a>
          </div>
        </div>
      </section>

      <section id="news" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-primary">Latest News & Events</h2>
            <p className="mt-1 text-sm text-muted-foreground">Stay updated with our latest news, events and announcements.</p>
          </div>
          <a href="#news" className="flex items-center gap-1 text-sm font-semibold text-accent">View All News <ArrowRight className="h-4 w-4" /></a>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {news.map((n) => (
            <article key={n.t} className="overflow-hidden rounded-lg border border-border bg-card shadow-card">
              <img src={n.img} alt={n.t} loading="lazy" width={1024} height={656} className="h-40 w-full object-cover" />
              <div className="p-4">
                <p className="text-xs text-muted-foreground">{n.date}</p>
                <h3 className="mt-1 font-bold text-primary">{n.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{n.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-whatsapp-foreground shadow-lg transition hover:scale-105">
        <MessageCircle className="h-5 w-5" /> WhatsApp
      </a>
      <footer id="contact" className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
          <Logo light />
          <div>
            <h4 className="font-bold">Quick Links</h4>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm opacity-80">
              {nav.map((n, i) => <li key={n}><a href={`#${ids[i]}`} className="hover:opacity-100">{n}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Contact Us</h4>
            <ul className="mt-3 space-y-2 text-sm opacity-80">
              <li className="flex gap-2"><MapPin className="h-4 w-4" /> Hargeisa, Somaliland</li>
              <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /><a href={`tel:+252${PHONE}`} className="hover:opacity-100">{PHONE_DISPLAY}</a></li>
              <li className="flex gap-2"><Mail className="h-4 w-4" /> info@hargeisatech.edu.so</li>
              <li className="flex gap-2"><MessageCircle className="h-4 w-4 shrink-0" /><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-100">WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Follow Us</h4>
            <div className="mt-3 flex gap-3">
              {[Facebook, Twitter, Youtube, Instagram].map((I, i) => (
                <a key={i} href="#" aria-label="Social link" className="grid h-9 w-9 place-items-center rounded-md border border-navy-foreground/40 hover:bg-navy-foreground/10"><I className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-navy-foreground/15 py-4 text-center text-xs opacity-70">© 2025 Hargeisa Technical Institute. All rights reserved.</div>
      </footer>
    </div>
  );
}
