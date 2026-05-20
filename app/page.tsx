"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  AnimatePresence,
} from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { ArrowLeft, Phone, MapPin, Clock, Navigation, Link as LinkIcon } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTiktok, FaSnapchatGhost } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ─────────────────────────────────── data */

const NAV = [
  { href: "#rituals", label: "الخدمات" },
  { href: "#philosophy", label: "عن بريث" },
  { href: "#seasonal", label: "العرض" },
  { href: "#journal", label: "المساحة" },
  { href: "#location", label: "الموقع" },
  { href: "#booking", label: "الحجز" },
];

const MARQUEE = [
  "بريث",
  "هدوء",
  "استرخاء",
  "عناية",
  "مساج",
  "زيوت",
  "نضارة",
  "ضوء",
  "حمّام",
  "راحة",
  "ورد",
  "عود",
  "توازن",
];

const STATS = [
  { num: 6,  sup: "غرف",    lbl: "غرف خاصة وهادئة مصممة للخصوصية والراحة من لحظة الوصول." },
  { num: 18, sup: "خدمة",   lbl: "مساج، عناية وجه، حمّام، وبرامج استرخاء للجسم والبشرة." },
  { num: 9,  sup: "سنوات",  lbl: "خبرة متوسطة لفريق العناية في تقنيات المساج والعلاجات الهادئة." },
  { num: 94, sup: "٪",      lbl: "من الضيفات يقيّمن تجربتهن بأنها ممتازة أو يكررن الزيارة." },
];

const RITUALS = [
  {
    idx: "٠١",
    name: "المساج الموقّع من بريث",
    sub: "مساج موقّع · ١٢٠ دقيقة",
    desc: "جلسة مساج مميزة بزيوت دافئة وضغط متوازن لتخفيف الشد في الظهر والكتفين وتهدئة الجسم بالكامل.",
    dur: "١٢٠ دقيقة",
    price: "٨٥٠ ر.س",
    img: "/img/oil-pour.jpg",
  },
  {
    idx: "٠٢",
    name: "تنظيف وتألق للوجه",
    sub: "عناية وجه · ٩٠ دقيقة",
    desc: "تنظيف عميق لطيف، تدليك للوجه، قناع مرطب، وسيروم يمنح البشرة إشراقة صحية قبل المناسبات أو بعد الإرهاق.",
    dur: "٩٠ دقيقة",
    price: "٧٢٠ ر.س",
    img: "/img/blossom-oils.jpg",
  },
  {
    idx: "٠٣",
    name: "الحمّام المغربي",
    sub: "بخار · صابون أسود · شطف",
    desc: "بخار دافئ، صابون أسود، تقشير للجسم، وغسل نهائي يترك البشرة أنعم وأنظف بإحساس خفيف ومنعش.",
    dur: "١٠٥ دقيقة",
    price: "٦٨٠ ر.س",
    img: "/img/ritual-scrub.jpg",
  },
  {
    idx: "٠٤",
    name: "لفّ الجسم بالعود والعسل",
    sub: "نواة التمر · عسل خام · عود",
    desc: "تقشير ناعم، عسل خام، وبلسم عود دافئ لعناية مغذية بالجسم مع رائحة راقية تبقى بعد الجلسة.",
    dur: "١١٠ دقيقة",
    price: "٧٨٠ ر.س",
    img: "/img/treatment.jpg",
  },
  {
    idx: "٠٥",
    name: "جلسة الثنائي",
    sub: "جناح لشخصين · ١٢٠ دقيقة",
    desc: "جناح مزدوج لشخصين، جلستان مساج متزامنتان، ووقت هادئ للشاي بعد العلاج. مناسب للزوجين أو الصديقات.",
    dur: "١٢٠ دقيقة",
    price: "١٬٦٤٠ ر.س",
    img: "/img/courtyard.jpg",
  },
  {
    idx: "٠٦",
    name: "نصف يوم بريث",
    sub: "حمّام · مساج · فيشل · شاي",
    desc: "برنامج متكامل يجمع الحمّام، المساج، عناية الوجه، واستراحة شاي. تجربة مثالية ليوم عناية كامل.",
    dur: "٤ ساعات",
    price: "٢٬٢٠٠ ر.س",
    img: "/img/hero.jpg",
  },
];

const FEAT_STEPS = [
  { n: "٠١", ttl: "تقشير بملح البحر", sub: "تحضير لطيف للجسم يزيل الجفاف ويترك البشرة أنعم قبل المساج.", dur: "٢٥ دقيقة" },
  { n: "٠٢", ttl: "مساج بزيت الورد", sub: "ضغط متوسط وحركات طويلة للظهر والكتفين والساقين مع زيت عطري خفيف.", dur: "٦٠ دقيقة" },
  { n: "٠٣", ttl: "استراحة شاي باردة", sub: "وقت قصير بعد الجلسة مع شاي ورد بارد وتمور لإكمال التجربة بهدوء.", dur: "٣٥ دقيقة" },
];

/* WhatsApp config — edit number to your business WhatsApp */
const WHATSAPP_NUMBER = "966555165956";
const PHONE_DISPLAY = "+966 55 516 5956";
const PHONE_HREF = "tel:+966555165956";
const LINKTREE_URL = "https://linktr.ee/Brreathe";
const WHATSAPP_DEFAULT_MSG = "السلام عليكم، أرغب بمعرفة المزيد عن جلسات بريث سبا والحجز.";
const waLink = (msg: string = WHATSAPP_DEFAULT_MSG) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const SOCIALS = [
  {
    label: "إنستغرام",
    href: "https://www.instagram.com/breathe.sa?igsh=NGVhN2U2NjQ0Yg%3D%3D&utm_source=qr",
    Icon: FaInstagram,
  },
  {
    label: "تيك توك",
    href: "https://www.tiktok.com/@breathe.riyadh?_t=8immatnjnfw&_r=1",
    Icon: FaTiktok,
  },
  {
    label: "سناب شات",
    href: "https://t.snapchat.com/mZIEd9An",
    Icon: FaSnapchatGhost,
  },
];

function WhatsAppIcon({ size = 16, className }: { size?: number; className?: string }) {
  return <FaWhatsapp size={size} aria-hidden="true" className={className} />;
}

