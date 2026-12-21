import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUp, BadgeCheck, Bell, Check, CircleAlert, Clock3,
  CreditCard, Loader2, MapPin, Plus, RotateCcw, Search, Send,
  ShieldAlert, ShieldCheck, Star, TrendingDown, TrendingUp, X,
} from 'lucide-react';

/* ---------------- helpers ---------------- */

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("/api/actions", {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action, args }),
  });
  const json = (await res.json().catch(() => null)) as { data?: unknown; error?: string } | null;
  if (!res.ok || !json || json.error) {
    throw new Error(json?.error || 'Something went wrong. Please try again.');
  }
  return json.data;
}

const publicCaseStudies = [
  {
    name: 'RAM Partners',
    industry: 'Residential property',
    before: 3.3,
    after: 4.2,
    removed: '845',
    period: 'Aug 2023 – Mar 2025',
    source: 'https://7344113.fs1.hubspotusercontent-na1.net/hubfs/7344113/Amplify%20Review%20Removal%20Case%20Study%20-%20Updated%20April%202025.pdf',
    description: 'Zumper reports an increase in average rating during its review management work with RAM Partners.',
  },
  {
    name: 'Avenue5 Residential',
    industry: 'Residential property',
    before: 3.2,
    after: 3.4,
    removed: '235',
    period: 'Jul 2024 – Feb 2025',
    source: 'https://multifamily.zumper.com/hubfs/Ave5%20RR%20Case%20Study.pdf?hsLang=en',
    description: 'Zumper reports results across 15 Avenue5 properties and multiple review platforms.',
  },
];

