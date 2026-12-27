"use client";
import { useEffect, useState } from "react";
import { motion, animate, useReducedMotion } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUp, Download, Compass, Mail, Phone, MapPin, Linkedin, Github, ShieldCheck, ExternalLink, GraduationCap, Briefcase, Network, UserRound, Award, FolderGit2, Trophy, Milestone, Router, Server, Shield, Activity, Sparkles, Cable, LockKeyhole, Laptop, Plane, Bike, Cpu, Wrench, Route, MonitorCog } from "lucide-react";
import { site, about, education, experience, certifications, skills, projects, achievements, timeline } from "@/data/site";

const nav = ["about", "education", "experience", "certifications", "projects"];
const label = (s: string) => (s === "journey" ? "Timeline" : s[0].toUpperCase() + s.slice(1));
const ph = (v: string, t = "Not provided yet") => v || t;
const sectionIcons: Record<string, React.ReactNode> = {
  about: <UserRound size={20} />, education: <GraduationCap size={20} />, experience: <Briefcase size={20} />,
  certifications: <Award size={20} />, skills: <Network size={20} />, projects: <FolderGit2 size={20} />,
  achievements: <Trophy size={20} />, journey: <Milestone size={20} />, contact: <Mail size={20} />
};
const bioIcons = [<Network size={17} />, <Router size={17} />, <Server size={17} />, <Shield size={17} />];
const interestIcons: Record<string, React.ReactNode> = {
  "Network & System Administration": <Network size={16} />,
  "Cisco": <Router size={16} />,
  "MikroTik": <Cable size={16} />,
  "Routing & Switching": <Route size={16} />,
  "IT Infrastructure": <Server size={16} />,
  "Network Security": <Shield size={16} />,
  "Firewall & Access Control": <LockKeyhole size={16} />,
  "IT Security Fundamentals": <ShieldCheck size={16} />,
  "Troubleshooting": <Activity size={16} />,
  "Basic Linux": <Laptop size={16} />,
};
const personalIcons: Record<string, React.ReactNode> = {
  "Traveling": <Plane size={19} />,
  "Bike Riding": <Bike size={19} />,
  "Exploring New Technologies": <Cpu size={19} />,
  "Troubleshooting Technical Problems": <Wrench size={19} />,
};

function Counter({ to, decimals = 0, prefix = "" }: { to: number; decimals?: number; prefix?: string }) {
  const [v, setV] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [to, reduce]);
  return <>{prefix}{v.toFixed(decimals)}</>;
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="portfolio-section relative mx-auto max-w-6xl px-5 py-14 sm:py-16">
      <h2 className="flex items-center font-display text-3xl font-semibold tracking-tight sm:text-4xl"><span className="section-icon">{sectionIcons[id] || <Activity size={20} />}</span>{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      <div className="mt-7 sm:mt-8">{children}</div>
    </section>
  );
}

function Chips({ items, active, onPick }: { items: string[]; active: string; onPick: (s: string) => void }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter">
      {items.map((i) => (
        <button key={i} onClick={() => onPick(i)} aria-pressed={active === i}
          className={`rounded-full border px-4 py-1.5 text-sm transition ${active === i ? "border-cyan bg-cyan/15 text-cyan" : "border-line text-muted hover:text-fg"}`}>{i}</button>
      ))}
    </div>
  );
}