function SocialIcons({
  variant = "ink",
  size = 14,
}: {
  variant?: "ink" | "light";
  size?: number;
}) {
  const base =
    variant === "light"
      ? "border-white/25 text-white/80 hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-white/5"
      : "border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--bg-2)]";
  return (
    <div className="flex items-center gap-2">
      {SOCIALS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${base}`}
        >
          <Icon size={size} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

const SPACES = [
  {
    src: "/img/journal-1.jpg",
    tag: "الأجنحة الخاصة",
    en: "الأجنحة الخاصة",
    ttl: "ست غرف هادئة، إضاءة دافئة، وخصوصية كاملة.",
    desc: "كل جناح مهيّأ لجلسة واحدة في كل مرة، بإضاءة منخفضة وأنسجة طبيعية.",
  },
  {
    src: "/img/journal-2.jpg",
    tag: "الصيدلية",
    en: "الصيدلية",
    ttl: "زيوت، أملاح، وأقنعة مختارة بعناية.",
    desc: "تركيبات خفيفة برائحة الورد والعود تُحضَّر للجلسة وتعود معك إلى البيت.",
  },
  {
    src: "/img/journal-3.jpg",
    tag: "حديقة الشاي",
    en: "حديقة الشاي",
    ttl: "استراحة هادئة بعد كل جلسة.",
    desc: "شاي ورد بارد، تمر، ومقعد في الظل قبل أن تعودي إلى يومك.",
  },
];

const TESTIMONIALS = [
  { name: "ليان باعشن", meta: "زائرة من جدة", quote: "المكان هادئ من أول دقيقة. المساج كان ممتازاً، والفريق فهم بالضبط أين كان التوتر في جسمي." },
  { name: "سارة الحربي", meta: "جلسة المساج الموقّع", quote: "خرجت أخف بكثير. أحببت أن التجربة فاخرة بدون تكلف، وكل التفاصيل مرتبة ونظيفة." },
  { name: "نورة الغامدي", meta: "برنامج نصف اليوم", quote: "أفضل خيار ليوم عناية كامل. حمّام، مساج، فيشل، وبعدها شاي بهدوء. تجربة تستحق التكرار." },
];

const PILLS = [
  "المساج الموقّع",
  "تنظيف وتألق للوجه",
  "الحمّام المغربي",
  "لفّ العود والعسل",
  "برنامج نصف اليوم",
  "أحتاج توصية",
];

/* ─────────────────────────────────── primitives */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="mono inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-3)]">
      <span className="block h-px w-8 bg-[var(--gold)]" />
      {children}
    </span>
  );
}

function MagneticBtn({
  href,
  children,
  variant = "ink",
  size = "md",
  onClick,
  type,
  target,
  rel,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "ink" | "ghost" | "gold" | "rose" | "outline-light" | "whatsapp";
  size?: "sm" | "md";
  onClick?: () => void;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 14);
    y.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 14);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles = {
    ink:           "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)] hover:bg-transparent hover:text-[var(--ink)]",
    ghost:         "border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]",
    gold:          "border-[var(--gold)] bg-[var(--gold)] text-[var(--ink)] hover:bg-[#b08850] hover:border-[#b08850]",
    rose:          "border-[var(--rose)] bg-[var(--rose)] text-white hover:bg-[#c08585] hover:border-[#c08585]",
    "outline-light":"border-white/40 text-white hover:border-white hover:bg-white hover:text-[var(--ink)]",
    whatsapp:      "border-[#25D366] bg-[#25D366] text-white hover:bg-[#1da851] hover:border-[#1da851]",
  } as const;

  const sizeClasses =
    size === "sm"
      ? "px-5 py-2.5 text-[12px] gap-2"
      : "px-7 py-4 text-[13px] gap-3";

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={`group relative inline-flex items-center rounded-full border font-medium tracking-wide transition-colors duration-300 ${sizeClasses} ${styles[variant]}`}
    >
      <span className="relative">{children}</span>
      <ArrowLeft size={size === "sm" ? 12 : 14} className="transition-transform duration-300 group-hover:-translate-x-1" />
    </motion.span>
  );

  return href ? (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      target={target}
      rel={rel}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      {inner}
    </a>
  ) : (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type ?? "button"}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      {inner}
    </button>
  );
}

/* split-words headline with mask reveal driven by Framer */
function SplitHeading({
  text,
  className,
  style,
  delay = 0,
  as: Tag = "h2",
}: {
  text: (string | { it: string })[];
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4";
}) {
  return (
    <Tag className={className} style={style}>
      {text.map((part, i) => {
        const words = (typeof part === "string" ? part : part.it).split(" ");
        const italic = typeof part !== "string";
        return words.map((w, j) => (
          <span key={`${i}-${j}`} className="word-mask">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                delay: delay + (i * words.length + j) * 0.08,
                duration: 1.05,
                ease: [0.2, 0.7, 0.2, 1],
              }}
              className={italic ? "text-[var(--rose)]" : ""}
            >
              {w}&nbsp;
            </motion.span>
          </span>
        ));
      })}
    </Tag>
  );
}

/* count-up number used in stats — mounts a tween when in view */
function CountUp({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{val.toLocaleString("ar-SA")}</span>;
}

/* ─────────────────────────────────── custom cursor */

function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 280, damping: 24, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 280, damping: 24, mass: 0.4 });
  const [scale, setScale] = useState(1);
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("has-custom-cursor");
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      if (t) {
        setScale(2.4);
        setText(t.dataset.cursor || null);
      } else {
        const interactive = (e.target as HTMLElement)?.closest("a, button, input, textarea, [role='button']");
        setScale(interactive ? 1.8 : 1);
        setText(null);
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  return (
    <motion.div
      style={{ translateX: sx, translateY: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
    >
      <motion.div
        animate={{ scale, opacity: text ? 1 : 0.85 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="relative -translate-x-1/2 -translate-y-1/2"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] mix-blend-difference">
          {text && (
            <span className="mono text-[8px] font-medium uppercase tracking-[0.18em] text-white">
              {text}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────── nav */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 14);
    onS();
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 md:px-12 md:py-3.5">
          <a href="#" aria-label="Breathe Beauty And Spa" className="relative flex items-center">
            <Image
              src="/logo.png"
              alt="Breathe Beauty And Spa"
              width={250}
              height={200}
              priority
              className="h-12 w-auto md:h-14"
            />
          </a>

          <div className="hidden items-center gap-9 text-[13px] font-light text-[var(--ink-2)] md:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="group relative" data-cursor="#">
                <span className="transition-colors group-hover:text-[var(--rose)]">{n.label}</span>
                <span className="absolute -bottom-1.5 right-0 block h-0.5 w-0 bg-[var(--rose)] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden md:block">
              <SocialIcons variant="ink" />
            </div>
            <a
              href={LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="جميع روابطنا"
              className="hidden h-9 items-center gap-2 rounded-full border border-[var(--line)] px-3 text-[11px] tracking-[0.18em] text-[var(--ink-2)] transition-colors duration-300 hover:border-[var(--gold)] hover:text-[var(--gold)] md:inline-flex"
            >
              <LinkIcon size={13} />
              <span className="mono uppercase">linktree</span>
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتساب"
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_18px_-8px_rgba(37,211,102,0.7)] transition-colors duration-300 hover:bg-[#1da851] md:flex"
            >
              <WhatsAppIcon size={14} />
            </a>
            <div className="hidden md:block">
              <MagneticBtn href="#booking" variant="ink" size="sm">احجزي جلسة</MagneticBtn>
            </div>
            <button
              aria-label={open ? "إغلاق" : "القائمة"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ink)] md:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-[var(--ink)] transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-[var(--ink)] transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-[var(--bg)] md:hidden"
          >
            {/* ambient blob */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 end-[-15%] h-[60vmin] w-[60vmin] rounded-full opacity-30 blur-[100px]"
              style={{ background: "radial-gradient(circle, var(--peach) 0%, transparent 70%)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 start-[-15%] h-[55vmin] w-[55vmin] rounded-full opacity-25 blur-[100px]"
              style={{ background: "radial-gradient(circle, var(--rose) 0%, transparent 70%)" }}
            />

            <div className="relative flex flex-1 flex-col justify-between px-6 pb-10 pt-24">
              <div className="flex flex-col">
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mono mb-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[var(--ink-3)]"
                >
                  <span className="block h-px w-8 bg-[var(--gold)]" />
                  القائمة
                </motion.span>
                <ul className="flex flex-col">
                  {NAV.map((n, i) => (
                    <motion.li
                      key={n.label}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.55, delay: 0.12 + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
                      className="border-b border-[var(--line)]"
                    >
                      <a
                        href={n.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-5 text-[26px] font-bold tracking-[-0.005em] text-[var(--ink)]"
                      >
                        <span>{n.label}</span>
                        <span className="mono text-[11px] tracking-[0.18em] text-[var(--ink-3)] transition-colors group-active:text-[var(--gold)]">
                          ٠{i + 1}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col gap-3"
              >
                <a
                  href="#booking"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 text-[13px] font-medium text-[var(--bg)]"
                >
                  احجزي جلسة <ArrowLeft size={14} />
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-[13px] font-medium text-white"
                >
                  <WhatsAppIcon size={15} /> تواصلي عبر واتساب
                </a>
                <a
                  href={LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[var(--ink)] px-7 py-4 text-[13px] font-medium text-[var(--ink)]"
                >
                  <LinkIcon size={15} /> جميع روابطنا · Linktree
                </a>
                <div className="flex items-center justify-center pt-1">
                  <SocialIcons variant="ink" size={15} />
                </div>
                <div className="flex items-center justify-between text-[12px] text-[var(--ink-2)]">
                  <a href={PHONE_HREF} dir="ltr" className="mono tracking-wider">
                    {PHONE_DISPLAY}
                  </a>
                  <a href="mailto:hello@breath.sa" dir="ltr" className="mono tracking-wider">
                    hello@breath.sa
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-[72px] md:h-[84px]" />
    </>
  );
}

/* ─────────────────────────────────── sticky mobile CTA */

function MobileStickyCTA() {
  const [show, setShow] = useState(false);
  const [bookingInView, setBookingInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = document.getElementById("booking");
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setBookingInView(e.isIntersecting),
      { rootMargin: "-15% 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const visible = show && !bookingInView;
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/95 p-1.5 shadow-[0_20px_50px_-20px_rgba(40,25,15,0.45)] backdrop-blur-xl md:hidden"
        >
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصلي عبر واتساب"
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_-8px_rgba(37,211,102,0.7)]"
          >
            <WhatsAppIcon size={18} />
          </a>
          <a
            href="#booking"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-4 py-3 text-[13px] font-semibold text-[var(--bg)]"
          >
            احجزي جلسة <ArrowLeft size={14} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────────────── animated WhatsApp FAB */

function WhatsAppFAB() {
  const [show, setShow] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصلي عبر واتساب"
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group fixed bottom-24 z-[55] flex items-center md:bottom-6"
          style={{ insetInlineStart: "1.25rem" }}
        >
          {/* pulse rings */}
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="absolute h-14 w-14 rounded-full bg-[#25D366] opacity-30 [animation:wa-ping_2.2s_cubic-bezier(0,0,0.2,1)_infinite]" />
            <span className="absolute h-14 w-14 rounded-full bg-[#25D366] opacity-20 [animation:wa-ping_2.2s_cubic-bezier(0,0,0.2,1)_infinite] [animation-delay:1.1s]" />
          </span>

          {/* expandable label */}
          <motion.span
            initial={false}
            animate={{
              width: hovered ? "auto" : 0,
              opacity: hovered ? 1 : 0,
              marginInlineEnd: hovered ? 8 : 0,
            }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative overflow-hidden whitespace-nowrap rounded-full bg-[var(--ink)] py-2 ps-3 pe-4 text-[12px] font-medium text-white"
          >
            تواصلي عبر واتساب
          </motion.span>

          {/* main button */}
          <motion.span
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_32px_-8px_rgba(37,211,102,0.6)] transition-colors duration-300 group-hover:bg-[#1da851]"
          >
            <WhatsAppIcon size={26} />
            <span className="absolute -top-1 -end-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--rose)] opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--rose)]" />
            </span>
          </motion.span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────────────── hero (cinematic slider) */

const HERO_SLIDES = [
  {
    src: "/img/slider/slide-1.jpg",
    alt: "غرفة علاج هادئة في بريث سبا",
    tag: "غرفة العلاج · جدة",
    eyebrow: "بريث سبا · جدة · بموعد مسبق",
    headline: ["خذي", { it: "نَفَساً" }, "أعمق."] as (string | { it: string })[],
    sub:
      "مساحة هادئة في جدة للمساج، الفيشل، الحمّام المغربي، وبرامج العناية بالجسم — دافئة، نظيفة، وفاخرة بدون مبالغة.",
  },
  {
    src: "/img/slider/slide-2.jpg",
    alt: "صب الزيت الدافئ خلال جلسة مساج",
    tag: "المساج الموقّع · ١٢٠ دقيقة",
    eyebrow: "الجلسة الموقّعة",
    headline: ["مساج", { it: "موقّع" }, "بزيوت دافئة."] as (string | { it: string })[],
    sub:
      "ضغط متوازن، حركات طويلة، وزيوت عطرية خفيفة — جلسة تخفّف عنك ثقل الأسبوع وتعيد إيقاع جسمك.",
  },
  {
    src: "/img/slider/slide-3.jpg",
    alt: "الحمّام المغربي في بريث سبا",
    tag: "الحمّام المغربي · ١٠٥ دقيقة",
    eyebrow: "الحمّام المغربي",
    headline: ["حمّامٌ", { it: "دافئ،" }, "بشرة أنعم."] as (string | { it: string })[],
    sub:
      "بخار لطيف، صابون أسود، تقشير متوازن، وغسل نهائي — تجربة عناية كاملة تترك البشرة أخف وأكثر صفاءً.",
  },
  {
    src: "/img/slider/slide-4.jpg",
    alt: "حديقة بريث سبا الداخلية عند الغروب",
    tag: "نصف اليوم · ٤ ساعات",
    eyebrow: "برنامج نصف اليوم",
    headline: ["يومُ", { it: "عنايةٍ" }, "كامل."] as (string | { it: string })[],
    sub:
      "حمّام، مساج، فيشل، واستراحة شاي في الحديقة — برنامج متكامل لمن تريد يوماً هادئاً ومخصّصاً لها.",
  },
];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const slide = HERO_SLIDES[idx];

  const { scrollY } = useScroll();
  const copyY = useTransform(scrollY, [0, 800], [0, -60]);
  const imgY = useTransform(scrollY, [0, 800], [0, 140]);

  // Subtle mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 80, damping: 20 });
  const smy = useSpring(my, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mx.set(((e.clientX - w / 2) / w) * 14);
      my.set(((e.clientY - h / 2) / h) * 14);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => setIdx((p) => (p + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(id);
  }, []);

  const go = (n: number) => setIdx((n + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Touch swipe (mobile)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0;
    let startY = 0;
    let active = false;
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      active = true;
    };
    const onEnd = (e: TouchEvent) => {
      if (!active) return;
      active = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        // RTL: swipe-left advances, swipe-right goes back
        if (dx < 0) go(idx + 1);
        else go(idx - 1);
      }
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [idx]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* stacked slide images — crossfade + slow ken-burns zoom on active */}
      <motion.div style={{ y: imgY, x: smx, translateY: smy }} className="absolute inset-0">
        {HERO_SLIDES.map((s, k) => (
          <motion.div
            key={s.src}
            initial={false}
            animate={{ opacity: k === idx ? 1 : 0, scale: k === idx ? 1 : 1.08 }}
            transition={{
              opacity: { duration: 1.4, ease: [0.4, 0, 0.2, 1] },
              scale: { duration: 7.5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={k === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* duotone tint + vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--ink)]/85 via-[var(--ink)]/35 to-[var(--ink)]/45" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(120% 70% at 50% 30%, transparent 0%, rgba(21,17,15,.6) 100%)" }}
      />

      {/* ambient glow blob */}
      <div
        aria-hidden
        className="glow-drift pointer-events-none absolute end-[-10%] top-[15%] h-[55vmin] w-[55vmin] rounded-full opacity-40 blur-[100px]"
        style={{ background: "radial-gradient(circle, var(--rose) 0%, transparent 70%)" }}
      />

      {/* centered content */}
      <motion.div
        style={{ y: copyY }}
        className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-28 pt-24 text-center md:px-10 md:pb-32"
      >
        <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center gap-5 md:gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`eb-${idx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="mono inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/85 md:gap-3 md:text-[11px] md:tracking-[0.28em]">
                <span className="block h-px w-6 bg-[var(--gold)] md:w-8" />
                {slide.eyebrow}
                <span className="block h-px w-6 bg-[var(--gold)] md:w-8" />
              </span>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <SplitHeading
              key={`h-${idx}`}
              as="h1"
              text={slide.headline}
              className="font-extrabold leading-[1.1] tracking-[-0.02em] text-white"
              style={{ fontSize: "clamp(34px, 8vw, 116px)" }}
              delay={0.05}
            />
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={`p-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
              className="max-w-[620px] text-[14px] leading-[1.8] text-white/85 md:text-[17px] md:leading-[1.85]"
            >
              {slide.sub}
            </motion.p>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="mt-1 flex w-full flex-wrap justify-center gap-2 md:mt-2 md:gap-3"
          >
            <MagneticBtn href="#booking" variant="gold">احجزي جلسة</MagneticBtn>
            <MagneticBtn href="#rituals" variant="outline-light">شاهدي الخدمات</MagneticBtn>
          </motion.div>
        </div>
      </motion.div>

      {/* slide tag (top corner) */}
      <div className="pointer-events-none absolute top-20 end-4 md:top-24 md:end-12">
        <AnimatePresence mode="wait">
          <motion.span
            key={`tag-${idx}`}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.6 }}
            className="mono rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md md:px-4 md:py-2 md:text-[10px] md:tracking-[0.24em]"
            dir="ltr"
          >
            {String(idx + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")} · {slide.tag}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* controls: prev / dots / next */}
      <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-3 md:bottom-8 md:gap-5">
        <div className="flex items-center gap-3 md:gap-5">
          <button
            type="button"
            aria-label="السابق"
            onClick={() => go(idx - 1)}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--ink)] md:h-11 md:w-11"
          >
            <ArrowLeft size={15} className="rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>

          <div className="flex items-center gap-1.5 md:gap-2">
            {HERO_SLIDES.map((_, k) => (
              <button
                key={k}
                type="button"
                aria-label={`الشريحة ${k + 1}`}
                onClick={() => go(k)}
                className="group relative h-1.5 overflow-hidden rounded-full bg-white/20 transition-all duration-500"
                style={{ width: k === idx ? 36 : 14 }}
              >
                {k === idx && (
                  <motion.span
                    key={`bar-${idx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6.5, ease: "linear" }}
                    style={{ originX: 0 }}
                    className="absolute inset-0 block bg-[var(--gold)]"
                  />
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="التالي"
            onClick={() => go(idx + 1)}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--ink)] md:h-11 md:w-11"
          >
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>
        </div>

        <span className="mono hidden text-[10px] uppercase tracking-[0.32em] text-white/55 md:inline">
          انزل للأسفل
        </span>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── marquee strip */

function Marquee() {
  return (
    <div className="border-y border-[var(--line)] bg-[var(--bg-2)] py-7 overflow-hidden">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap will-change-transform" dir="ltr">
        {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((w, i) => (
          <span key={i} className="flex items-center gap-12 text-[var(--ink)]">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: i % 2 ? "var(--rose)" : "var(--gold)" }}
            />
            <span className="text-[22px] font-light md:text-[32px]" dir="rtl">
              {w}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────── stats */

function Stats() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg)] py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Eyebrow>منذ ٢٠١٨</Eyebrow>
        <div className="mt-12 grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              className={`px-2 ${i < STATS.length - 1 ? "md:border-l md:border-[var(--line)]" : ""}`}
            >
              <div
                className="font-extrabold leading-none tracking-[-0.04em]"
                style={{ fontSize: "clamp(56px, 6vw, 96px)" }}
              >
                <CountUp to={s.num} />
                <sup className="mono ms-2 align-super text-[12px] tracking-[0.2em] text-[var(--gold)]">
                  {s.sup}
                </sup>
              </div>
              <p className="mt-4 max-w-[220px] text-[13px] leading-relaxed text-[var(--ink-2)]">
                {s.lbl}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── philosophy (sticky split) */

function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative bg-[var(--bg)] py-20 md:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 md:grid-cols-[1fr_1.05fr] md:gap-24 md:px-12">
        {/* sticky text */}
        <div className="md:sticky md:top-28 md:h-fit">
          <Eyebrow>عن بريث · ٠٢</Eyebrow>
          <SplitHeading
            text={["هدوء", "واضح،", { it: "عناية" }, "حقيقية."]}
            className="my-8 font-extrabold leading-[1.12] tracking-[-0.018em]"
            style={{ fontSize: "clamp(44px, 5.4vw, 88px)" }}
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9 }}
            className="max-w-[460px] text-[17px] leading-[1.85] text-[var(--ink-2)]"
          >
            صممنا بريث ليكون مكاناً ترتاحين فيه بسرعة: استقبال لطيف، غرف خاصة،
            رائحة خفيفة، وفريق يعرف كيف يوازن بين الراحة والنتيجة. كل جلسة تبدأ
            بسؤال بسيط: ماذا يحتاج جسمك اليوم؟
          </motion.p>
          <div className="mt-10 flex items-center gap-5">
            <div className="h-14 w-14 rounded-full border border-[var(--line)] bg-gradient-to-br from-[var(--peach)] to-[var(--rose)]" />
            <div>
              <div className="text-[18px] font-bold">فريق بريث سبا</div>
              <div className="mono mt-1 text-[10px] tracking-[0.22em] text-[var(--ink-3)]">
                مساج · فيشل · حمّام
              </div>
            </div>
          </div>
        </div>

        {/* scrolling images stack */}
        <div className="flex flex-col gap-6">
          {[
            { src: "/img/courtyard.jpg", label: "استراحة بعد الجلسة", h: "h-[55vh] md:h-[80vh]" },
            { src: "/img/ritual-scrub.jpg", label: "حمّام مغربي", h: "h-[40vh] md:h-[55vh]" },
            { src: "/img/oil-pour.jpg", label: "زيوت مساج دافئة", h: "h-[48vh] md:h-[70vh]" },
          ].map((b, i) => (
            <motion.figure
              key={b.src}
              initial={{ opacity: 0, y: 60, clipPath: "inset(20% 0 0 0)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.08 }}
              className={`relative ${b.h} overflow-hidden`}
            >
              <Image
                src={b.src}
                alt={b.label}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="mono absolute bottom-4 start-4 rounded-sm bg-black/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                {b.label}
              </span>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── rituals (sticky split reveal)
   The image on the right stays pinned; the list scrolls past it.
   Active row drives which image is shown via IntersectionObserver. */

function Rituals() {
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    rowRefs.current.forEach((row, i) => {
      if (!row) return;
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) setActive(i);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      io.observe(row);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section id="rituals" className="relative bg-[var(--dark)] py-20 md:py-32 text-white" ref={wrapRef}>
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <span className="mono inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-white/60">
              <span className="block h-px w-8 bg-[var(--gold)]" />
              الخدمات · ٠٣
            </span>
            <h2
              className="mt-6 font-extrabold leading-[1.12] tracking-[-0.018em]"
              style={{ fontSize: "clamp(44px, 5.4vw, 88px)" }}
            >
              خدمات <span className="text-[var(--gold)]">بريث</span>
              <br />
              الأساسية.
            </h2>
          </div>
          <p className="max-w-[480px] text-[16px] leading-[1.85] text-white/70 md:justify-self-end">
            اختاري بين المساج، الفيشل، الحمّام المغربي، وبرامج العناية الكاملة.
            وإذا كنت غير متأكدة، نساعدك على اختيار الخدمة المناسبة قبل الحجز.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-[1fr_0.9fr] md:gap-20">
          {/* list */}
          <div>
            {RITUALS.map((r, i) => (
              <div
                key={r.idx}
                ref={(el) => { rowRefs.current[i] = el; }}
                className="border-t border-white/10 py-7 transition-colors duration-500 md:py-9"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="mono text-[11px] tracking-[0.18em] text-white/40 md:text-[12px]">
                    {r.idx}
                  </span>
                  <span className="mono text-[9px] uppercase tracking-[0.2em] text-white/40 md:text-[10px] md:tracking-[0.22em]">
                    {r.sub}
                  </span>
                </div>
                <h3
                  className={`mt-3 font-extrabold leading-[1.14] tracking-[-0.012em] transition-colors duration-500 ${
                    active === i ? "text-[var(--gold)]" : "text-white"
                  }`}
                  style={{ fontSize: "clamp(26px, 3.4vw, 56px)" }}
                >
                  {r.name}
                </h3>
                <motion.div
                  initial={false}
                  animate={{
                    height: active === i ? "auto" : 0,
                    opacity: active === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  {/* inline image (mobile only) */}
                  <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[6px] md:hidden">
                    <Image
                      src={r.img}
                      alt={r.name}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                    <span className="mono absolute bottom-3 start-3 rounded-sm bg-black/35 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                      {r.sub}
                    </span>
                  </div>

                  <p className="mt-5 max-w-full text-[14.5px] leading-[1.85] text-white/75 md:max-w-[440px] md:text-[15px] md:leading-[1.8]">
                    {r.desc}
                  </p>
                  <div className="mono mt-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-white/50 md:gap-6 md:text-[11px]">
                    <span>{r.dur}</span>
                    <span className="h-px w-5 bg-white/30 md:w-6" />
                    <span className="text-[13px] tracking-[0.04em] text-[var(--gold)] md:text-[14px]">
                      {r.price}
                    </span>
                  </div>
                  <a
                    href="#booking"
                    data-cursor="احجزي"
                    className="mono mt-6 inline-flex items-center gap-2 border-b border-white/40 pb-1.5 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)] md:text-[12px] md:tracking-[0.22em]"
                  >
                    احجزي هذه الخدمة <ArrowLeft size={12} />
                  </a>
                </motion.div>
                {/* preview shown when not active */}
                {active !== i && (
                  <p className="mt-3 line-clamp-1 max-w-full text-[13px] text-white/40 md:mt-4 md:max-w-[440px] md:text-[14px]">
                    {r.desc}
                  </p>
                )}
              </div>
            ))}
            <div className="border-t border-white/10" />
          </div>

          {/* sticky image */}
          <div className="hidden md:block">
            <div className="sticky top-28 h-[68vh] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={RITUALS[active].img}
                  initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.05 }}
                  animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
                  exit={{ clipPath: "inset(100% 0 0 0)", scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={RITUALS[active].img}
                    alt={RITUALS[active].name}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <span className="mono rounded-sm bg-black/40 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-white backdrop-blur-md">
                  {RITUALS[active].sub}
                </span>
                <span className="mono text-[10px] uppercase tracking-[0.22em] text-white/70">
                  {RITUALS[active].idx} / ٠٦
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── seasonal feature */

function Seasonal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const aY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const bY = useTransform(scrollYProgress, [0, 1], [-60, 80]);

  return (
    <section
      id="seasonal"
      ref={ref}
      className="relative overflow-hidden bg-[var(--bg-2)] py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-20">
          <div>
            <Eyebrow>عرض بريث الموسمي · ٠٤</Eyebrow>
            <SplitHeading
              text={["باقة", { it: "صيف" }, "للانتعاش."]}
              className="my-8 font-extrabold leading-[1.12] tracking-[-0.018em]"
              style={{ fontSize: "clamp(44px, 5.4vw, 88px)" }}
            />
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9 }}
              className="mb-10 max-w-[520px] text-[17px] leading-[1.85] text-[var(--ink-2)]"
            >
              باقة صيفية تجمع تقشير الجسم، مساج بزيت الورد، واستراحة شاي باردة.
              مناسبة بعد السفر، قبل مناسبة خاصة، أو عندما تحتاجين بداية جديدة.
            </motion.p>

            <ol className="flex flex-col">
              {FEAT_STEPS.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className={`grid grid-cols-[60px_1fr_auto] items-start gap-6 border-t border-[var(--line)] py-6 ${
                    i === FEAT_STEPS.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="mono pt-1.5 text-[11px] tracking-[0.16em] text-[var(--gold)]">{s.n}</span>
                  <div>
                    <div className="text-[20px] font-bold leading-[1.25]">{s.ttl}</div>
                    <div className="mt-2 max-w-[400px] text-[14px] text-[var(--ink-2)]">{s.sub}</div>
                  </div>
                  <span className="mono pt-2 text-[11px] tracking-[0.14em] text-[var(--ink-3)]">{s.dur}</span>
                </motion.li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap gap-3">
              <MagneticBtn href="#booking" variant="ink">احجزي العرض</MagneticBtn>
              <MagneticBtn href="#rituals" variant="ghost">شاهدي الخدمات</MagneticBtn>
            </div>
          </div>

          {/* image columns with parallax */}
          <div className="relative h-[560px] md:h-[720px]">
            <motion.div
              style={{ y: aY }}
              className="absolute end-[8%] top-0 h-[68%] w-[58%] overflow-hidden"
            >
              <Image
                src="/img/blossom-oils.jpg"
                alt="زيوت الورد للعناية الموسمية"
                fill
                sizes="40vw"
                className="object-cover"
              />
              <span className="mono absolute bottom-3 start-3 rounded-sm bg-black/30 px-2.5 py-1 text-[10px] tracking-[0.18em] text-white backdrop-blur-md">
                مساج بزيت الورد
              </span>
            </motion.div>
            <motion.div
              style={{ y: bY }}
              className="absolute start-0 bottom-0 h-[58%] w-[55%] overflow-hidden"
            >
              <Image
                src="/img/treatment.jpg"
                alt="جلسة عناية للجسم في بريث سبا"
                fill
                sizes="40vw"
                className="object-cover"
              />
              <span className="mono absolute bottom-3 start-3 rounded-sm bg-black/30 px-2.5 py-1 text-[10px] tracking-[0.18em] text-white backdrop-blur-md">
                العناية بالجسم
              </span>
            </motion.div>
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
              className="absolute left-1/2 top-1/2 z-10 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-center shadow-[0_30px_70px_-20px_rgba(120,80,60,0.35)]"
            >
              <span className="mono text-[9px] tracking-[0.22em] text-[var(--gold)]">
                باقة محدودة
              </span>
              <span className="my-2 text-[24px] font-extrabold leading-tight">يونيو – أغسطس</span>
              <span className="mono text-[9px] tracking-[0.18em] text-[var(--ink-3)]">
                ٢٠٢٦ · بموعد مسبق
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── testimonial */

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 6500);
    return () => clearInterval(id);
  }, []);
  const t = TESTIMONIALS[i];

  return (
    <section className="relative overflow-hidden bg-[var(--bg)] py-24 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, var(--peach) 0%, transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[1100px] px-6 text-center">
        <div className="font-extrabold italic leading-none text-[var(--rose)]" style={{ fontSize: 120 }}>
          «
        </div>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="mx-auto -mt-6 max-w-[920px] font-light leading-[1.3] tracking-[-0.005em]"
            style={{ fontSize: "clamp(28px, 3vw, 46px)" }}
          >
            {t.quote}
          </motion.blockquote>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${t.name}-cite`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12 flex items-center justify-center gap-4"
          >
            <div className="h-12 w-12 rounded-full border border-[var(--line)] bg-gradient-to-br from-[var(--peach)] to-[var(--rose)]" />
            <div className="text-start">
              <div className="text-[18px] font-bold">{t.name}</div>
              <div className="mono mt-1 text-[10px] uppercase tracking-[0.22em] text-[var(--ink-3)]">
                {t.meta}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-center gap-2">
          {TESTIMONIALS.map((_, k) => (
            <button
              key={k}
              aria-label={`اعرض شهادة ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-1 transition-all duration-500 ${
                k === i ? "w-12 bg-[var(--ink)]" : "w-6 bg-[var(--line)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── journal */

function Journal() {
  return (
    <section id="journal" className="bg-[var(--bg)] py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>المساحة · ٠٥</Eyebrow>
            <SplitHeading
              text={["تجولي في", { it: "بريث" }, "قبل الزيارة."]}
              className="mt-6 max-w-[820px] font-extrabold leading-[1.12] tracking-[-0.018em]"
              style={{ fontSize: "clamp(40px, 5vw, 80px)" }}
            />
          </div>
          <MagneticBtn href="#booking" variant="ghost">احجزي زيارتك</MagneticBtn>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {SPACES.map((p, i) => (
            <motion.div
              key={p.en}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              className="group flex flex-col gap-5"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.tag}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <span className="mono absolute bottom-4 start-4 rounded-sm bg-white/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]">
                  {String(i + 1).padStart(2, "0")} · {p.tag}
                </span>
              </div>
              <div className="mono flex items-center gap-3 text-[11px] tracking-[0.2em] text-[var(--ink-3)]">
                <span>{p.en}</span>
                <span className="h-px w-6 bg-[var(--line)]" />
                <span>بريث سبا</span>
              </div>
              <h3 className="text-[22px] font-bold leading-[1.3] md:text-[24px]">
                {p.ttl}
              </h3>
              <p className="text-[14.5px] leading-[1.85] text-[var(--ink-2)]">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── booking */

/* ─────────────────────────────────── location (interactive map) */

const SPA_COORDS = { lat: 24.802294, lng: 46.602553 };
const GOOGLE_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.8002098110646!2d46.6025534!3d24.802293900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2ee5bae82b7eab%3A0x598e8bfc32f75dfb!2sBreathe%20Beauty%20Salon%20%26%20Home%20Service!5e0!3m2!1sen!2sae!4v1779264001050!5m2!1sen!2sae";

function Location() {
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${SPA_COORDS.lat},${SPA_COORDS.lng}`;

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-[var(--bg-2)] py-20 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 start-[-10%] h-[50vmin] w-[50vmin] rounded-full opacity-25 blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--peach) 0%, transparent 70%)" }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>الموقع · ٠٦</Eyebrow>
            <SplitHeading
              text={["تجدينا في", { it: "حي" }, "الشاطئ."]}
              className="mt-6 max-w-[820px] font-extrabold leading-[1.12] tracking-[-0.018em]"
              style={{ fontSize: "clamp(40px, 5vw, 80px)" }}
            />
            <p className="mt-5 max-w-[520px] text-[16px] leading-[1.85] text-[var(--ink-2)]">
              على شارع الأمير فيصل بن فهد، على بُعد دقائق من الكورنيش.
              مواقف داخلية، مدخل خاص للضيفات، وغرفة استقبال هادئة قبل الجلسة.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <MagneticBtn href={directionsHref} variant="ink" target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-2">
                <Navigation size={14} /> الاتجاهات
              </span>
            </MagneticBtn>
            <MagneticBtn href="#booking" variant="ghost">احجزي زيارتك</MagneticBtn>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, clipPath: "inset(15% 0 0 0)" }}
          whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
          className="grid gap-6 md:grid-cols-[1fr_0.55fr]"
        >
          {/* map */}
          <div className="group relative h-[460px] overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--bg-2)] shadow-[0_30px_70px_-30px_rgba(40,25,15,0.25)] md:h-[560px]">
            <iframe
              src={GOOGLE_MAP_EMBED}
              title="موقع بريث على خريطة جوجل"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.02] saturate-[0.9] transition-[filter] duration-700 group-hover:grayscale-0 group-hover:saturate-100"
              style={{ border: 0 }}
            />

            {/* subtle warm gradient overlay (non-blocking) */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[var(--peach)]/15 via-transparent to-[var(--rose)]/10 mix-blend-multiply"
            />

            {/* floating location chip */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="pointer-events-none absolute top-5 start-5 z-[5] flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/95 px-4 py-2 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(40,25,15,0.25)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--rose)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--rose)]" />
              </span>
              <span className="mono text-[10px] tracking-[0.18em] text-[var(--ink-2)]">
                Breathe Beauty Salon · الرياض
              </span>
            </motion.div>

            {/* directions pill */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${SPA_COORDS.lat},${SPA_COORDS.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 end-5 z-[5] inline-flex items-center gap-2 rounded-full border border-[var(--ink)] bg-[var(--bg)]/95 px-4 py-2.5 text-[12px] font-medium text-[var(--ink)] shadow-[0_14px_30px_-14px_rgba(40,25,15,0.45)] backdrop-blur-md transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--bg)]"
            >
              <Navigation size={13} /> الاتجاهات
            </a>
          </div>

          {/* info panel */}
          <div className="flex flex-col gap-6">
            <InfoCard
              icon={<MapPin size={14} />}
              label="العنوان"
              title="حي الشاطئ، جدة"
              lines={[
                "طريق الأمير فيصل بن فهد",
                "حي الشاطئ، جدة ٢٣٥١١",
              ]}
            />
            <InfoCard
              icon={<Clock size={14} />}
              label="ساعات العمل"
              title="كل أيام الأسبوع"
              lines={[
                "الأحد — الخميس · ١٠:٠٠ — ٢٢:٠٠",
                "الجمعة — السبت · ١٤:٠٠ — ٢٣:٠٠",
              ]}
            />
            <InfoCard
              icon={<Phone size={14} />}
              label="التواصل"
              title="بموعد مسبق"
              lines={[
                <a key="t" href="tel:+966555165956" dir="ltr" className="hover:text-[var(--gold)]">+966 55 516 5956</a>,
                <a key="m" href="mailto:hello@breath.sa" dir="ltr" className="hover:text-[var(--gold)]">hello@breath.sa</a>,
              ]}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  label,
  title,
  lines,
  footer,
  footerDir,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  lines: React.ReactNode[];
  footer?: string;
  footerDir?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="group rounded-[6px] border border-[var(--line)] bg-[var(--bg)] p-6 transition-colors duration-300 hover:border-[var(--gold)]"
    >
      <div className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[var(--ink-3)]">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink-2)] transition-colors duration-300 group-hover:border-[var(--gold)] group-hover:text-[var(--gold)]">
          {icon}
        </span>
        {label}
      </div>
      <div className="mt-4 text-[18px] font-bold tracking-[-0.005em]">{title}</div>
      <div className="mt-2 flex flex-col gap-1 text-[14px] leading-[1.7] text-[var(--ink-2)]">
        {lines.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </div>
      {footer && (
        <div
          className="mono mt-4 border-t border-[var(--line)] pt-3 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-3)]"
          dir={footerDir}
        >
          {footer}
        </div>
      )}
    </motion.div>
  );
}

/* ─────────────────────────────────── booking */

function Booking() {
  const [pill, setPill] = useState(0);
  const [sent, setSent] = useState(false);

  return (
    <section id="booking" className="relative overflow-hidden bg-[var(--dark)] py-20 md:py-32 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 end-[-10%] h-[60vmin] w-[60vmin] rounded-full opacity-25 blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
      />
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-16 md:grid-cols-2 md:gap-20">
          <div>
            <span className="mono inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-white/60">
              <span className="block h-px w-8 bg-[var(--gold)]" />
              الحجز · ٠٧
            </span>
            <SplitHeading
              text={["احجزي", { it: "وقتاً" }, "لنفسك."]}
              className="my-6 font-extrabold leading-[1.12] tracking-[-0.02em] md:my-8"
              style={{ fontSize: "clamp(38px, 6vw, 104px)" }}
            />
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9 }}
              className="mb-10 max-w-[480px] text-[15px] leading-[1.8] text-white/75 md:mb-12 md:text-[17px] md:leading-[1.85]"
            >
              ارسلي طلب الحجز وسنعود إليك بتأكيد الموعد. إذا لم تعرفي الخدمة
              المناسبة، اكتبي لنا هدفك من الزيارة وسنقترح الخيار الأفضل.
            </motion.p>

            <div className="flex max-w-[460px] flex-col gap-7">
              <DarkInfoRow icon={<MapPin size={14} />} label="العنوان">
                حي الشاطئ، طريق الأمير فيصل بن فهد
                <br />
                جدة ٢٣٥١١
              </DarkInfoRow>
              <DarkInfoRow icon={<Clock size={14} />} label="الساعات">
                الأحد — الخميس · ٠٩:٠٠ — ٢٢:٠٠
                <br />
                الجمعة — السبت · ١٤:٠٠ — ٢٢:٠٠
              </DarkInfoRow>
              <DarkInfoRow icon={<Phone size={14} />} label="التواصل">
                <a href="tel:+966555165956" className="hover:text-[var(--gold)]" dir="ltr">
                  +966 55 516 5956
                </a>
                <br />
                <a href="mailto:hello@breath.sa" className="hover:text-[var(--gold)]" dir="ltr">
                  hello@breath.sa
                </a>
              </DarkInfoRow>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-[6px] border border-white/10 bg-[var(--dark-2)] p-8 md:p-12"
          >
            <div className="text-[28px] font-extrabold tracking-[-0.012em]">
              {sent ? "تم استلام الطلب. شكراً لكِ." : "احجزي في بريث"}
            </div>
            <div className="mono mt-2 mb-9 text-[11px] uppercase tracking-[0.22em] text-white/50">
              {sent ? "سيتواصل معك الفريق لتأكيد الموعد." : "اختاري الخدمة والوقت المناسب."}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <DarkField label="اسمك" placeholder="ليلى العتيبي" />
              <DarkField label="هاتف أو بريد" placeholder="+966 5 …" dir="ltr" />
            </div>

            <div className="mt-7">
              <label className="mono mb-3 block text-[10px] uppercase tracking-[0.22em] text-white/50">
                الخدمة المطلوبة
              </label>
              <div className="flex flex-wrap gap-2">
                {PILLS.map((p, k) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setPill(k)}
                    className={`rounded-full border px-4 py-2.5 text-[12px] transition-all duration-300 ${
                      pill === k
                        ? "border-[var(--gold)] bg-[var(--gold)] text-[var(--ink)]"
                        : "border-white/20 text-white/70 hover:border-white/60"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <DarkField label="اليوم المفضّل" placeholder="الثلاثاء مساءً" />
              <DarkField label="ملاحظات" placeholder="شد في الظهر، بشرة متعبة، مناسبة قريبة..." />
            </div>

            <button
              type="submit"
              disabled={sent}
              className="mt-10 w-full rounded-full border border-[var(--gold)] bg-[var(--gold)] px-6 py-4 text-[13px] font-bold text-[var(--ink)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--gold)] disabled:opacity-60"
            >
              {sent ? "تم الإرسال" : "أرسلي الطلب"}
            </button>

            {/* WhatsApp shortcut */}
            <div className="mt-4 flex items-center gap-3 text-[12px] text-white/55">
              <span className="h-px flex-1 bg-white/15" />
              <span className="mono uppercase tracking-[0.22em]">أو</span>
              <span className="h-px flex-1 bg-white/15" />
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex w-full items-center justify-center gap-3 rounded-full border border-[#25D366] bg-[#25D366] px-6 py-4 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-[#1da851] hover:border-[#1da851]"
            >
              <WhatsAppIcon size={16} />
              تواصلي مباشرة عبر واتساب
              <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            </a>
            <a
              href={LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 flex w-full items-center justify-center gap-3 rounded-full border border-white/25 bg-transparent px-6 py-4 text-[13px] font-bold text-white transition-colors duration-300 hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <LinkIcon size={15} />
              جميع روابطنا · Linktree
              <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            </a>
            <div className="mt-6 flex items-center justify-center">
              <SocialIcons variant="light" size={15} />
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function DarkInfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-white/10 pb-6 md:grid md:grid-cols-[120px_1fr] md:gap-5">
      <span className="mono flex items-center gap-2 pt-1 text-[10px] uppercase tracking-[0.22em] text-white/50">
        {icon} {label}
      </span>
      <div className="text-[15px] font-light leading-[1.6] md:text-[16px] md:leading-[1.5]">{children}</div>
    </div>
  );
}

function DarkField({ label, placeholder, dir }: { label: string; placeholder: string; dir?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="mono text-[10px] uppercase tracking-[0.22em] text-white/50">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        dir={dir}
        className="border-0 border-b border-white/15 bg-transparent py-2.5 text-[18px] font-light text-white outline-none transition-colors duration-300 placeholder:text-white/30 focus:border-[var(--gold)]"
      />
    </div>
  );
}

/* ─────────────────────────────────── footer */

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--bg)] pb-24 pt-16 text-[var(--ink)] md:pb-0 md:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-extrabold leading-[0.95] tracking-[-0.04em]"
          style={{ fontSize: "clamp(56px, 16vw, 240px)" }}
        >
          بريث<span className="text-[var(--rose)]"> · جدة</span>
        </motion.div>

        <div className="mt-10 grid gap-10 border-y border-[var(--line)] py-10 md:mt-16 md:gap-12 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] md:py-14">
          <div>
            <h4 className="mono mb-4 text-[10px] tracking-[0.24em] text-[var(--ink-3)]">بريث سبا</h4>
            <p className="max-w-[360px] text-[14px] leading-[1.85] text-[var(--ink-2)]">
              سبا فاخر وهادئ في جدة للمساج، العناية بالبشرة، الحمّام المغربي،
              وبرامج الاسترخاء. نحافظ على الخصوصية، النظافة، والتفاصيل الصغيرة.
            </p>
          </div>
          <FooterCol title="الزيارة" items={["طريق الأمير فيصل بن فهد", "حي الشاطئ، جدة", "+966 55 516 5956", "hello@breath.sa"]} />
          <FooterCol
            title="الخدمات"
            items={["المساج الموقّع", "تنظيف وتألق للوجه", "الحمّام المغربي", "نصف يوم بريث"]}
            link
          />
          <FooterCol title="روابط" items={["دليل العناية", "بطاقات الهدايا", "العروض", "التواصل"]} link />
        </div>

        <div className="flex flex-col items-start justify-between gap-5 py-6 md:flex-row md:items-center md:py-8">
          <span className="mono text-[10px] tracking-[0.2em] text-[var(--ink-3)]">
            © ٢٠٢٦ · بريث سبا · جدة
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <SocialIcons variant="ink" />
            <a
              href={LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mono inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[var(--ink-2)] transition-colors duration-300 hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <LinkIcon size={12} /> linktree
            </a>
          </div>
          <span className="mono text-[10px] tracking-[0.2em] text-[var(--ink-3)]">
            مساج · فيشل · حمّام
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items, link = false }: { title: string; items: string[]; link?: boolean }) {
  return (
    <div>
      <h4 className="mono mb-4 text-[10px] uppercase tracking-[0.24em] text-[var(--ink-3)]">{title}</h4>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[14px]">
        {items.map((it) =>
          link ? (
            <li key={it}>
              <a href="#" className="text-[var(--ink-2)] transition-colors duration-300 hover:text-[var(--ink)]">
                {it}
              </a>
            </li>
          ) : (
            <li key={it} className="text-[var(--ink-2)]" dir={/[a-z@+0-9]/i.test(it) ? "ltr" : "rtl"}>
              {it}
            </li>
          )
        )}
      </ul>
    </div>
  );
}

/* ─────────────────────────────────── page */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-[var(--rose)]"
    />
  );
}

export default function Home() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let raf = 0;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        lerp: 0.09,
      });

      const tick = (t: number) => {
        lenis!.raf(t);
        ScrollTrigger.update();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    // Animated anchor scroll — works with or without Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.length <= 1) return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY;
      // Account for fixed nav height
      const navH = window.matchMedia("(min-width: 768px)").matches ? 84 : 72;
      if (lenis) {
        lenis.scrollTo(offsetTop - navH + 1, {
          duration: 1.4,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.scrollTo({ top: offsetTop - navH + 1, behavior: "smooth" });
      }
      // Update hash without re-jumping
      history.pushState(null, "", href);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      if (raf) cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  // Refresh ScrollTrigger after layout
  useGSAP(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <main className="relative">
      <ScrollProgress />
      <CustomCursor />
      <Nav />
      <Hero />
      <Marquee />
      <Stats />
      <Philosophy />
      <Rituals />
      <Seasonal />
      <Testimonials />
      <Journal />
      <Location />
      <Booking />
      <Footer />
      <MobileStickyCTA />
      <WhatsAppFAB />
    </main>
  );
}