function CaseStudies() {
  const [selected, setSelected] = useState(0);
  const study = publicCaseStudies[selected];
  return (
    <section className="mt-20 border-t border-[var(--line)] pt-16 lg:mt-24">
      <Reveal>
        <Eyebrow number="04" label="Published case studies" />
        <SectionTitle>Rating changes in real businesses.</SectionTitle>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[var(--muted)]">
          Explore publicly reported review management results. These examples were published by Zumper and are independent of Remove Quick.
        </p>
      </Reveal>
      <Reveal delay={80}>
        <div className="mt-10 overflow-hidden rounded-[24px] border border-[var(--line)] bg-white shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap gap-2 border-b border-[var(--line)] p-4 sm:p-6" aria-label="Choose a case study">
            {publicCaseStudies.map((item, index) => (
              <button key={item.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${selected === index ? 'bg-[var(--primary)] text-white shadow-[var(--shadow-primary)]' : 'bg-[var(--lavender)] text-[var(--primary-strong)] hover:bg-[var(--lavender-2)]'}`}>
                {item.name}
              </button>
            ))}
          </div>
          <div key={study.name} className="case-enter grid lg:grid-cols-2">
            <div className="p-6 sm:p-10">
              <p className="label-caps text-[var(--primary)]">{study.industry}</p>
              <h3 className="mt-3 text-[clamp(1.7rem,3vw,2.5rem)] font-[650] tracking-[-0.03em]">{study.name}</h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{study.description}</p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-5">
                <div><p className="text-sm text-[var(--muted)]">Reviews removed</p><p className="mt-1 text-2xl font-semibold">{study.removed}</p></div>
                <div><p className="text-sm text-[var(--muted)]">Reported period</p><p className="mt-1 text-sm font-semibold">{study.period}</p></div>
              </div>
              <a href={study.source} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] underline underline-offset-4">
                Read published case study <ArrowRight size={15} />
              </a>
            </div>
            <div className="case-visual relative overflow-hidden bg-[var(--plum-deep)] p-6 text-white sm:p-10">
              <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#8b5cf6]/30 blur-3xl" />
              <p className="label-caps relative text-[#c4b5fd]">Average rating before / after</p>
              <div className="relative mt-7 space-y-6" role="img" aria-label={`Rating increased from ${study.before} to ${study.after} out of 5`}>
                {[{ label: 'Before', rating: study.before }, { label: 'After', rating: study.after }].map((bar, index) => (
                  <div key={bar.label}>
                    <div className="mb-2 flex items-end justify-between">
                      <span className="text-sm text-white/75">{bar.label}</span>
                      <span className="text-3xl font-semibold tabular-nums">{bar.rating.toFixed(1)} <span className="text-sm font-normal text-white/60">/ 5</span></span>
                    </div>
                    <div className="h-4 overflow-hidden rounded-full bg-white/10">
                      <div className={`case-bar h-full rounded-full ${index ? 'bg-gradient-to-r from-[#8b5cf6] to-[#ddd6fe]' : 'bg-[#77649f]'}`}
                        style={{ width: (bar.rating / 5 * 100) + '%', animationDelay: index * 140 + 'ms' }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="relative mt-7 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#ddd6fe]">
                +{(study.after - study.before).toFixed(1)} rating points
              </p>
              <p className="relative mt-4 text-xs leading-relaxed text-white/65">Provider-reported averages across platforms. Individual results may vary.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
function Stars({ value, size = 16, pop = false }: { value: number; size?: number; pop?: boolean }) {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={pop && i <= Math.round(value) ? 'star-pop inline-flex' : 'inline-flex'}
          style={pop ? { animationDelay: `${i * 130}ms` } : undefined}
        >
          <Star
            size={size}
            className={`star-fill ${i <= Math.round(value) ? 'fill-[var(--amber)] text-[var(--amber)]' : 'fill-[#e9e4f5] text-[#e9e4f5]'}`}
            style={{ transitionDelay: pop ? `${i * 130}ms` : '0ms' }}
          />
        </span>
      ))}
    </span>
  );
}

function CheckDraw({ size = 15, strokeWidth = 2.5 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path className="draw-path" d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--primary)] text-[13px] font-bold tracking-[-0.02em] text-white shadow-[var(--shadow-primary)]" aria-hidden>
        RQ
      </span>
      <span className={`text-[17px] font-semibold tracking-[-0.02em] ${dark ? 'text-white' : 'text-[var(--ink)]'}`}>
        Remove <span className={dark ? 'text-[#a78bfa]' : 'text-[var(--primary)]'}>Quick</span>
      </span>
    </span>
  );
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}

function Eyebrow({ number, label, dark = false }: { number?: string; label: string; dark?: boolean }) {
  return (
    <p className={`label-caps flex items-center gap-3 ${dark ? 'text-[#c4b5fd]' : 'text-[var(--primary)]'}`}>
      {number && <span className={dark ? 'text-[#a78bfa]' : 'text-[var(--primary-bright)]'}>{number}</span>}
      {number && <span className={`hairline-draw h-px w-8 ${dark ? 'bg-white/25' : 'bg-[var(--lavender-border)]'}`} aria-hidden />}
      {label}
    </p>
  );
}

/* Split heading children into masked words that rise in sequence */
function Words({ children }: { children: ReactNode }) {
  const units: ReactNode[] = [];
  Children.forEach(children, (child) => {
    if (typeof child === 'string') {
      child.split(/\s+/).filter(Boolean).forEach((w) => units.push(w));
    } else if (isValidElement(child)) {
      units.push(child);
    }
  });
  return (
    <>
      {units.map((u, i) => (
        <span key={i}>
          <span className="word-mask">
            <span className="word-inner" style={{ '--wi': i } as React.CSSProperties}>{u}</span>
          </span>
          {i < units.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

function SectionTitle({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <h2 className={`mt-5 max-w-2xl text-[clamp(2rem,4.6vw,2.9rem)] font-[650] leading-[1.05] tracking-[-0.035em] ${dark ? 'text-white' : 'text-[var(--ink)]'}`}>
      <Words>{children}</Words>
    </h2>
  );
}

function useAnimatedNumber(target: number, initial?: number, firstDelay = 0) {
  const [display, setDisplay] = useState(initial ?? target);
  const fromRef = useRef(initial ?? target);
  const firstRef = useRef(true);
  useEffect(() => {
    const from = fromRef.current;
    if (from === target) { firstRef.current = false; return; }
    const delay = firstRef.current ? firstDelay : 0;
    firstRef.current = false;
    let raf = 0;
    let start = 0;
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / 900);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = from + (target - from) * eased;
        fromRef.current = value;
        setDisplay(value);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [target, firstDelay]);
  return display;
}

/* ---------------- data ---------------- */

type Audience = {
  id: string; label: string; word: string; subline: string; business: string;
  category: string; initial: string; reviews: number; reviewer: string;
  reviewText: string; searchQuery: string; competitorText: string;
};

const AUDIENCES: Audience[] = [
  {
    id: 'restaurant', label: 'Restaurant', word: 'customer',
    subline: 'One fake 1-star review can send hungry customers to the place next door.',
    business: 'Example Bistro', category: 'Restaurant · Example listing', initial: 'B',
    reviews: 213, reviewer: 'Example reviewer',
    reviewText: 'Worst experience. Avoid. Never even ate here.',
    searchQuery: 'Is this restaurant reliable?',
    competitorText: 'Posted by a rival kitchen nearby',
  },
  {
    id: 'clinic', label: 'Clinic', word: 'patient',
    subline: 'Patients trust stars before they trust your treatment.',
    business: 'Example Dental Clinic', category: 'Dental clinic · Example listing', initial: 'E',
    reviews: 186, reviewer: 'Example reviewer',
    reviewText: 'Worst experience. Avoid. Never had an appointment.',
    searchQuery: 'Is this clinic trustworthy?',
    competitorText: 'Posted by a competing practice',
  },
  {
    id: 'salon', label: 'Salon', word: 'client',
    subline: 'New clients check reviews before they book a chair.',
    business: 'Example Hair Salon', category: 'Hair salon · Example listing', initial: 'S',
    reviews: 154, reviewer: 'Example reviewer',
    reviewText: 'Worst experience. Avoid. Never sat in the chair.',
    searchQuery: 'Is this salon any good?',
    competitorText: 'Posted by the salon across the street',
  },
  {
    id: 'law', label: 'Law Firm', word: 'client',
    subline: 'Clients judge your credibility before the first call.',
    business: 'Example Law Firm', category: 'Law firm · Example listing', initial: 'L',
    reviews: 97, reviewer: 'Example reviewer',
    reviewText: 'Worst experience. Avoid. Never spoke to anyone there.',
    searchQuery: 'Is this law firm reliable?',
    competitorText: 'Posted by a rival firm in the same area',
  },
];

const STEPS = [
  { n: '1', chip: 'Today · 2 minutes', title: 'Send your business link', text: 'Share your Google Maps link and point us to the negative review.' },
  { n: '2', chip: 'Within 24 hours', title: 'Free audit', text: 'We check the review against Google policy and give you an honest yes or no.' },
  { n: '3', chip: 'We handle it', title: 'We file the removal case', text: 'We prepare the evidence and submit a policy-based case to Google for you.' },
  { n: '4', chip: 'After removal', title: 'Then you pay', text: 'Only when the review is gone do you pay. If it stays, you pay nothing.' },
];

const REVIEW_TYPES = [
  { title: 'Fake reviews', tag: 'Fake', detail: 'Posted by someone who was never your customer. No visit, no purchase, no real experience.', sample: 'Never visited. Just posting 1 star.' },
  { title: 'Competitor attacks', tag: 'Competitor', detail: 'A rival business posing as a customer to pull your rating down and take your calls.', sample: 'Go to the place across the street instead.' },
  { title: 'Spam and bots', tag: 'Spam', detail: 'Automated or bulk-posted reviews, often with copied text and no real profile behind them.', sample: '★★★★★ best service click here now' },
  { title: 'Ex-employee reviews', tag: 'Ex-employee', detail: 'Former staff posting as customers. Google treats conflict-of-interest reviews as violations.', sample: 'Worked here once. Posting as a customer.' },
  { title: 'Abusive or hateful content', tag: 'Abusive', detail: 'Profanity, harassment, or discriminatory language. Clearly against Google review policy.', sample: 'Abusive language, no real experience.' },
  { title: 'Irrelevant reviews', tag: 'Irrelevant', detail: 'Rants about politics, another business, or topics that have nothing to do with your service.', sample: 'Ranting about something unrelated.' },
];

const COMPARISON = [
  { label: 'Advance payment', us: 'None — $0 upfront', them: 'Paid first' },
  { label: 'Free audit', us: 'Yes, before you commit', them: 'Usually paid' },
  { label: 'Pay only if removed', us: 'Yes', them: 'No — pay either way' },
  { label: 'Updates during process', us: 'At every step', them: 'Limited' },
  { label: 'Contract required', us: 'No contract', them: 'Often required' },
];

const FAQS = [
  { q: 'Is it confidential?', a: 'Yes. Your audit request and case stay between you and Remove Quick. We never contact the reviewer, never post anything publicly on your behalf, and never ask for your Google password. The removal case itself goes through Google\u2019s normal reporting process.' },
  { q: 'Is it legal and policy-based?', a: 'Yes. We only report reviews that violate Google\u2019s own review policies — fake, spam, abusive, or conflict-of-interest reviews — using Google\u2019s official reporting process with evidence. We never use fake engagement, review gating, or anything that puts your profile at risk.' },
  { q: 'Who can use Remove Quick?', a: 'Any local business with a Google Business Profile: restaurants, clinics, salons, law firms, auto repair, real estate, hotels, gyms, and more. If a negative review on your profile breaks Google policy, we can audit it for free.' },
  { q: 'How much does it cost?', a: 'Nothing upfront. The audit is free, and you pay one fixed price per successfully removed review. Your exact price is confirmed after the audit, based on the difficulty of the case, and you approve it before we start. No removal, no fee.' },
  { q: 'How long does removal take?', a: 'The free audit reply arrives within 24 hours. Most removal cases are decided within 3 to 14 days, depending on the review and Google\u2019s review queue. We update you at every step.' },
  { q: 'What if it cannot be removed?', a: 'Then you pay nothing — no removal, no fee. The free audit tells you upfront whether a review qualifies, and if it does not, we say so honestly. We may also advise you on a professional public response so the review does less damage.' },
];

const MARQUEE = ['Fake reviews removed', 'Competitor reviews removed', 'Spam reviews removed', 'Payment after removal', 'Free audit in 24 hours', 'No advance payment'];

/* ---------------- hero visual ---------------- */

function FloatCard({
  className = '', rotate = 0, delay = 0, floatDelay = 0, depth = 10, dur = 6, children,
}: {
  className?: string; rotate?: number; delay?: number; floatDelay?: number; depth?: number; dur?: number; children: ReactNode;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-20 w-[156px] sm:w-[218px] ${className}`}
      style={{
        transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth * 0.7}px), 0)`,
        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        '--rot': `${rotate}deg`, '--card-delay': `${delay}ms`, '--float-delay': `${floatDelay}s`, '--float-dur': `${dur}s`,
      } as React.CSSProperties}
    >
      <div className="anim-card-in">
        <div className="floaty rounded-2xl border border-[var(--lavender-border)] bg-white p-3.5 shadow-[var(--shadow-float)] sm:p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

type Phase = 'idle' | 'shaking' | 'dissolving' | 'removed';

const PARTICLES = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  const dist = 55 + ((i * 37) % 70);
  return {
    x: `${Math.cos(angle) * dist}px`,
    y: `${Math.sin(angle) * dist * 0.6 - 18}px`,
    size: 4 + (i % 4) * 2,
    delay: `${(i % 5) * 45}ms`,
    color: i % 3 === 0 ? 'var(--success)' : i % 3 === 1 ? 'var(--primary-bright)' : 'var(--primary)',
  };
});

function HeroVisual({ audience, onInteract }: { audience: Audience; onInteract: () => void }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });
  const wrapRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const removed = phase === 'removed';
  const rating = useAnimatedNumber(removed ? 4.7 : 3.8, 4.7, 700);
  const bars = removed ? [76, 12, 6, 3, 3] : [54, 11, 7, 5, 23];

  useEffect(() => () => { timers.current.forEach((t) => window.clearTimeout(t)); }, []);

  const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  const onMove = (e: React.MouseEvent) => {
    if (!finePointer() || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    wrapRef.current.style.setProperty('--mx', String(nx));
    wrapRef.current.style.setProperty('--my', String(ny));
  };
  const onLeave = () => {
    wrapRef.current?.style.setProperty('--mx', '0');
    wrapRef.current?.style.setProperty('--my', '0');
    setTilt((t) => ({ ...t, rx: 0, ry: 0, hover: false }));
  };
  const onCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ rx: (0.5 - py) * 12, ry: (px - 0.5) * 12, gx: px * 100, gy: py * 100, hover: true });
  };

  const removeReview = () => {
    if (phase !== 'idle') return;
    onInteract();
    setPhase('shaking');
    timers.current.push(window.setTimeout(() => setPhase('dissolving'), 480));
    timers.current.push(window.setTimeout(() => setPhase('removed'), 1250));
  };
  const replay = () => setPhase('idle');

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto h-[600px] w-full max-w-[980px] sm:h-[620px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* orbiting dashed rings */}
      <div aria-hidden className="orbit-ring absolute left-1/2 top-1/2 z-0 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[rgba(139,92,246,0.35)] sm:h-[560px] sm:w-[560px]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-[var(--primary-bright)]" />
        <span className="absolute bottom-6 right-10 h-1.5 w-1.5 rounded-full bg-[var(--lavender-border)]" />
      </div>
      <div aria-hidden className="orbit-ring-rev absolute left-1/2 top-1/2 z-0 hidden h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(139,92,246,0.16)] md:block" />

      {/* Central Google profile card with 3D tilt + glare */}
      <div className="absolute left-1/2 top-1/2 z-10 w-[min(350px,80vw)] -translate-x-1/2 -translate-y-1/2 sm:w-[372px]" style={{ perspective: '1100px' }}>
        <div
          className="anim-card-in relative overflow-hidden rounded-[26px] border border-[var(--lavender-border)] bg-white p-6 ring-1 ring-[var(--lavender-2)] sm:p-7"
          style={{
            '--rot': '0deg', '--card-delay': '0ms',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: tilt.hover ? 'transform 0.12s ease-out, box-shadow 0.3s ease' : 'transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.6s ease',
            boxShadow: `${-tilt.ry * 3}px ${22 + tilt.rx * 2}px 48px -18px rgba(109,40,217,0.38), 0 1px 2px rgba(30,16,51,0.05)`,
          } as React.CSSProperties}
          onMouseMove={onCardMove}
          onMouseLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, hover: false }))}
        >
          <span className="absolute inset-x-0 top-0 h-1 bg-[var(--primary)]" aria-hidden />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{
              opacity: tilt.hover ? 1 : 0,
              background: `radial-gradient(340px circle at ${tilt.gx}% ${tilt.gy}%, rgba(167,139,250,0.16), transparent 65%)`,
            }}
          />
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[15px] font-semibold text-white" aria-hidden>
              {audience.initial}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.01em] sm:text-[16px]">
                <span key={audience.id} className="anim-subline truncate">{audience.business}</span>
                <BadgeCheck size={16} strokeWidth={1.75} className="shrink-0 text-[var(--muted)]" />
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[12.5px] text-[var(--muted)]">
                <MapPin size={12} strokeWidth={1.75} /> {audience.category}
              </p>
            </div>
            <span className="label-caps ml-auto shrink-0 pt-1 text-[var(--primary)]">Google</span>
          </div>

          <div className="mt-6 flex items-end gap-3.5">
            <span className={`text-[52px] font-[650] leading-none tracking-[-0.03em] tabular-nums transition-colors duration-500 ${removed ? 'text-[var(--success-ink)]' : ''}`}>
              {rating.toFixed(1)}
            </span>
            <span className="pb-1">
              <Stars key={removed ? 'after' : 'before'} value={removed ? 5 : 4} size={17} pop={removed} />
              <span className="mt-1 block text-[12.5px] text-[var(--muted)]">{audience.reviews - (removed ? 1 : 0)} reviews</span>
            </span>
            <span
              key={removed ? 'restored' : 'dragged'}
              className={`anim-pop ml-auto rounded-full px-2.5 py-1 text-xs font-semibold ${removed ? 'bg-[var(--success-bg)] text-[var(--success-ink)]' : 'bg-[#fdf0f0] text-[var(--red)]'}`}
            >
              {removed ? 'rating restored' : 'dragged down'}
            </span>
          </div>

          <div className="mt-5 space-y-1" aria-hidden>
            {bars.map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-2 text-[10px] font-medium text-[var(--muted)]">{5 - i}</span>
                <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-[var(--lavender-2)]">
                  <div
                    className={`bar-anim h-full rounded-full ${i === 4 ? (removed ? 'bg-[var(--success)]' : 'bg-[var(--red)]') : 'bg-[var(--amber)]'}`}
                    style={{ width: `${w}%`, transitionDelay: `${i * 60}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* the review + removal moment */}
          <div className="relative mt-6 border-t border-[var(--line)] pt-4">
            <div className={`review-dissolve ${phase === 'shaking' ? 'anim-shake' : ''} ${phase === 'dissolving' || removed ? 'review-gone' : ''}`}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--lavender-2)] text-[13px] font-semibold text-[var(--primary-strong)]">J</span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{audience.reviewer}</p>
                  <p className="text-xs text-[var(--muted)]">2 weeks ago</p>
                </div>
                <span className="ml-auto"><Stars value={1} size={13} /></span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#333330]">{audience.reviewText}</p>
              <p className="mt-2 text-[12.5px] font-semibold text-[var(--red)]">Policy violation: no real experience</p>
            </div>

            {phase === 'dissolving' && (
              <span aria-hidden className="absolute left-1/2 top-1/2 z-20">
                {PARTICLES.map((p, i) => (
                  <span
                    key={i}
                    className="particle absolute rounded-full"
                    style={{ width: p.size, height: p.size, background: p.color, animationDelay: p.delay, '--px': p.x, '--py': p.y } as React.CSSProperties}
                  />
                ))}
              </span>
            )}

            {removed && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pt-2">
                <span className="anim-stamp rounded-md border-[2.5px] border-[var(--success)] px-3 py-1 text-[15px] font-bold uppercase tracking-[0.22em] text-[var(--success-ink)]">
                  Removed
                </span>
                <span className="draw-now flex items-center gap-1.5 text-[13px] font-semibold text-[var(--success-ink)]">
                  <CheckDraw size={15} strokeWidth={3} /> Policy case accepted by Google
                </span>
              </div>
            )}
          </div>

          <div className="relative z-20 mt-5 flex items-center justify-center gap-3">
            {!removed ? (
              <button
                type="button"
                onClick={removeReview}
                disabled={phase !== 'idle'}
                className="magnetic inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--primary)] px-6 text-sm font-semibold text-white shadow-[var(--shadow-primary)] transition hover:bg-[var(--primary-strong)] active:scale-[0.97] disabled:opacity-60"
              >
                {phase === 'idle' ? <>Remove this review <ArrowRight size={15} /></> : <><Loader2 size={15} className="animate-spin" /> Removing…</>}
              </button>
            ) : (
              <>
                <span className="anim-pop inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--success-bg)] px-5 text-sm font-semibold text-[var(--success-ink)]">
                  <Check size={16} strokeWidth={2.5} /> Now you pay — not before
                </span>
                <button
                  type="button"
                  onClick={replay}
                  className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--lavender)] active:scale-[0.97]"
                >
                  <RotateCcw size={14} /> Replay
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating cards — negative, flipping positive after removal */}
      <FloatCard className="left-0 top-0 sm:left-[2%] sm:top-[4%]" rotate={-2} delay={80} depth={16} dur={5.4}>
        <div key={removed ? 'p' : 'n'} className="anim-subline">
          {removed ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <Stars value={5} size={13} pop />
                <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--success-ink)]">4.7</span>
              </div>
              <p className="mt-2 text-[13px] font-medium leading-snug">Rating restored. Customers see the real you.</p>
              <p className="mt-1.5 text-[11.5px] text-[var(--muted)]">After removal</p>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <Stars value={1} size={13} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--red)]">1-star</span>
              </div>
              <p className="mt-2 text-[13px] font-medium leading-snug">&ldquo;Worst experience. Avoid.&rdquo;</p>
              <p className="mt-1.5 text-[11.5px] text-[var(--muted)]">Google review · 2 weeks ago</p>
            </>
          )}
        </div>
      </FloatCard>

      <FloatCard className="right-0 top-[6%] sm:right-[2%] sm:top-[2%]" rotate={1.6} delay={160} floatDelay={1.2} depth={10} dur={6.8}>
        <div key={removed ? 'p' : 'n'} className="anim-subline flex items-start gap-2.5">
          {removed
            ? <BadgeCheck size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--success)]" />
            : <Bell size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--primary)]" />}
          <div>
            <p className="text-[13px] font-semibold leading-snug">{removed ? 'Review removed by Google' : 'New 1-star review posted'}</p>
            <p className="mt-1 text-[11.5px] text-[var(--muted)]">{removed ? 'Case closed · ' : 'Just now · '}{audience.business}</p>
          </div>
        </div>
      </FloatCard>

      <FloatCard className="left-0 top-[42%] hidden md:block lg:left-[4%]" rotate={1.4} delay={240} floatDelay={0.6} depth={22} dur={7.4}>
        <div key={removed ? 'p' : 'n'} className="anim-subline">
          <div className="flex items-center gap-2">
            {removed
              ? <TrendingUp size={16} strokeWidth={1.75} className="shrink-0 text-[var(--success)]" />
              : <TrendingDown size={16} strokeWidth={1.75} className="shrink-0 text-[var(--primary)]" />}
            <p className="text-[13px] font-semibold">{removed ? 'Rating climbing back' : 'Rating drop'}</p>
          </div>
          <p className="mt-2 text-[22px] font-[650] leading-none tracking-[-0.02em]">
            {removed
              ? <>3.8 <span className="text-[var(--faint)]">→</span> <span className="text-[var(--success-ink)]">4.7</span></>
              : <>4.7 <span className="text-[var(--faint)]">→</span> <span className="text-[var(--primary)]">3.8</span></>}
          </p>
          <p className="mt-1.5 text-[11.5px] text-[var(--muted)]">{removed ? 'Fake reviews gone, trust back' : 'After a cluster of fake reviews'}</p>
        </div>
      </FloatCard>

      <FloatCard className="right-0 top-[44%] hidden md:block lg:right-[4%]" rotate={-1.5} delay={320} floatDelay={1.8} depth={14} dur={6.2}>
        <div className="flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-2">
          <Search size={13} strokeWidth={2} className="shrink-0 text-[var(--primary)]" />
          <p className="truncate text-[12.5px] font-medium">{audience.searchQuery}</p>
        </div>
        <p key={removed ? 'p' : 'n'} className="anim-subline mt-2.5 text-[11.5px] leading-snug text-[var(--muted)]">
          {removed ? 'Now the answer starts with 4.7 stars.' : 'The first thing people search before they choose you.'}
        </p>
      </FloatCard>

      <FloatCard className="bottom-0 left-[2%] hidden sm:block lg:left-[9%]" rotate={-1.2} delay={400} floatDelay={0.9} depth={18} dur={5.8}>
        <div key={removed ? 'p' : 'n'} className="anim-subline flex items-start gap-2.5">
          {removed
            ? <ShieldCheck size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--success)]" />
            : <ShieldAlert size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--red)]" />}
          <div>
            <p className="text-[13px] font-semibold leading-snug">{removed ? 'Customers trust you again' : 'Fake review'}</p>
            <p className="mt-1 text-[11.5px] leading-snug text-[var(--muted)]">
              {removed ? 'Your profile shows only real experiences.' : 'No visit. No purchase. No real experience.'}
            </p>
          </div>
        </div>
      </FloatCard>

      <FloatCard className="bottom-[2%] right-0 sm:right-[6%] lg:right-[10%]" rotate={2} delay={480} floatDelay={1.5} depth={12} dur={7}>
        <div key={removed ? 'p' : 'n'} className="anim-subline">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.1em] ${removed ? 'text-[var(--success-ink)]' : 'text-[var(--red)]'}`}>
            {removed ? 'Competitor attack blocked' : 'Competitor attack'}
          </p>
          <p className="mt-1.5 text-[13px] font-medium leading-snug">
            {removed ? 'Their fake review no longer costs you customers.' : audience.competitorText}
          </p>
        </div>
      </FloatCard>
    </div>
  );
}

/* ---------------- app ---------------- */

export default function App() {
  const [audienceIdx, setAudienceIdx] = useState(0);
  const [hoverPause, setHoverPause] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openType, setOpenType] = useState<number | null>(0);
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null);

  const [estRating, setEstRating] = useState(3.8);
  const [estTotal, setEstTotal] = useState(213);
  const [estRemove, setEstRemove] = useState(6);
  const [formInView, setFormInView] = useState(false);
  const [urgent, setUrgent] = useState(false);
  const formSectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const stepsWrapRef = useRef<HTMLDivElement>(null);
  const stepsLineRef = useRef<HTMLDivElement>(null);
  const stepsLineVRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<1 | 2>(1);
  const [stepDir, setStepDir] = useState<'forward' | 'back'>('forward');
  const [form, setForm] = useState({ business: '', link: '', name: '', contact: '', review: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const idempotencyRef = useRef<{ key: string; payload: string } | null>(null);

  const audience = AUDIENCES[audienceIdx];

  useEffect(() => {
    document.title = 'Remove Quick — Google Review Removal, Done Right';
  }, []);

  useEffect(() => {
    if (hoverPause || manualPause) return;
    const t = window.setInterval(() => setAudienceIdx((i) => (i + 1) % AUDIENCES.length), 4500);
    return () => window.clearInterval(t);
  }, [hoverPause, manualPause]);

  /* scroll progress bar + back-to-top ring + steps timeline fill (direct DOM, no re-render) */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(113 * (1 - p));
      const wrap = stepsWrapRef.current;
      if (wrap) {
        const r = wrap.getBoundingClientRect();
        const sp = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / Math.max(1, r.height)));
        if (stepsLineRef.current) stepsLineRef.current.style.transform = `scaleX(${sp})`;
        if (stepsLineVRef.current) stepsLineVRef.current.style.transform = `scaleY(${sp})`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* magnetic primary buttons, desktop only */
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.magnetic'));
    const cleanups = els.map((el) => {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.14}px, ${dy * 0.22}px)`;
      };
      const leave = () => { el.style.transform = ''; };
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); };
    });
    return () => cleanups.forEach((c) => c());
  }, []);



  useEffect(() => {
    const el = formSectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => setFormInView(e.isIntersecting)),
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const selectAudience = (i: number, focus = false) => {
    setAudienceIdx(i);
    setManualPause(true);
    if (focus) tabRefs.current[i]?.focus();
  };

  const setField = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((err) => {
      if (!err[k]) return err;
      const next = { ...err };
      delete next[k];
      return next;
    });
  };

  function validateStep1() {
    const err: Record<string, string> = {};
    if (!form.business.trim()) err.business = 'Enter your business name so we audit the right profile.';
    const link = form.link.trim();
    if (!link) err.link = 'Paste your Google Maps link so we can find your profile.';
    else if (!link.includes('.')) err.link = 'That does not look like a link. Open your business on Google Maps, tap Share, and paste the link here.';
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) document.getElementById(first)?.focus();
    return Object.keys(err).length === 0;
  }

  function validateStep2() {
    const err: Record<string, string> = {};
    if (!form.name.trim()) err.name = 'Enter your name so we know who to reply to.';
    const contact = form.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = contact.replace(/\D/g, '').length >= 7;
    if (!contact) err.contact = 'Add a WhatsApp number or email so we can send your audit result.';
    else if (!isEmail && !isPhone) err.contact = 'Enter a valid WhatsApp number (with country code) or an email address.';
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) document.getElementById(first)?.focus();
    return Object.keys(err).length === 0;
  }

  async function submitForm(e: React.FormEvent) {
    e.preventDefault();
    if (step === 1) {
      if (validateStep1()) {
        setStepDir('forward');
        setStep(2);
      }
      return;
    }
    if (!validateStep2()) return;
    const value = {
      business_name: form.business.trim(),
      business_link: form.link.trim(),
      contact_name: form.name.trim(),
      contact: form.contact.trim(),
      review_text: form.review.trim(),
      urgent,

    };
    setSubmitError(null);
    setSubmitting(true);
    const payload = JSON.stringify({ ...value, requested_at: undefined });
    if (!idempotencyRef.current || idempotencyRef.current.payload !== payload) {
      idempotencyRef.current = {
        key: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
        payload,
      };
    }
    try {
      await api("records.create", {
        collection: 'audit_requests',
        value,
        idempotency_key: idempotencyRef.current.key,
      });
      idempotencyRef.current = null;
      setSubmitted(true);

    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Your request could not be sent (${err.message}). Your details are still here — please try again.`
          : 'Your request could not be sent. Your details are still here — please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  /* Rating estimator */
  const estRemoveCapped = Math.min(estRemove, Math.max(0, estTotal - 1));
  const estNewRating =
    estTotal - estRemoveCapped > 0
      ? Math.min(5, Math.max(1, (estRating * estTotal - estRemoveCapped) / (estTotal - estRemoveCapped)))
      : estRating;
  const estGain = estNewRating - estRating;
  const animatedRating = useAnimatedNumber(estNewRating);
  const gaugeArc = Math.PI * 84;
  const gaugeOffset = gaugeArc * (1 - (animatedRating - 1) / 4);

  const navLinks = [
    { label: 'How it works', href: '#how-it-works' },
    { label: 'What we remove', href: '#what-we-remove' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  const wrap = 'mx-auto max-w-[1160px] px-5 sm:px-8';
  const sectionPad = 'py-16 lg:py-[104px]';
  const btnArrow = 'transition-transform duration-200 group-hover:translate-x-0.5';
  const btnBlack =
    'magnetic group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-7 text-[15px] font-semibold text-white shadow-[var(--shadow-primary)] transition hover:bg-[var(--primary-strong)] active:scale-[0.98]';
  const btnWhite =
    'group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-white px-7 text-[15px] font-semibold text-[var(--ink)] transition hover:border-[var(--lavender-border)] hover:text-[var(--primary)] active:scale-[0.98]';
  const inputCls = (hasError: boolean) =>
    `h-[52px] w-full rounded-xl border bg-white px-4 text-base text-[var(--ink)] placeholder:text-[var(--faint)] outline-none transition focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--lavender-2)] ${
      hasError ? 'anim-input-shake border-[var(--red)]' : 'border-[var(--line)]'
    }`;

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="anim-error-in mt-2 flex items-start gap-1.5 text-sm font-medium text-[var(--red)]">
        <CircleAlert size={15} className="mt-0.5 shrink-0" />
        {errors[key]}
      </p>
    ) : null;

  const onHeroGlow = (e: React.MouseEvent) => {
    const el = heroRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      data-safe-area-inset-root="true"
      className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}
    >
      {/* scroll progress */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
        <div ref={progressRef} className="h-full origin-left bg-gradient-to-r from-[var(--primary)] to-[var(--primary-bright)]" style={{ transform: 'scaleX(0)' }} />
      </div>

      <header
        data-safe-area-sticky-top
        className="sticky z-50 border-b border-[var(--line)] bg-[rgba(250,250,249,0.85)] backdrop-blur-xl"
        style={{ top: 'var(--safe-area-inset-top)' }}
      >
        <nav className={`${wrap} flex items-center gap-4 py-2`} aria-label="Main">
          <a href="#top" aria-label="Remove Quick — home" className="flex min-h-[48px] items-center rounded-full">
            <Logo />
          </a>
          <div className="mx-auto hidden items-center lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="flex min-h-[48px] items-center rounded-full px-4 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--primary)]">
                {l.label}
              </a>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a href="#free-audit" onClick={() => setUrgent(true)} className="hidden min-h-[48px] items-center gap-2 rounded-full px-3 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--red)] md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[var(--red)]" aria-hidden />
              Urgent case
            </a>
            <a href="#free-audit" className="magnetic group inline-flex min-h-[48px] items-center gap-1.5 rounded-full bg-[var(--primary)] px-5 text-sm font-semibold text-white shadow-[var(--shadow-primary)] transition hover:bg-[var(--primary-strong)] active:scale-[0.98]">
              Free audit <ArrowRight size={15} className={btnArrow} />
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section
          ref={heroRef}
          onMouseMove={onHeroGlow}
          className="cursor-glow relative overflow-hidden bg-[var(--paper)]"
          style={{ backgroundImage: 'radial-gradient(720px 420px at 50% 0%, rgba(237,233,254,0.85), rgba(250,250,249,0) 70%)' }}
        >
          <div aria-hidden className="dot-grid absolute inset-0" />
          <div aria-hidden className="orb-a absolute -left-32 top-24 h-[380px] w-[380px] rounded-full bg-[rgba(196,181,253,0.35)] blur-3xl" />
          <div aria-hidden className="orb-b absolute -right-32 top-64 h-[420px] w-[420px] rounded-full bg-[rgba(221,214,254,0.5)] blur-3xl" />
          <div className={`${wrap} relative`}>
            <div
              className="pt-14 text-center sm:pt-20"
              onMouseEnter={() => setHoverPause(true)}
              onMouseLeave={() => setHoverPause(false)}
              onFocus={() => setHoverPause(true)}
              onBlur={() => setHoverPause(false)}
            >
              <p className="label-caps anim-fade-up text-[var(--primary)]">Google Review Removal</p>
              <p className="anim-fade-up mt-3 text-[12.5px] text-[var(--faint)]">
                Reference shared for this redesign:{' '}
                <a
                  href="https://www.repscan.com/en/"
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-[var(--muted)] underline decoration-[var(--lavender-border)] underline-offset-4 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                >
                  Delete negative content about people and businesses online
                </a>
              </p>
              <h1 className="anim-fade-up-1 mx-auto mt-6 max-w-4xl text-[clamp(2.65rem,7.2vw,5.25rem)] font-[650] leading-[1.0] tracking-[-0.04em]" style={{ perspective: '600px' }}>
                Your next{' '}
                <span key={audience.id} className="serif-accent anim-word inline-block text-[var(--primary)]">
                  {audience.word}
                </span>{' '}
                is reading your reviews.
              </h1>
              <p key={`sub-${audience.id}`} className="anim-subline mx-auto mt-6 max-w-xl text-[17px] leading-[1.6] text-[var(--muted)] sm:text-[18px]" aria-live="polite">
                {audience.subline}
              </p>

              <div className="anim-fade-up-2 mt-9 flex justify-center">
                <div role="tablist" aria-label="Choose your business type" className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-[var(--line)] bg-white p-1 shadow-[var(--shadow-card)]">
                  {AUDIENCES.map((a, i) => (
                    <button
                      key={a.id}
                      ref={(el) => { tabRefs.current[i] = el; }}
                      type="button"
                      role="tab"
                      aria-selected={i === audienceIdx}
                      tabIndex={i === audienceIdx ? 0 : -1}
                      onClick={() => selectAudience(i)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') { e.preventDefault(); selectAudience((i + 1) % AUDIENCES.length, true); }
                        if (e.key === 'ArrowLeft') { e.preventDefault(); selectAudience((i - 1 + AUDIENCES.length) % AUDIENCES.length, true); }
                        if (e.key === 'Home') { e.preventDefault(); selectAudience(0, true); }
                        if (e.key === 'End') { e.preventDefault(); selectAudience(AUDIENCES.length - 1, true); }
                      }}
                      className={`min-h-[48px] rounded-full px-3 text-[13px] font-medium transition active:scale-[0.98] sm:px-5 sm:text-sm ${
                        i === audienceIdx ? 'bg-[var(--primary)] text-white shadow-[var(--shadow-primary)]' : 'text-[var(--muted)] hover:bg-[var(--lavender)] hover:text-[var(--primary)]'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="anim-fade-up-3 mt-2">
                <HeroVisual key={audience.id} audience={audience} onInteract={() => setManualPause(true)} />
              </div>
            </div>

            <Reveal>
              <div className="grid grid-cols-1 border-y border-[var(--line)] sm:grid-cols-3">
                {[
                  { big: 'We audit it.', small: 'Free, within 24 hours' },
                  { big: 'We report it.', small: 'Policy-based case to Google' },
                  { big: 'You pay after removal.', small: 'No removal, no fee', accent: true },
                ].map((p, i) => (
                  <div key={p.big} className={`px-2 py-8 text-center sm:py-10 ${i > 0 ? 'border-t border-[var(--line)] sm:border-l sm:border-t-0' : ''}`}>
                    <p className={`text-[clamp(1.35rem,2.6vw,1.8rem)] font-[650] tracking-[-0.025em] ${p.accent ? 'text-[var(--accent-ink)]' : ''}`}>
                      <Words>{p.big}</Words>
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted)]">{p.small}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="pb-16 pt-10 text-center lg:pb-20">
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href="#free-audit" className={`${btnBlack} w-full sm:w-auto`}>
                  Start my free audit <ArrowRight size={16} className={btnArrow} />
                </a>
                <a href="#how-it-works" className={`${btnWhite} w-full sm:w-auto`}>
                  See how removal works
                </a>
              </div>
              <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[13px] text-[var(--muted)]">
                {['No advance payment', 'No card required', 'Confidential'].map((t, i) => (
                  <span key={t} className="inline-flex items-center gap-2.5">
                    {i > 0 && <span className="text-[var(--faint)]" aria-hidden>·</span>}
                    <span className="inline-flex items-center gap-1.5">
                      <Check size={13} strokeWidth={2.5} className="text-[var(--accent)]" /> {t}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Marquee ---------- */}
        <div className="marquee-wrap h-[52px] overflow-hidden border-y border-[var(--line)] bg-white" aria-hidden>
          <div className="marquee-track">
            {MARQUEE.concat(MARQUEE[0]).map((t, i) => (
              <span key={i} className="flex h-[52px] shrink-0 items-center justify-center gap-4 px-4 text-center text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)] sm:text-[13px]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary-bright)]" />
                {t}
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary-bright)]" />
              </span>
            ))}
          </div>
        </div>

        {/* ---------- What we remove ---------- */}
        <section id="what-we-remove" className="bg-[var(--paper)]">
          <div className={`${wrap} ${sectionPad}`}>
            <Reveal>
              <Eyebrow number="01" label="Coverage" />
              <SectionTitle>
                Reviews that break Google&rsquo;s <span className="serif-accent text-[var(--primary)]">policies.</span>
              </SectionTitle>
              <p className="mt-5 max-w-xl text-[16px] leading-[1.6] text-[var(--muted)] sm:text-[17px]">
                Google removes reviews that violate its policies. If yours matches one of these,
                it can likely be reported — the free audit confirms it.
              </p>
            </Reveal>

            <div className="mt-12 overflow-hidden rounded-[20px] border border-[var(--line)] bg-white">
              {REVIEW_TYPES.map((r, i) => {
                const open = openType === i;
                return (
                  <Reveal key={r.title} delay={i * 70}>
                    <div className={i > 0 ? 'border-t border-[var(--line)]' : ''}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenType(open ? null : i)}
                        onMouseEnter={() => { if (window.matchMedia('(pointer: fine)').matches) setOpenType(i); }}
                        className={`group relative flex w-full items-start gap-4 px-5 py-6 text-left transition-colors duration-300 sm:items-center sm:gap-8 sm:px-8 ${open ? 'bg-[var(--lavender)]' : 'hover:bg-[var(--lavender)]'}`}
                      >
                        <span aria-hidden className={`absolute inset-y-0 left-0 w-[3px] origin-top bg-[var(--primary)] transition-transform duration-500 ${open ? 'scale-y-100' : 'scale-y-0'}`} />
                        <span className={`hidden w-8 shrink-0 text-sm font-semibold text-[var(--primary)] transition-transform duration-300 sm:block ${open ? 'scale-125' : ''}`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0 flex-1 sm:grid sm:grid-cols-[240px_1fr] sm:items-center sm:gap-8">
                          <span className="block text-[17px] font-semibold tracking-[-0.01em] sm:text-[18px]">{r.title}</span>
                          <span className="mt-1.5 block text-[15px] leading-[1.6] text-[var(--muted)] sm:mt-0">{r.detail}</span>
                        </span>
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-[var(--primary)] text-white' : 'bg-[var(--accent-bg)] text-[var(--accent-ink)]'}`}>
                          <Plus size={15} strokeWidth={2.5} />
                        </span>
                      </button>
                      <div className={`faq-panel ${open ? 'open' : ''}`}>
                        <div>
                          <div className="flex flex-wrap items-center gap-4 bg-[var(--lavender)] px-5 pb-6 sm:px-8 sm:pl-[104px]">
                            <div className="relative w-[min(300px,100%)] rounded-2xl border border-[var(--lavender-border)] bg-white p-4 shadow-[var(--shadow-float)]">
                              <div className="flex items-center justify-between gap-2">
                                <Stars value={1} size={13} />
                                <span className="rounded-full bg-[#fdf0f0] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--red)]">{r.tag}</span>
                              </div>
                              <p className="mt-2 text-[13px] font-medium leading-snug text-[var(--muted)]">&ldquo;{r.sample}&rdquo;</p>
                              {open && (
                                <span className="anim-stamp absolute -right-2 top-1/2 rounded border-2 border-[var(--success)] bg-white/85 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--success-ink)]">
                                  Removed
                                </span>
                              )}
                            </div>
                            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                              Reported with evidence <ArrowRight size={15} className={open ? 'translate-x-1 transition-transform duration-300' : 'transition-transform duration-300'} />
                              <span className="font-medium text-[var(--muted)]">then payment, only after removal</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={60}>
              <p className="mt-7 text-[15px] text-[var(--muted)]">
                Not sure about yours?{' '}
                <a href="#free-audit" className="font-semibold text-[var(--primary)] underline decoration-[var(--lavender-border)] underline-offset-4 transition hover:decoration-[var(--primary)]">
                  Send it for a free audit
                </a>{' '}
                and we will tell you honestly if it qualifies.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section id="how-it-works" className="border-t border-[var(--line)] bg-white">
          <div className={`${wrap} ${sectionPad}`}>
            <Reveal>
              <Eyebrow number="02" label="Process" />
              <SectionTitle>Four steps. You only do the first.</SectionTitle>
              <p className="mt-5 max-w-xl text-[16px] leading-[1.6] text-[var(--muted)] sm:text-[17px]">
                Two minutes from you. We handle the rest — and payment comes last, not first.
              </p>
            </Reveal>

            <div ref={stepsWrapRef} className="relative mt-14 grid grid-cols-1 gap-10 pl-14 sm:grid-cols-2 sm:pl-0 lg:grid-cols-4 lg:gap-8">
              {/* timeline track + scroll fill */}
              <div className="absolute left-0 right-0 top-6 hidden h-[2px] bg-[var(--line)] lg:block" aria-hidden>
                <div ref={stepsLineRef} className="h-full origin-left bg-gradient-to-r from-[var(--primary-bright)] to-[var(--primary)]" style={{ transform: 'scaleX(0)' }} />
              </div>
              <div className="absolute bottom-2 left-[23px] top-2 w-[2px] bg-[var(--line)] sm:hidden" aria-hidden>
                <div ref={stepsLineVRef} className="h-full origin-top bg-gradient-to-b from-[var(--primary-bright)] to-[var(--primary)]" style={{ transform: 'scaleY(0)' }} />
              </div>
              {STEPS.map((s, i) => {
                const last = i === STEPS.length - 1;
                return (
                  <Reveal key={s.n} delay={i * 110}>
                    <div className="group relative transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[0.4deg]">
                      <span aria-hidden className="pointer-events-none absolute -top-7 right-0 select-none text-[92px] font-[700] leading-none tracking-[-0.04em] text-[var(--lavender-2)] transition-colors duration-300 group-hover:text-[var(--lavender-border)]">
                        {s.n}
                      </span>
                      <span
                        className={`relative z-10 -ml-14 flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-semibold transition-transform duration-300 group-hover:scale-110 sm:ml-0 ${
                          last
                            ? 'bg-[var(--success)] text-white shadow-[0_10px_24px_-8px_rgba(12,154,108,0.6)]'
                            : 'border border-[var(--lavender-border)] bg-[var(--lavender)] text-[var(--primary)]'
                        }`}
                      >
                        {last ? <CheckDraw size={19} strokeWidth={2.8} /> : s.n}
                      </span>
                      <p className={`relative mt-6 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${last ? 'anim-pop bg-[var(--accent-bg)] text-[var(--accent-ink)]' : 'bg-[var(--paper)] text-[var(--muted)]'}`}>
                        {last && <CreditCard size={13} className="coin-bob" />}
                        {s.chip}
                      </p>
                      <h3 className="relative mt-3.5 text-[17px] font-semibold tracking-[-0.01em]">{s.title}</h3>
                      <p className="relative mt-2 max-w-[260px] text-[15px] leading-[1.6] text-[var(--muted)]">{s.text}</p>
                      {last && (
                        <span className="anim-pop mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--success-bg)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--success-ink)]">
                          <Check size={13} strokeWidth={3} /> After removal
                        </span>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Calculator + comparison ---------- */}
        <section className="border-t border-[var(--line)] bg-[var(--paper)]">
          <div className={`${wrap} ${sectionPad}`}>
            <Reveal>
              <Eyebrow number="03" label="Rating calculator" />
              <SectionTitle>How could removing 1-star reviews affect your rating?</SectionTitle>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[var(--muted)]">
                Move the sliders to enter your current Google rating, total reviews, and the number of 1-star reviews to exclude. See an estimated rating update instantly.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[var(--line)] bg-white shadow-[var(--shadow-card)] lg:grid-cols-[1.2fr_1fr]">
                <div className="space-y-8 p-6 sm:p-10">
                  {[
                    { id: 'est-rating', label: 'Current rating', value: estRating.toFixed(1), min: 1, max: 5, step: 0.1, raw: estRating, onChange: (v: number) => setEstRating(v) },
                    { id: 'est-total', label: 'Total reviews', value: String(estTotal), min: 10, max: 1000, step: 1, raw: estTotal, onChange: (v: number) => setEstTotal(v) },
                    { id: 'est-remove', label: '1-star reviews to remove', value: String(estRemoveCapped), min: 0, max: 50, step: 1, raw: estRemove, onChange: (v: number) => setEstRemove(v) },
                  ].map((s) => (
                    <div key={s.id}>
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor={s.id} className="text-sm font-semibold">{s.label}</label>
                        <span key={s.value} className="anim-badge-pop min-w-[52px] rounded-full bg-[var(--lavender-2)] px-3 py-1 text-center text-sm font-semibold tabular-nums text-[var(--primary-strong)]">
                          {s.value}
                        </span>
                      </div>
                      <div className="flex min-h-[48px] items-center">
                        <input
                          id={s.id}
                          type="range"
                          className="estimator-range w-full"
                          style={{ '--fill': `${((s.raw - s.min) / (s.max - s.min)) * 100}%` } as React.CSSProperties}
                          min={s.min}
                          max={s.max}
                          step={s.step}
                          value={s.raw}
                          onChange={(e) => s.onChange(Number(e.target.value))}
                        />
                      </div>
                      <div className="-mt-1.5 flex justify-between text-xs text-[var(--faint)]">
                        <span>{s.min}</span>
                        <span>{s.max}</span>
                      </div>
                    </div>
                  ))}

                  {/* before / after bars */}
                  <div className="space-y-3 border-t border-[var(--line)] pt-6" aria-hidden>
                    {[
                      { label: 'Before', v: estRating, cls: 'bg-[var(--red)]' },
                      { label: 'After removal', v: estNewRating, cls: 'bg-gradient-to-r from-[var(--primary)] to-[var(--primary-bright)]' },
                    ].map((b) => (
                      <div key={b.label} className="flex items-center gap-3">
                        <span className="w-[92px] shrink-0 text-xs font-semibold text-[var(--muted)]">{b.label}</span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--lavender-2)]">
                          <div className={`bar-anim h-full rounded-full ${b.cls}`} style={{ width: `${(b.v / 5) * 100}%` }} />
                        </div>
                        <span className="w-8 shrink-0 text-right text-sm font-semibold tabular-nums">{b.v.toFixed(1)}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[13px] leading-[1.6] text-[var(--muted)]">
                    Estimate only — your final rating depends on Google and your full review
                    history. Only policy-violating reviews can be reported for removal.
                  </p>
                </div>

                <div className="relative flex flex-col items-center justify-center overflow-hidden border-t border-[var(--line)] bg-[var(--plum-deep)] p-8 text-center text-white sm:p-10 lg:border-l lg:border-t-0">
                  <div aria-hidden className="orb-a absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[rgba(139,92,246,0.35)] blur-3xl" />
                  <p className="label-caps relative text-[#c4b5fd]">Estimated new rating</p>
                  {/* semicircular gauge */}
                  <div className="relative mt-2">
                    <svg width="220" height="128" viewBox="0 0 220 128" aria-hidden>
                      <path d="M 26 118 A 84 84 0 0 1 194 118" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="13" strokeLinecap="round" />
                      <path
                        className="gauge-arc"
                        d="M 26 118 A 84 84 0 0 1 194 118"
                        fill="none"
                        stroke="url(#gaugeGrad)"
                        strokeWidth="13"
                        strokeLinecap="round"
                        strokeDasharray={gaugeArc}
                        strokeDashoffset={gaugeOffset}
                      />
                      <defs>
                        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#c4b5fd" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <p className="absolute inset-x-0 bottom-0 text-[64px] font-[650] leading-none tracking-[-0.04em] tabular-nums">
                      {animatedRating.toFixed(1)}
                    </p>
                  </div>
                  <div className="relative mt-3"><Stars value={estNewRating} size={20} /></div>
                  <p className="relative mt-4 text-sm text-white/70">
                    from {estRating.toFixed(1)} across {estTotal} reviews
                    {estRemoveCapped > 0 && <> · removing {estRemoveCapped} × 1-star</>}
                  </p>
                  <p
                    key={estGain.toFixed(2)}
                    className={`anim-badge-pop relative mt-4 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                      estGain > 0.005 ? 'bg-[var(--lavender-2)] text-[var(--primary-strong)]' : 'bg-white/10 text-white/70'
                    }`}
                    aria-live="polite"
                  >
                    {estGain > 0.005 ? `+${estGain.toFixed(2)} stars` : 'Move a slider to see the change'}
                  </p>
                  <a href="#free-audit" className={`${btnBlack} relative mt-8 ring-1 ring-white/25`}>
                    Get my free audit <ArrowRight size={16} className={btnArrow} />
                  </a>
                </div>
              </div>
            </Reveal>

            <CaseStudies />

            <div className="mt-20 lg:mt-24">
              <Reveal>
                <h3 className="text-[clamp(1.6rem,3.5vw,2.25rem)] font-[650] tracking-[-0.03em]">
                  <Words>Remove Quick vs typical agencies</Words>
                </h3>
                <p className="mt-3 max-w-xl text-[16px] leading-[1.6] text-[var(--muted)]">
                  Most agencies charge first and hope later. We reversed the order.
                </p>
              </Reveal>
              <Reveal delay={60}>
                <div className="mt-9 overflow-hidden rounded-[20px] border border-[var(--line)] bg-white">
                  <div className="grid grid-cols-[1.05fr_1.1fr_1fr] items-center gap-2 border-b border-[var(--line)] bg-[var(--lavender)] px-4 py-4 sm:gap-6 sm:px-7">
                    <span className="label-caps text-[var(--faint)]">Compare</span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-[var(--primary)] sm:text-[15px]">
                      <span className="pulse-ring h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden />
                      Remove Quick
                    </span>
                    <span className="text-sm text-[var(--muted)] sm:text-[15px]">Typical agencies</span>
                  </div>
                  {COMPARISON.map((row, i) => (
                    <Reveal key={row.label} delay={i * 80}>
                      <div className={`grid grid-cols-[1.05fr_1.1fr_1fr] items-stretch gap-2 px-4 transition-colors hover:bg-[var(--lavender)] sm:gap-6 sm:px-7 ${i > 0 ? 'border-t border-[var(--line)]' : ''}`}>
                        <span className="flex items-center py-4 text-[13px] font-medium sm:text-[15px]">{row.label}</span>
                        <span className="sweep-col -mx-1 flex items-center gap-1.5 bg-[var(--lavender)] px-2 py-4 text-[13px] font-semibold sm:-mx-3 sm:gap-2 sm:px-3 sm:text-[15px]">
                          <span className="shrink-0 text-[var(--accent-ink)]"><CheckDraw size={15} strokeWidth={2.8} /></span>
                          {row.us}
                        </span>
                        <span className="flex items-center gap-1.5 py-4 text-[13px] text-[var(--muted)] sm:gap-2 sm:text-[15px]">
                          <X size={15} strokeWidth={2} className="shrink-0 text-[var(--faint)]" />
                          {row.them}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Pricing ---------- */}
        <section id="pricing" className="border-t border-[var(--line)] bg-white">
          <div className={`${wrap} ${sectionPad}`}>
            <Reveal>
              <Eyebrow number="04" label="Pricing" />
              <SectionTitle>
                Simple pricing. <span className="serif-accent text-[var(--primary)]">Zero</span> risk.
              </SectionTitle>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal delay={60}>
                <div className="relative">
                  {/* rotating circular badge */}
                  <div aria-hidden className="absolute -top-6 right-0 hidden h-[118px] w-[118px] sm:block lg:right-6">
                    <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
                      <defs>
                        <path id="badge-circle" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
                      </defs>
                      <text className="fill-[var(--primary)] text-[10.5px] font-bold uppercase" style={{ letterSpacing: '0.22em' }}>
                        <textPath href="#badge-circle">Payment after removal · No advance ·</textPath>
                      </text>
                    </svg>
                    <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--lavender-2)] text-[var(--primary)]">
                      <Check size={19} strokeWidth={2.5} />
                    </span>
                  </div>
                  <p className="flex flex-wrap items-baseline gap-x-4">
                    <span className="mask-rise text-[clamp(4.5rem,12vw,7.5rem)] font-[650] leading-none tracking-[-0.04em] text-[var(--plum-deep)]">
                      <span>$0</span>
                    </span>
                    <span className="serif-accent text-[30px] text-[var(--primary)]">upfront.</span>
                  </p>
                  <p className="mt-6 max-w-md text-[20px] font-semibold tracking-[-0.01em]">
                    Then one fixed price per removed review.
                  </p>
                  <div className="shine-border mt-5 max-w-md rounded-2xl bg-[var(--lavender)] px-5 py-4">
                    <p className="text-[15px] leading-[1.65] text-[var(--muted)]">
                      <strong className="font-semibold text-[var(--ink)]">Price confirmed after free audit.</strong>{' '}
                      Your exact per-review price is set after the audit, based on the difficulty of
                      the case. You approve it before we start — and still pay only after removal.
                    </p>
                  </div>
                  <a href="#free-audit" className={`${btnBlack} mt-8`}>
                    Get my free audit <ArrowRight size={16} className={btnArrow} />
                  </a>
                  <p className="mt-5 text-[13px] text-[var(--muted)]">
                    No advance payment · No card required · Reply within 24 hours
                  </p>
                </div>
              </Reveal>
              <ul className="grid content-start grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {[
                  'Free audit before anything starts',
                  'Fixed price agreed upfront',
                  'Pay per successfully removed review',
                  'No removal, no fee. Ever.',
                  'No monthly contract',
                  'No advance risk',
                ].map((t, i) => (
                  <Reveal key={t} delay={i * 80}>
                    <li className="flex h-full items-start gap-2.5 rounded-2xl border border-[var(--lavender-border)] bg-[var(--lavender)] px-4 py-4 text-[15px] font-medium transition duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-bg)] text-[var(--accent-ink)]">
                        <CheckDraw size={12} strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <Reveal delay={80}>
              <p className="mt-14 flex items-start gap-2.5 border-t border-[var(--line)] pt-7 text-[15px] leading-[1.6] text-[var(--muted)]">
                <ShieldCheck size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--accent-ink)]" />
                <span>
                  <strong className="font-semibold text-[var(--ink)]">The Remove Quick guarantee:</strong>{' '}
                  we work first. If Google keeps the review, you pay nothing — no hidden charges,
                  no exceptions.
                </span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="border-t border-[var(--line)] bg-[var(--paper)]">
          <div className={`${wrap} ${sectionPad} grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <Eyebrow number="05" label="FAQ" />
                <SectionTitle>Questions, answered honestly.</SectionTitle>
                <p className="mt-5 max-w-sm text-[16px] leading-[1.6] text-[var(--muted)]">
                  Still unsure? The audit is free and the answer is honest either way — removable
                  or not.
                </p>
                <a href="#free-audit" className={`${btnBlack} mt-8`}>
                  Get my free audit <ArrowRight size={16} className={btnArrow} />
                </a>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="border-t border-[var(--line)]">
                {FAQS.map((f, i) => {
                  const open = openFaq === i;
                  return (
                    <div key={f.q} className="relative border-b border-[var(--line)]">
                      <span aria-hidden className={`faq-border absolute inset-y-0 left-0 w-[3px] bg-[var(--primary)] ${open ? 'open' : ''}`} />
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : i)}
                        aria-expanded={open}
                        className="flex min-h-[64px] w-full items-center gap-6 px-4 py-5 text-left transition hover:bg-[var(--lavender)]"
                      >
                        <span className={`flex-1 text-[17px] font-semibold tracking-[-0.01em] transition-colors sm:text-[18px] ${open ? 'text-[var(--primary)]' : ''}`}>{f.q}</span>
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-300 ${open ? 'rotate-45 border-[var(--primary)] bg-[var(--primary)] text-white' : 'border-[var(--lavender-border)] bg-white text-[var(--primary)]'}`}>
                          <Plus size={17} strokeWidth={1.75} />
                        </span>
                      </button>
                      <div className={`faq-panel ${open ? 'open' : ''}`}>
                        <div>
                          <p className="max-w-2xl px-4 pb-7 text-[15px] leading-[1.65] text-[var(--muted)] sm:text-[16px]">{f.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Free audit form ---------- */}
        <section id="free-audit" ref={formSectionRef} className="relative overflow-hidden border-t border-[var(--plum-deep)] bg-[var(--plum)] text-white">
          <div aria-hidden className="orb-b absolute -left-32 top-10 h-[360px] w-[360px] rounded-full bg-[rgba(109,40,217,0.35)] blur-3xl" />
          <div aria-hidden className="orb-a absolute -right-24 bottom-0 h-[320px] w-[320px] rounded-full bg-[rgba(139,92,246,0.25)] blur-3xl" />
          <div className={`${wrap} ${sectionPad} relative grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20`}>
            <Reveal>
              <div>
                <Eyebrow number="06" label="Free audit" dark />
                <h2 className="mt-5 text-[clamp(2.25rem,5vw,3.5rem)] font-[650] leading-[1.02] tracking-[-0.035em]">
                  <Words>Tell us about your <span className="serif-accent text-[#a78bfa]">case.</span></Words>
                </h2>
                <p className="mt-5 max-w-md text-[16px] leading-[1.65] text-white/70 sm:text-[17px]">
                  Two short steps. We check whether the review violates Google policy and reply
                  with an honest answer — removable or not.
                </p>

                <ul className="mt-11">
                  <li className="border-t border-white/15">
                    <a href="#free-audit" className="group flex min-h-[64px] items-center gap-4 py-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#c4b5fd] transition group-hover:scale-110">
                        <Send size={17} strokeWidth={1.75} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[15px] font-semibold">Free audit form</span>
                        <span className="mt-0.5 block text-[13.5px] text-white/60">Two steps, about two minutes. No card required.</span>
                      </span>
                      <ArrowRight size={16} className="shrink-0 text-[#a78bfa] transition group-hover:translate-x-0.5 group-hover:text-white" />
                    </a>
                  </li>
                  <li className="flex min-h-[64px] items-center gap-4 border-t border-white/15 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#c4b5fd]">
                      <Clock3 size={17} strokeWidth={1.75} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-semibold">Reply within 24 hours</span>
                      <span className="mt-0.5 block text-[13.5px] text-white/60">A clear yes or no, with the fixed price if it qualifies.</span>
                    </span>
                  </li>
                  <li className="border-t border-white/15">
                    <button type="button" onClick={() => setUrgent(!urgent)} aria-pressed={urgent} className="group flex min-h-[64px] w-full items-center gap-4 py-4 text-left">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5">
                        <span className="h-2 w-2 rounded-full bg-[var(--red)]" aria-hidden />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[15px] font-semibold">Urgent case</span>
                        <span className="mt-0.5 block text-[13.5px] text-white/60">
                          {urgent
                            ? 'Marked urgent — we will prioritize your audit. Tap to undo.'
                            : 'Losing customers right now? Mark your request urgent and we prioritize it.'}
                        </span>
                      </span>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${urgent ? 'bg-[var(--red)] text-white' : 'bg-white/10 text-white/70'}`}>
                        {urgent ? 'Urgent' : 'Mark urgent'}
                      </span>
                    </button>
                  </li>
                </ul>

                <p className="mt-8 flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-white/60">
                  <ShieldCheck size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[#a78bfa]" />
                  Confidential: we only use these details to audit your review and contact you
                  about it. We never ask for your Google password.
                </p>

              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[24px] border border-[var(--lavender-border)] bg-white p-6 text-[var(--ink)] shadow-[var(--shadow-card)] sm:p-9">
                {submitted ? (
                  <div className="relative py-2">
                    <span aria-hidden className="absolute left-7 top-7 z-0">
                      {PARTICLES.map((p, i) => (
                        <span key={i} className="confetti-dot absolute rounded-full" style={{ width: p.size, height: p.size, background: p.color, animationDelay: p.delay, '--px': p.x, '--py': p.y } as React.CSSProperties} />
                      ))}
                    </span>
                    <span className="draw-now relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--success-bg)] text-[var(--success-ink)]">
                      <svg width="34" height="34" viewBox="0 0 56 56" fill="none" aria-hidden className="absolute inset-0 m-auto">
                        <circle className="draw-circle" cx="28" cy="28" r="25" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 28 28)" />
                      </svg>
                      <CheckDraw size={26} strokeWidth={2.8} />
                    </span>
                    <h3 className="mt-6 text-[26px] font-[650] tracking-[-0.02em]">Audit request received.</h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted)]">
                      Thanks, <span className="font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">{form.name}</span>.
                      We will audit the review for{' '}
                      <span className="font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">{form.business}</span>{' '}
                      and contact you at{' '}
                      <span className="font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">{form.contact}</span>.
                      {urgent && ' Your case is marked urgent, so it goes to the front of the audit queue.'}
                    </p>
                    <ol className="mt-7">
                      {[
                        'Within 24 hours: we audit the review against Google policy.',
                        'Then: a clear yes or no, with the fixed price if it qualifies.',
                        'Only after removal: payment. If it stays, you pay nothing.',
                      ].map((t, i) => (
                        <li key={t} className="anim-step-in flex items-start gap-4 border-t border-[var(--line)] py-4 text-[15px] font-medium" style={{ animationDelay: `${200 + i * 160}ms` }}>
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--lavender-2)] text-xs font-semibold text-[var(--primary-strong)]">
                            {i + 1}
                          </span>
                          {t}
                        </li>
                      ))}
                    </ol>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setStep(1);
                        setErrors({});
                        setUrgent(false);
                        setForm({ business: '', link: '', name: '', contact: '', review: '' });
                      }}
                      className="mt-7 inline-flex min-h-[52px] items-center justify-center rounded-full border border-[var(--line)] bg-white px-7 text-[15px] font-semibold transition hover:border-[var(--lavender-border)] hover:text-[var(--primary)] active:scale-[0.98]"
                    >
                      Request another audit
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitForm} noValidate>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-[20px] font-[650] tracking-[-0.01em]">
                        {step === 1 ? 'Your business' : 'Where do we reply?'}
                      </h3>
                      <span className="flex items-center gap-2 text-[13px] font-medium text-[var(--muted)]">
                        <span className="flex gap-1.5" aria-hidden>
                          {[1, 2].map((d) => (
                            <span key={d} className={`h-2 rounded-full transition-all duration-500 ${step >= d ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-[var(--lavender-border)]'}`} />
                          ))}
                        </span>
                        Step {step} of 2
                      </span>
                    </div>
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-valuemin={1} aria-valuemax={2} aria-valuenow={step} aria-label={`Step ${step} of 2`}>
                      <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-bright)] transition-[width] duration-500 ease-out" style={{ width: step === 1 ? '50%' : '100%' }} />
                    </div>

                    {urgent && (
                      <p className="anim-error-in mt-5 flex items-center gap-2 rounded-xl border border-[#f3c6c0] bg-[#fdf3f2] px-4 py-3 text-sm font-medium text-[var(--red)]">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--red)]" aria-hidden />
                        <span className="flex-1">Urgent case — your audit will be prioritized.</span>
                        <button type="button" aria-label="Remove urgent mark" onClick={() => setUrgent(false)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition hover:bg-white">
                          <X size={15} />
                        </button>
                      </p>
                    )}

                    <div key={step} className={stepDir === 'forward' ? 'anim-step-in' : 'anim-step-back'}>
                      {step === 1 ? (
                        <div className="mt-8 space-y-6">
                          <div>
                            <label htmlFor="business" className="mb-2 block text-sm font-semibold">Business name</label>
                            <input id="business" className={inputCls(!!errors.business)} placeholder="e.g. Bright Smile Dental" value={form.business} onChange={setField('business')} autoComplete="organization" aria-invalid={!!errors.business} aria-describedby={errors.business ? 'business-error' : undefined} />
                            {fieldError('business')}
                          </div>
                          <div>
                            <label htmlFor="link" className="mb-2 block text-sm font-semibold">Google Maps link</label>
                            <input id="link" className={inputCls(!!errors.link)} placeholder="Paste your Google Maps link" value={form.link} onChange={setField('link')} inputMode="url" aria-invalid={!!errors.link} aria-describedby={errors.link ? 'link-error' : 'link-help'} />
                            {errors.link ? fieldError('link') : (
                              <p id="link-help" className="mt-2 text-[13px] leading-[1.55] text-[var(--muted)]">
                                Open your business on Google Maps, tap Share, and paste the link.
                                This is how we find the exact profile.
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-8 space-y-6">
                          <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-semibold">Your name</label>
                            <input id="name" className={inputCls(!!errors.name)} placeholder="Your full name" value={form.name} onChange={setField('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
                            {fieldError('name')}
                          </div>
                          <div>
                            <label htmlFor="contact" className="mb-2 block text-sm font-semibold">WhatsApp or email</label>
                            <input id="contact" className={inputCls(!!errors.contact)} placeholder="+1 555 000 1234 or you@email.com" value={form.contact} onChange={setField('contact')} autoComplete="email" aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'contact-error' : 'contact-help'} />
                            {errors.contact ? fieldError('contact') : (
                              <p id="contact-help" className="mt-2 text-[13px] leading-[1.55] text-[var(--muted)]">
                                Your audit result is sent here within 24 hours. Nothing else.
                              </p>
                            )}
                          </div>
                          <div>
                            <label htmlFor="review" className="mb-2 block text-sm font-semibold">
                              The negative review <span className="font-medium text-[var(--muted)]">(optional)</span>
                            </label>
                            <textarea
                              id="review"
                              rows={3}
                              className="w-full resize-y rounded-xl border border-[var(--line)] bg-white px-4 py-3.5 text-base text-[var(--ink)] outline-none transition placeholder:text-[var(--faint)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--lavender-2)]"
                              placeholder="Paste the review, or tell us why it is unfair — for example, this person was never a customer."
                              value={form.review}
                              onChange={setField('review')}
                            />
                            <p className="mt-2 text-[13px] leading-[1.55] text-[var(--muted)]">
                              Skip this if you prefer — we can find the review from your profile.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {submitError && (
                      <p role="alert" className="anim-error-in mt-6 flex items-start gap-2 rounded-xl border border-[#f3c6c0] bg-[#fdf3f2] px-4 py-3.5 text-sm font-medium text-[var(--red)]">
                        <CircleAlert size={16} className="mt-0.5 shrink-0" />
                        {submitError}
                      </p>
                    )}

                    <div className="mt-8 flex gap-3">
                      {step === 2 && (
                        <button type="button" onClick={() => { setStepDir('back'); setStep(1); }} className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-6 text-[15px] font-semibold transition hover:border-[var(--lavender-border)] hover:text-[var(--primary)] active:scale-[0.98]">
                          <ArrowLeft size={16} /> Back
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="magnetic group inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-primary)] transition hover:bg-[var(--primary-strong)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {submitting ? (
                          <><Loader2 size={17} className="animate-spin" /> Sending your request…</>
                        ) : step === 1 ? (
                          <>Continue <ArrowRight size={16} className={btnArrow} /></>
                        ) : (
                          <>Request my free audit <ArrowRight size={16} className={btnArrow} /></>
                        )}
                      </button>
                    </div>
                    <p className="mt-5 text-center text-[13px] text-[var(--muted)]">
                      No advance payment · No card required · Confidential
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="bg-[var(--plum-footer)] pb-28 text-white lg:pb-0">
        <div className={`${wrap} pt-16 lg:pt-20`}>
          <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-8">
            <div>
              <a href="#top" aria-label="Remove Quick — back to top" className="inline-flex min-h-[48px] items-center rounded-full">
                <Logo dark />
              </a>
              <p className="mt-4 max-w-xs text-[15px] leading-[1.65] text-[#b8add6]">
                Google Review Removal, Done Right. Free audit first, payment only after removal.
              </p>
              <p className="mt-6 flex items-start gap-2 text-sm leading-[1.6] text-[#b8add6]">
                <MapPin size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
                Serving local businesses in the US, UK, Canada and Australia
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#b8add6]">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--primary-bright)]" />
                No advance payment
              </p>
            </div>
            <nav aria-label="Company">
              <h3 className="label-caps text-[#a78bfa]">Company</h3>
              <ul className="mt-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-white/75 transition hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services">
              <h3 className="label-caps text-[#a78bfa]">Services</h3>
              <ul className="mt-3">
                {['Fake reviews', 'Competitor attacks', 'Spam and bots', 'Ex-employee reviews', 'Abusive content'].map((label) => (
                  <li key={label}>
                    <a href="#what-we-remove" className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-white/75 transition hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="label-caps text-[#a78bfa]">Support</h3>
              <ul className="mt-3">
                <li>
                  <a href="#free-audit" className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-white/75 transition hover:text-white">Free audit</a>
                </li>
                <li>
                  <a href="#free-audit" onClick={() => setUrgent(true)} className="link-underline inline-flex min-h-[44px] items-center gap-2 text-[15px] text-white/75 transition hover:text-white">
                    <span className="h-2 w-2 rounded-full bg-[var(--red)]" aria-hidden />
                    Urgent case
                  </a>
                </li>
                <li>
                  <a href="#faq" className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-white/75 transition hover:text-white">FAQ</a>
                </li>
                <li>
                  <button type="button" aria-expanded={legal === 'privacy'} onClick={() => setLegal(legal === 'privacy' ? null : 'privacy')} className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-white/75 transition hover:text-white">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" aria-expanded={legal === 'terms'} onClick={() => setLegal(legal === 'terms' ? null : 'terms')} className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-white/75 transition hover:text-white">
                    Terms
                  </button>
                </li>
              </ul>
              <p className="mt-4 text-sm text-white/40">Reply within 24 hours</p>
            </div>
          </div>

          {legal && (
            <div className="anim-fade-up mb-12 rounded-2xl border border-white/15 p-6">
              <div className="flex items-start gap-4">
                <h3 className="flex-1 text-[15px] font-semibold">{legal === 'privacy' ? 'Privacy Policy' : 'Terms'}</h3>
                <button type="button" aria-label="Close" onClick={() => setLegal(null)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white/35">
                  <X size={16} strokeWidth={1.75} />
                </button>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-[1.65] text-white/55">
                {legal === 'privacy'
                  ? 'Remove Quick only uses the details you submit in the free audit form to audit your review and contact you about it. We never ask for your Google password, and we do not sell your details.'
                  : 'Remove Quick only helps report reviews that violate Google review policies, through Google\u2019s own reporting process. Genuine customer reviews cannot be removed and no outcome is guaranteed — which is why you pay only after a review is actually removed.'}
              </p>
            </div>
          )}

          <Reveal>
            <div className="relative overflow-hidden border-t border-[rgba(167,139,250,0.25)] pt-8">
              <p aria-hidden className="select-none whitespace-nowrap text-center text-[clamp(3rem,12vw,10rem)] font-[650] leading-[0.95] tracking-[-0.04em]">
                {'Remove '.split('').map((ch, i) => (
                  <span key={`a${i}`} className="footer-letter text-white/15" style={{ '--li': i } as React.CSSProperties}>{ch === ' ' ? '\u00A0' : ch}</span>
                ))}
                {'Quick'.split('').map((ch, i) => (
                  <span key={`b${i}`} className="footer-letter text-[rgba(167,139,250,0.55)]" style={{ '--li': i + 7 } as React.CSSProperties}>{ch}</span>
                ))}
              </p>
              <span aria-hidden className="footer-shine pointer-events-none absolute inset-0" />
            </div>
          </Reveal>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-[rgba(167,139,250,0.25)] py-6">
            <p className="text-[13px] text-white/40">© 2026 Remove Quick. No advance payment. No removal, no fee.</p>
            <span className="flex flex-wrap items-center gap-x-2 sm:ml-auto">
              <button type="button" aria-expanded={legal === 'privacy'} onClick={() => setLegal(legal === 'privacy' ? null : 'privacy')} className="flex min-h-[44px] items-center rounded-md px-2 text-[13px] text-white/40 transition hover:text-white">
                Privacy
              </button>
              <button type="button" aria-expanded={legal === 'terms'} onClick={() => setLegal(legal === 'terms' ? null : 'terms')} className="flex min-h-[44px] items-center rounded-md px-2 text-[13px] text-white/40 transition hover:text-white">
                Terms
              </button>
              <a href="#top" aria-label="Back to top" className="group relative ml-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[var(--primary-bright)] hover:text-white">
                <svg width="44" height="44" viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                  <circle ref={ringRef} cx="22" cy="22" r="18" fill="none" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" strokeDasharray="113" strokeDashoffset="113" />
                </svg>
                <ArrowUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
              </a>
            </span>
          </div>
          <p className="max-w-3xl pb-10 text-[12px] leading-[1.65] text-white/35">
            Not affiliated with Google. We only help report reviews that violate Google policies,
            through Google&rsquo;s own reporting process. Google and Google Maps are trademarks of Google LLC.
          </p>
        </div>
      </footer>

      {/* Mobile sticky CTA — hides while the form is on screen */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pt-3 transition-transform duration-300 lg:hidden ${
          formInView ? 'pointer-events-none translate-y-full' : 'translate-y-0'
        }`}
        style={{ paddingBottom: 'max(0.75rem, var(--safe-area-inset-top))' }}
      >
        <a href="#free-audit" className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 text-[15px] font-semibold text-white shadow-[0_12px_36px_rgba(109,40,217,0.45)] transition active:scale-[0.98]">
          Start my free audit — pay after removal <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}