function ContactForm() {
  const [st, setSt] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [errs, setErrs] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
    const x: Record<string, string> = {};
    if (!d.name.trim()) x.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) x.email = "Enter a valid email address.";
    if (!d.subject.trim()) x.subject = "Enter a subject.";
    if (d.message.trim().length < 10) x.message = "Write at least 10 characters.";
    setErrs(x);
    if (Object.keys(x).length) return;
    setSt("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setSt("ok"); setMsg("Message sent. I will reply by email."); f.reset();
    } catch (er) { setSt("err"); setMsg(er instanceof Error ? er.message : "Could not send message."); }
  }
  const field = "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-fg placeholder:text-muted/60";
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {(["name", "email", "subject"] as const).map((n) => (
        <div key={n}>
          <label htmlFor={n} className="mb-1 block text-sm text-muted">{label(n)}</label>
          <input id={n} name={n} type={n === "email" ? "email" : "text"} className={field} aria-invalid={!!errs[n]} aria-describedby={errs[n] ? `${n}-e` : undefined} />
          {errs[n] && <p id={`${n}-e`} className="mt-1 text-sm text-red-400">{errs[n]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-1 block text-sm text-muted">Message</label>
        <textarea id="message" name="message" rows={5} className={field} aria-invalid={!!errs.message} aria-describedby={errs.message ? "message-e" : undefined} />
        {errs.message && <p id="message-e" className="mt-1 text-sm text-red-400">{errs.message}</p>}
      </div>
      <button disabled={st === "sending"} className="rounded-lg bg-blue px-6 py-2.5 font-medium text-white transition hover:opacity-90 disabled:opacity-60">
        {st === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" aria-live="polite" className={`text-sm ${st === "err" ? "text-red-400" : "text-cyan"}`}>{msg}</p>
    </form>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [skillCat, setSkillCat] = useState("All");
  const [certCat, setCertCat] = useState("All");
  const [projCat, setProjCat] = useState("All");

  useEffect(() => {
    try { const t = localStorage.getItem("theme"); if (t) setDark(t === "dark"); } catch {}
    const onScroll = () => setTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  const c = site.contact;
  const btn = "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition";
  const link = (href: string, text: string, icon: React.ReactNode) =>
    href ? <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-cyan">{icon}{text}</a>
         : <span className="inline-flex items-center gap-2 text-muted/70">{icon}{text}: add link in data/site.ts</span>;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-blue focus:px-3 focus:py-2 focus:text-white">Skip to content</a>
      <header className="site-header sticky top-0 z-40">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8" aria-label="Main">
          <a href="#top" className="brand-lockup group" aria-label="Salman Rahman Sohoz home">
            <img src="/sr-network-logo.svg" alt="" width="46" height="46" className="brand-logo" />
            <span className="brand-copy"><span className="brand-name">Salman Rahman Sohoz</span><span className="brand-role">NETWORK ENGINEER</span></span>
          </a>
          <ul className="hidden items-center gap-4 text-sm xl:gap-5 lg:flex">{nav.map((n) => <li key={n}><a href={`#${n}`} className="nav-link inline-flex items-center gap-1.5 whitespace-nowrap"><span className="nav-icon">{sectionIcons[n]}</span><span>{label(n)}</span></a></li>)}</ul>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden rounded-full border border-cyan/50 px-4 py-2 text-sm font-medium text-cyan transition hover:bg-cyan/10 sm:inline-flex">Let’s connect</a>
            <button onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="rounded-full border border-line p-2 text-muted transition hover:text-cyan">{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
            <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="rounded-lg border border-line p-2 lg:hidden">{open ? <X size={16} /> : <Menu size={16} />}</button>
          </div>
        </nav>
        {open && <ul className="mobile-nav border-t border-line px-5 pb-4 lg:hidden">{nav.map((n) => <li key={n}><a href={`#${n}`} onClick={() => setOpen(false)} className="block py-2 nav-link">{label(n)}</a></li>)}</ul>}
      </header>

      <main id="main">
        <section id="top" className="hero-shell relative isolate overflow-hidden">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 pb-14 pt-12 sm:pt-14 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:pb-16 lg:pt-16">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="relative z-10">
              <div className="status-pill"><span className="status-dot" />Sr. Officer – IT <span className="status-divider">at</span> Sandhani Life Insurance</div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[.24em] text-cyan sm:text-sm">Network &amp; Systems Engineer · IT Infrastructure</p>
              <h1 className="hero-title mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
                Hi, I’m <span className="hero-gradient">{site.name.split(" ")[0]}</span><span className="text-cyan">.</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg font-semibold leading-snug text-fg/90 sm:text-xl">{site.heroLine}</p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">{site.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#projects" className="hero-primary"><span>View my work</span><ExternalLink size={16} /></a>
                <a href="#contact" className="hero-secondary">Get in touch</a>
                <a href={site.cv} download className="hero-download"><Download size={18} />Download CV</a>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                {link(c.github, "GitHub", <Github size={18} />)}
                {link(c.linkedin, "LinkedIn", <Linkedin size={18} />)}
                {link(`mailto:${c.email}`, c.email, <Mail size={18} />)}
                <span className="inline-flex items-center gap-2 text-muted"><MapPin size={17} />Dhaka, Bangladesh</span>
              </div>
              <dl className="hero-stats mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-line/70 pt-5">
                <div><dt className="text-xs leading-5 text-muted sm:text-sm">Years in IT & networking</dt><dd className="mt-1 font-display text-3xl font-semibold text-fg">3<span className="text-cyan">+</span></dd></div>
                <div><dt className="text-xs leading-5 text-muted sm:text-sm">Certifications & courses</dt><dd className="mt-1 font-display text-3xl font-semibold text-fg"><Counter to={certifications.length} /></dd></div>
                <div><dt className="text-xs leading-5 text-muted sm:text-sm">Featured projects</dt><dd className="mt-1 font-display text-3xl font-semibold text-fg"><Counter to={projects.length} /></dd></div>
              </dl>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: .96, x: 12 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .8, delay: .12 }} className="relative mx-auto w-full max-w-[430px] lg:ml-auto">
              <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
              <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
              <div className="portrait-frame">
                {site.photo ? <img src={site.photo} alt={`Portrait of ${site.name}`} className="h-full w-full object-cover object-center" /> : <div className="flex h-full items-center justify-center text-cyan"><Network size={64} /></div>}
                <div className="portrait-caption"><span className="status-dot" /><span><strong>Open to meaningful connections</strong><small>Networking · Infrastructure · IT Operations</small></span></div>
              </div>
              <div className="floating-tech floating-tech-top">Cisco <span>•</span> MikroTik</div>
              <div className="floating-tech floating-tech-bottom">Network &amp; System Administration</div>
            </motion.div>
          </div>
        </section>

        <Section id="about" title="A bit about me">
          <div className="grid gap-7 lg:grid-cols-2 lg:items-start">
            <div className="space-y-3 text-muted">{about.summary.map((p, i) => <p key={p} className="bio-point leading-7"><span className="bio-point-icon">{bioIcons[i] || <Activity size={17} />}</span><span>{p}</span></p>)}</div>
            <div className="space-y-6">
              <div className="rounded-2xl border border-line/80 bg-surface/35 p-4 sm:p-5">
                <h3 className="mb-4 flex items-center gap-2 font-semibold"><Sparkles size={18} className="text-cyan" />Professional interests</h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {about.interests.map((item) => <li key={item} className="flex min-w-0 items-center gap-2.5 text-sm text-fg/90">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">{interestIcons[item] || <Network size={16} />}</span>
                    <span className="leading-snug">{item}</span>
                  </li>)}
                </ul>
              </div>
              <div className="rounded-2xl border border-line/80 bg-surface/35 p-4 sm:p-5">
                <h3 className="mb-4 flex items-center gap-2 font-semibold"><Compass size={18} className="text-cyan" />Personal interests</h3>
                <ul className="grid grid-cols-2 gap-3">
                  {about.personalInterests.map((item) => <li key={item} className="flex min-h-[68px] items-center gap-3 rounded-xl border border-line/70 bg-surface/55 p-3 text-sm text-fg/90 transition hover:border-cyan/60">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue/15 text-cyan">{personalIcons[item] || <Sparkles size={19} />}</span>
                    <span className="font-medium leading-snug">{item}</span>
                  </li>)}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section id="education" title="Educational journey">
          <ol className="space-y-6 border-l border-line pl-6">
            {education.map((e) => (
              <li key={e.school} className="relative">
                <GraduationCap className="absolute -left-[2.15rem] top-1 rounded-full bg-bg p-1 text-cyan" size={26} />
                <h3 className="font-display text-xl font-semibold">{e.school}</h3>
                <p className="text-muted">{e.program}</p>
                <p className="mt-1 text-sm text-cyan">{e.status} · {ph(e.period, "Period not added")}</p>
                <p className="mt-2 text-sm text-muted/80">{e.note}</p>
              </li>))}
          </ol>
        </Section>

        <Section id="experience" title="Professional career" intro="My professional journey, from my first IT support internship to my current role in corporate IT. Listed with the most recent position first.">
          <div className="space-y-6">
            {experience.map((x) => (
              <motion.article key={`${x.org}-${x.role}`} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue/20 text-cyan" aria-hidden="true"><Briefcase size={20} /></div>
                  <div><h3 className="font-display text-lg font-semibold">{x.role}</h3><p>{x.org}</p><p className="text-sm text-muted">{x.sub}</p></div>
                </div>
                <p className="mt-3 text-sm text-cyan">{x.period} · {x.place}{x.employmentType ? ` · ${x.employmentType}` : ""}{x.current && " · Current"}</p>
                {x.description && <p className="mt-4 text-sm leading-6 text-muted">{x.description}</p>}
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </motion.article>))}
          </div>
        </Section>

        <Section id="certifications" title="Certifications & professional training">
          <Chips items={["All", "Networking", "Professional Courses"]} active={certCat} onPick={setCertCat} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.filter((x) => certCat === "All" || x.group === certCat).map((x) => (
              <article key={x.name} className="glass flex flex-col rounded-2xl p-5">
                <div className="mb-4 flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-line text-sm text-muted">
                  {x.image ? <img src={x.image} alt={`${x.name} certificate`} className="h-full w-full object-contain" /> : <><ShieldCheck className="mr-2" size={18} />Certificate image</>}
                </div>
                <h3 className="font-medium">{x.name}</h3>
                <dl className="mt-3 space-y-1 text-sm text-muted">
                  <div>Issuer: {ph(x.issuer)}</div><div>Issued: {ph(x.date)}</div><div>Credential ID: {ph(x.id)}</div>
                </dl>
                {x.skills?.length ? <div className="mt-4"><h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Skills</h4><div className="flex flex-wrap gap-2">{x.skills.map((skill) => <span key={skill} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{skill}</span>)}</div></div> : null}
                {x.url ? <a href={x.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm text-cyan">Verify credential <ExternalLink size={14} /></a>
                  : <p className="mt-4 text-sm text-muted/70">Verification link not added yet</p>}
              </article>))}
          </div>
        </Section>

        <Section id="skills" title="Technical skills & expertise">
          <Chips items={["All", ...Object.keys(skills)]} active={skillCat} onPick={setSkillCat} />
          <div className="space-y-8">
            {Object.entries(skills).filter(([k]) => skillCat === "All" || k === skillCat).map(([k, list]) => (
              <div key={k}>
                <h3 className="mb-3 flex items-center gap-2 font-medium"><span className="bio-point-icon"><Network size={16} /></span>{k}</h3>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <li key={s} className="glass flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition hover:-translate-y-0.5 hover:border-cyan"><span className="text-cyan"><Activity size={15} /></span>{s}</li>)}</ul>
              </div>))}
          </div>
        </Section>

        <Section id="projects" title="Projects & technical implementations">
          <Chips items={["All", "Monitoring", "Infrastructure", "Troubleshooting"]} active={projCat} onPick={setProjCat} />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.filter((p) => projCat === "All" || p.category === projCat).map((p) => (
              <article key={p.slug} className="glass rounded-2xl p-6">
                <p className="text-sm text-cyan">{p.context}</p>
                <h3 className="mt-2 flex items-start gap-2 font-display text-lg font-semibold"><FolderGit2 size={19} className="mt-1 shrink-0 text-cyan" />{p.title}</h3>
                <p className="mt-3 text-sm text-muted">{p.summary}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <ul className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-full bg-blue/15 px-2.5 py-0.5 text-xs">{s}</li>)}</ul>
                <div className="mt-4 flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-line bg-white text-sm text-muted">{p.images[0] ? <a href={p.images[0]} target="_blank" rel="noopener noreferrer" className="flex h-full w-full items-center justify-center" aria-label={`Open full-size screenshot for ${p.title}`}><img src={p.images[0]} alt={`${p.title} — real Zabbix clients map and top priority clients dashboard`} className="h-full w-full object-contain" loading="lazy" /></a> : "Screenshots and architecture diagram"}</div>
                <p className="mt-4 text-sm"><span className="text-muted">Outcome: </span>{p.outcome}</p>
              </article>))}
          </div>
        </Section>

        <Section id="achievements" title="Achievements & professional development" intro="Workshop participation is listed as participation, not as certification.">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{achievements.map((a) => <li key={a.title} className="glass rounded-2xl p-5"><h3 className="font-medium">{a.title}</h3>{a.workshopTitle && <div className="mt-2"><h4 className="font-semibold">{a.workshopTitle}</h4><p className="text-sm italic text-muted">{a.workshopMeta}</p></div>}<p className="mt-2 whitespace-pre-line text-sm text-muted">{a.detail}</p></li>)}</ul>
        </Section>

        <Section id="journey" title="Career & academic timeline" intro="A dated overview of my academic journey, professional certifications, career progression, and technical projects.">
          <ol className="space-y-8 border-l border-line pl-6">
            {timeline.map((t, i) => (
              <motion.li key={t.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="relative">
                <span className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rounded-full bg-cyan" aria-hidden="true" />
                <p className="text-sm text-cyan">{t.when}</p><h3 className="font-medium">{t.title}</h3><p className="text-sm text-muted">{t.detail}</p>
              </motion.li>))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-10 md:grid-cols-2">
            <ul className="space-y-4 text-muted">
              <li className="flex items-center gap-3"><Mail size={18} className="text-cyan" />{c.email ? <a href={`mailto:${c.email}`} className="hover:text-cyan">{c.email}</a> : "Email: add in data/site.ts"}</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-cyan" />{c.phone ? <a href={`tel:${c.phone}`} className="hover:text-cyan">{c.phone}</a> : "Phone: add in data/site.ts"}</li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-cyan" />{c.location}</li>
              <li>{link(c.linkedin, "LinkedIn", <Linkedin size={18} />)}</li>
              <li>{link(c.github, "GitHub", <Github size={18} />)}</li>
            </ul>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {site.name}</footer>
      {top && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="fixed bottom-5 right-5 rounded-full bg-blue p-3 text-white shadow-lg"><ArrowUp size={18} /></button>}
    </>
  );
}
