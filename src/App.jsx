import React, { useState, useEffect, useRef } from "react";

/* ============================== DATA ============================== */
const SERVICES = [
  {
    icon: "🛰️",
    title: "Geophysical Surveys",
    desc: "Advanced electromagnetic & resistivity surveys to locate underground water fractures with up to 95% accuracy before we ever drill.",
  },
  {
    icon: "🚜",
    title: "Borehole Drilling",
    desc: "Percussion, rotary and Odex drilling for all ground types — from Johannesburg granite to West Rand dolomite. Depths of 20m to 120m+.",
  },
  {
    icon: "⚗️",
    title: "Yield Testing & Water Analysis",
    desc: "24-hour pump tests and full SANS 241 laboratory water quality analysis so you know exactly what your borehole delivers.",
  },
  {
    icon: "🔧",
    title: "Pump & Equipment Installation",
    desc: "Submersible pumps, stainless steel casing, pressure tanks and control panels — sized precisely to your measured yield.",
  },
  {
    icon: "🚰",
    title: "Plumbing & Filtration Systems",
    desc: "Complete plumbing integration: UV sterilisation, sediment filtration, reverse osmosis and connection to your household supply.",
  },
  {
    icon: "🏗️",
    title: "Tanks & Storage Solutions",
    desc: "JoJo and custom storage tank installation with automated municipal backup switching for total water independence.",
  },
  {
    icon: "🌿",
    title: "Irrigation Systems",
    desc: "Smart garden and agricultural irrigation fed directly by your borehole — cut your municipal bill to near zero.",
  },
  {
    icon: "🛠️",
    title: "Maintenance & Repairs",
    desc: "Annual servicing, pump replacements, borehole cleaning and emergency callouts across Gauteng.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Site Survey",
    time: "Day 1",
    desc: "Our hydrogeologists map water-bearing fractures on your property using electromagnetic equipment, then recommend the optimal drill point and expected depth.",
  },
  {
    step: "02",
    title: "Permits & Registration",
    time: "Week 1–2",
    desc: "We handle all City of Johannesburg drilling permits, hydrogeological studies and notifications to City Power and Joburg Water on your behalf.",
  },
  {
    step: "03",
    title: "Rig Mobilisation",
    time: "Drill day",
    desc: "The drilling rig arrives and is positioned at the surveyed point. We clear the area, protect your paving and garden, and brief you on the day ahead.",
  },
  {
    step: "04",
    title: "Drilling",
    time: "1–3 days",
    desc: "We drill through earth and rock until we hit the water fracture. You are welcome to watch the water strike — the most exciting part!",
  },
  {
    step: "05",
    title: "Yield & Water Testing",
    time: "24–48 hrs",
    desc: "A pump test measures your sustainable yield in litres per second, and a water sample goes to the lab for chemical and microbiological analysis.",
  },
  {
    step: "06",
    title: "Installation & Filtration",
    time: "1–2 days",
    desc: "Casing, pump, rising main and electrical connections go in, followed by a filtration system matched to your lab results.",
  },
  {
    step: "07",
    title: "Connection & Handover",
    time: "Final day",
    desc: "We connect to your tanks, irrigation or household plumbing, commission the system, and hand over your full documentation pack and warranties.",
  },
];

const PROJECTS = [
  {
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tag: "Drilling",
    title: "120m residential borehole — Sandton",
    desc: "Granite drilling with 0.8 l/s yield, full RO filtration and household integration for a 4-bedroom family home.",
  },
  {
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&q=80",
    tag: "Plumbing",
    title: "Complete plumbing refit — Fourways",
    desc: "Whole-house replumbing tied into a new borehole supply with automated tank backup switching.",
  },
  {
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    tag: "Irrigation",
    title: "5-hectare farm irrigation — Muldersdrift",
    desc: "Borehole-fed drip irrigation network covering 5 hectares of vegetable production, cutting municipal use by 90%.",
  },
  {
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    tag: "Commercial",
    title: "Office park water backup — Midrand",
    desc: "Twin 150m boreholes with 50kl storage supplying a 6-building office park during water shedding.",
  },
  {
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    tag: "Installation",
    title: "Pump station upgrade — Randburg",
    desc: "Replacement of a failed 10-year-old pump set with modern variable-speed drive pumps matched to tested yield.",
  },
  {
    img: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=800&q=80",
    tag: "Drilling",
    title: "Estate borehole — Kyalami",
    desc: "60m Odex drilling in dolomitic ground with UV and carbon filtration for potable household use.",
  },
];

const GALLERY = [
  {
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80",
    title: "Rig on site — Morninghill",
    sub: "Percussion drilling, 85m granite",
  },
  {
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&q=80",
    title: "Pump installation",
    sub: "Stainless submersible set, 0.6 l/s",
  },
  {
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=700&q=80",
    title: "Filtration room",
    sub: "Sediment + UV + carbon stage",
  },
  {
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700&q=80",
    title: "Tank stand build",
    sub: "2 x 10 000ℓ JoJo tanks, Bedfordview",
  },
  {
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=700&q=80",
    title: "Control panel wiring",
    sub: "Automated municipal backup switch",
  },
  {
    img: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=700&q=80",
    title: "First water strike",
    sub: "Client celebration, Dainfern",
  },
  {
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80",
    title: "Household connection",
    sub: "Borehole to main supply, plumbing tie-in",
  },
  {
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80",
    title: "Farm irrigation lines",
    sub: "Muldersdrift smallholding",
  },
  {
    img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=700&q=80",
    title: "Borehole head & collar",
    sub: "Sealed, lockable, sanitary finish",
  },
];

const REVIEWS = [
  {
    name: "Thabo Mokoena",
    area: "Sandton",
    stars: 5,
    time: "2 weeks ago",
    text: "Professional from the survey right through to handover. They found water at 74m exactly where they predicted and the plumbing tie-in is immaculate. Our water bill has basically disappeared.",
  },
  {
    name: "Anika van der Merwe",
    area: "Fourways",
    stars: 5,
    time: "a month ago",
    text: "Brilliant service. The team handled all the CoJ permits, drilled for two days and we now have crystal clear water feeding the whole house. Highly recommend for anyone tired of water shedding.",
  },
  {
    name: "Sipho Nkosi",
    area: "Midrand",
    stars: 5,
    time: "3 weeks ago",
    text: "They drilled two boreholes for our office park and installed a full backup system. Zero downtime during the last water outage. Genuinely impressed with the workmanship.",
  },
  {
    name: "Chantelle Botha",
    area: "Randburg",
    stars: 4,
    time: "2 months ago",
    text: "Very knowledgeable team. Slight delay waiting on lab results but they communicated throughout. The filtration system they recommended made our water better than municipal supply.",
  },
  {
    name: "Pieter Coetzee",
    area: "Roodepoort",
    stars: 5,
    time: "a month ago",
    text: "From geophysical survey to the pump test everything was explained clearly and priced transparently. Drilling log and water report handed over in a proper file. Class act.",
  },
  {
    name: "Naledi Dlamini",
    area: "Bedfordview",
    stars: 5,
    time: "3 days ago",
    text: "Our garden has never looked this green. Borehole, tanks and irrigation all done by one team in under three weeks. The number animation on their website sold me and the service backed it up!",
  },
];

const AREAS = [
  "Sandton",
  "Fourways",
  "Midrand",
  "Randburg",
  "Roodepoort",
  "Bedfordview",
  "Edenvale",
  "Kempton Park",
  "Benoni",
  "Boksburg",
  "Germiston",
  "Alberton",
  "Kyalami",
  "Dainfern",
  "Honeydew",
  "Weltevredenpark",
];

const STATS = [
  { value: 1200, suffix: "+", label: "Boreholes Drilled" },
  { value: 15, suffix: " yrs", label: "In Business" },
  { value: 95, suffix: "%", label: "Water Strike Success" },
  { value: 3400, suffix: "+", label: "Happy Clients Served" },
];

/* ============================ HELPERS ============================ */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function CountUp({ target, suffix, started, duration = 2000 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let raf, start;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);
  return (
    <span>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

function Reveal({ children, className = "" }) {
  const [ref, inView] = useInView(0.12);
  return (
    <div ref={ref} className={`reveal ${inView ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

const SectionHeading = ({
  eyebrow,
  title,
  sub,
  center = true,
  light = false,
}) => (
  <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl mb-12`}>
    <span className="inline-block bg-aqua-red text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4 animate-fadeUp">
      {eyebrow}
    </span>
    <h2
      className={`text-3xl md:text-5xl font-extrabold mb-4 animate-fadeUp anim-delay-1 ${light ? "text-white" : "text-aqua-navy"}`}
    >
      {title}
    </h2>
    {sub && (
      <p
        className={`animate-fadeUp anim-delay-2 ${light ? "text-blue-100" : "text-slate-500"}`}
      >
        {sub}
      </p>
    )}
  </div>
);

/* ============================== NAV ============================== */
function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    ["Home", "home"],
    ["About Us", "about"],
    ["Services", "services"],
    ["Process", "process"],
    ["Gallery", "gallery"],
    ["Contact", "contact"],
  ];
  const go = (p) => {
    setPage(p);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg shadow-slate-900/5 py-3"
          : "bg-white/90 backdrop-blur-md py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-10 h-10 rounded-xl bg-aqua-blue flex items-center justify-center relative overflow-hidden">
            <div className="absolute bottom-2 flex items-end gap-[3px] h-5">
              {[0.9, 0.5, 1, 0.6].map((h, i) => (
                <div
                  key={i}
                  className="wave-bar w-[3px] bg-white rounded-full"
                  style={{
                    height: `${h * 100}%`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="text-left leading-none">
            <span className="block font-sora font-extrabold text-lg text-aqua-navy">
              Aqua<span className="text-aqua-red">Bore</span>
            </span>
            <span className="block text-[10px] tracking-[0.25em] uppercase text-aqua-blue font-semibold mt-0.5">
              Drilling & Plumbing
            </span>
          </div>
        </button>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-aqua-navy">
          {links.map(([label, p]) => (
            <button
              key={p}
              onClick={() => go(p)}
              className={`nav-link pb-1 ${page === p ? "active" : ""}`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="bg-aqua-red hover:bg-aqua-deepred text-white px-5 py-2.5 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-aqua-red/30"
          >
            Get a Quote
          </button>
        </nav>
        <button
          className="lg:hidden text-aqua-navy"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path
              d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"}
            />
          </svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-1 animate-fadeIn">
          {links.map(([label, p]) => (
            <button
              key={p}
              onClick={() => go(p)}
              className={`text-left py-3 border-b border-slate-50 font-medium ${page === p ? "text-aqua-red" : "text-aqua-navy"}`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="mt-3 bg-aqua-red text-white py-3 rounded-full font-semibold"
          >
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}

/* ============================== FOOTER ============================== */
function Footer({ setPage }) {
  const go = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="bg-aqua-navy text-blue-100 pt-16 pb-8 mt-0">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl bg-aqua-red flex items-center justify-center">
              <div className="flex items-end gap-[3px] h-5">
                {[0.9, 0.5, 1, 0.6].map((h, i) => (
                  <div
                    key={i}
                    className="wave-bar w-[3px] bg-white rounded-full"
                    style={{
                      height: `${h * 100}%`,
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
            </div>
            <span className="font-sora font-extrabold text-xl text-white">
              Aqua<span className="text-aqua-red">Bore</span>
            </span>
          </div>
          <p className="text-sm text-blue-200/80 max-w-md leading-relaxed">
            Johannesburg's trusted borehole drilling and plumbing specialists.
            From geophysical survey to flowing water — one team, one call, one
            complete water solution.
          </p>
          <p className="text-xs text-blue-200/50 mt-4">
            Registered with the Department of Water & Sanitation · Fully insured
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 font-sora">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ["Home", "home"],
              ["About Us", "about"],
              ["Services", "services"],
              ["Process", "process"],
              ["Gallery", "gallery"],
              ["Contact", "contact"],
            ].map(([l, p]) => (
              <li key={p}>
                <button
                  onClick={() => go(p)}
                  className="hover:text-aqua-red transition-colors"
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 font-sora">Get In Touch</h4>
          <ul className="space-y-2.5 text-sm">
            <li>📞 011 234 5678</li>
            <li>📱 082 456 7890</li>
            <li>✉️ info@aquabore.co.za</li>
            <li>
              📍 12 Water Road, Kya Sands,
              <br />
              Johannesburg, 2191
            </li>
            <li>🕐 Mon–Sat: 07:00 – 17:00</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-blue-200/50">
        <span>© 2026 AquaBore Drilling & Plumbing. All rights reserved.</span>
        <span>Drilling · Plumbing · Filtration · Storage — All at once.</span>
      </div>
    </footer>
  );
}

/* ============================== HOME ============================== */
function Home({ setPage }) {
  const go = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const marqueeItems = Array(2)
    .fill([
      "Borehole Drilling",
      "Plumbing Installation",
      "Water Filtration",
      "Pump Systems",
      "Irrigation",
      "Tank Storage",
      "Maintenance",
      "Yield Testing",
    ])
    .flat();

  return (
    <div className="animate-fadeIn">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1800&q=80"
            alt="Water"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-aqua-navy/70"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div>
            <span className="inline-block bg-aqua-red text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6 animate-fadeUp">
              Johannesburg · Gauteng
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 animate-fadeUp anim-delay-1">
              Borehole Drilling &<br />
              <span className="text-aqua-red">Plumbing Installation</span>
              <br />— All At Once.
            </h1>
            <p className="text-blue-100 text-lg max-w-lg mb-8 animate-fadeUp anim-delay-2">
              From the first survey to the first drop of water in your taps, we
              handle the entire journey. One team, one project, one reliable
              water source.
            </p>
            <div className="flex flex-wrap gap-4 animate-fadeUp anim-delay-3">
              <button
                onClick={() => go("services")}
                className="bg-aqua-red hover:bg-aqua-deepred text-white px-8 py-4 rounded-full font-bold transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-aqua-red/40"
              >
                Explore Our Services
              </button>
              <button
                onClick={() => go("contact")}
                className="bg-white text-aqua-navy hover:bg-blue-50 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:-translate-y-1"
              >
                Get a Free Quote
              </button>
            </div>
            <div className="flex items-center gap-6 mt-10 text-blue-100 text-sm animate-fadeUp anim-delay-4">
              <span className="flex items-center gap-2">
                <span className="text-aqua-red font-bold text-lg">★★★★★</span>{" "}
                4.9 Google rating
              </span>
              <span className="hidden md:inline w-px h-5 bg-white/30"></span>
              <span className="hidden md:inline">1 200+ boreholes drilled</span>
            </div>
          </div>
          <div className="hidden lg:block animate-slideInRight anim-delay-2">
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-dashed border-aqua-red/50 rounded-3xl rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="Drilling rig"
                className="relative rounded-3xl shadow-2xl w-full object-cover h-[480px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-5 flex items-center gap-4 animate-fadeUp anim-delay-4">
                <div className="w-12 h-12 rounded-full bg-aqua-blue flex items-center justify-center">
                  <div className="relative w-4 h-6">
                    <div className="drip absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-3.5 bg-white rounded-b-full rounded-t-sm"></div>
                  </div>
                </div>
                <div>
                  <p className="font-sora font-extrabold text-2xl text-aqua-navy">
                    95%
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    Water strike success rate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-widest uppercase animate-bounce">
          Scroll ↓
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-aqua-red py-4 overflow-hidden">
        <div className="marquee-track flex whitespace-nowrap gap-12 text-white font-sora font-bold text-sm tracking-widest uppercase w-max">
          {marqueeItems.map((t, i) => (
            <span key={i} className="flex items-center gap-12">
              <span>{t}</span>
              <span className="text-white/50">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* WHY US */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Why AquaBore"
            title="Water independence, made simple"
            sub="We don't just drill holes in the ground — we deliver complete water systems, engineered and plumbed to last."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                t: "One Team, Whole Job",
                d: "Most companies drill and disappear. We stay — pumps, plumbing, filtration, tanks and irrigation all handled by our own certified crews.",
              },
              {
                icon: "📋",
                t: "Permits Handled For You",
                d: "City of Johannesburg drilling permits, hydrogeological studies, DWS registration — paperwork is our problem, not yours.",
              },
              {
                icon: "🛡️",
                t: "Documented & Guaranteed",
                d: "Every project ends with a full handover pack: drilling log, yield test, lab results, schematics and up to 5-year pump warranties.",
              },
            ].map((c, i) => (
              <Reveal key={i} className={i === 1 ? "" : "animate-slideInLeft"}>
                <div className="bg-aqua-ice border border-blue-100 rounded-3xl p-8 h-full hover:border-aqua-blue transition-colors duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-aqua-navy flex items-center justify-center text-2xl mb-6">
                    {c.icon}
                  </div>
                  <h3 className="text-xl font-bold text-aqua-navy mb-3">
                    {c.t}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {c.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOME SERVICES PREVIEW */}
      <section className="py-24 bg-aqua-ice">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="What We Do"
            title="From underground to your tap"
            sub="Every service under one roof — drill it, pump it, filter it, plumb it."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.slice(0, 4).map((s, i) => (
              <Reveal key={i}>
                <div className="service-card bg-white border border-slate-100 rounded-3xl p-7 h-full">
                  <div className="text-4xl mb-5">{s.icon}</div>
                  <h3 className="text-lg font-bold text-aqua-navy mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => go("services")}
              className="bg-aqua-navy hover:bg-aqua-blue text-white px-8 py-4 rounded-full font-bold transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-aqua-navy/20"
            >
              Get Into Services →
            </button>
          </div>
        </div>
      </section>

      {/* HOME: HOW IT WORKS PREVIEW */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="The Process"
            title="Seven steps to flowing water"
            sub="A transparent, proven process refined over 15 years and 1 200+ boreholes."
          />
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PROCESS.slice(0, 4).map((p) => (
              <Reveal key={p.step}>
                <div className="bg-white border-l-4 border-aqua-red rounded-r-2xl p-6 shadow-sm h-full">
                  <span className="font-sora font-extrabold text-4xl text-blue-100">
                    {p.step}
                  </span>
                  <h4 className="font-bold text-aqua-navy mt-2 mb-1">
                    {p.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {p.desc.slice(0, 90)}…
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => go("process")}
              className="border-2 border-aqua-blue text-aqua-blue hover:bg-aqua-blue hover:text-white px-8 py-4 rounded-full font-bold transition-all duration-300"
            >
              See the Full Process
            </button>
          </div>
        </div>
      </section>

      {/* HOME: RECENT WORK */}
      <section className="py-24 bg-aqua-navy">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            light
            eyebrow="Recent Work"
            title="Projects we're proud of"
            sub="Picture and story — a look at what we've been drilling, pumping and plumbing lately."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((p, i) => (
              <Reveal key={i}>
                <div className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-aqua-red/60 transition-colors duration-300">
                  <div className="overflow-hidden h-56">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-aqua-red text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
                      {p.tag}
                    </span>
                    <h3 className="text-white font-bold text-lg mb-2">
                      {p.title}
                    </h3>
                    <p className="text-blue-200/70 text-sm leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => go("gallery")}
              className="bg-white text-aqua-navy hover:bg-aqua-red hover:text-white px-8 py-4 rounded-full font-bold transition-all duration-300"
            >
              View Full Gallery →
            </button>
          </div>
        </div>
      </section>

      {/* HOME: CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-extrabold text-aqua-navy mb-6">
              Ready to never worry about water again?
            </h2>
            <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto">
              Book a free site assessment today. We'll survey your property,
              explain your options and give you an honest, staged quote — no
              pressure, no surprises.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => go("contact")}
                className="bg-aqua-red hover:bg-aqua-deepred text-white px-10 py-4 rounded-full font-bold transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-aqua-red/30"
              >
                Contact Us Now
              </button>
              <a
                href="tel:0112345678"
                className="border-2 border-aqua-navy text-aqua-navy hover:bg-aqua-navy hover:text-white px-10 py-4 rounded-full font-bold transition-all duration-300"
              >
                ☎ 011 234 5678
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ============================== ABOUT ============================== */
function About() {
  const [statsRef, statsInView] = useInView(0.4);
  return (
    <div className="animate-fadeIn pt-28">
      {/* HERO */}
      <section className="relative py-20 bg-aqua-navy overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
          <div className="flex items-end justify-center gap-4 h-full pb-10">
            {Array(9)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="wave-bar bg-aqua-sky rounded-full"
                  style={{
                    width: 8,
                    height: `${40 + ((i * 37) % 60)}%`,
                    animationDelay: `${i * 0.12}s`,
                  }}
                />
              ))}
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="inline-block bg-aqua-red text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6 animate-fadeUp">
            About AquaBore
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-3xl leading-tight animate-fadeUp anim-delay-1">
            Fifteen years of finding water{" "}
            <span className="text-aqua-red">where others won't look.</span>
          </h1>
        </div>
      </section>

      {/* STORY */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal className="animate-slideInLeft">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-dashed border-aqua-blue/40 rounded-3xl"></div>
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80"
                alt="Our team at work"
                className="relative rounded-3xl shadow-xl w-full object-cover h-[420px]"
              />
              <div className="absolute -bottom-6 -right-4 bg-aqua-red text-white rounded-2xl px-6 py-4 shadow-2xl">
                <p className="font-sora font-extrabold text-3xl">Est. 2011</p>
                <p className="text-xs text-red-100">
                  Johannesburg, South Africa
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="animate-slideInRight">
            <h2 className="text-3xl md:text-4xl font-extrabold text-aqua-navy mb-6">
              A family business built on water
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              AquaBore started in 2011 with one second-hand drilling rig and a
              stubborn belief: Johannesburg homeowners deserve water
              independence, delivered by one accountable team — not three
              subcontractors pointing fingers at each other.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Today we run five drilling rigs, a fleet of pump and plumbing
              crews, and an in-house hydrogeology unit. But the promise hasn't
              changed. We drill it, we install it, we plumb it — and we come
              back if anything ever goes wrong.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              From small residential gardens in Fourways to commercial
              properties in Midrand and smallholdings in Muldersdrift, we've
              helped over 3 400 clients across Gauteng take control of their
              water supply.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Registered DWS installer",
                "Fully insured & compliant",
                "In-house hydrogeologists",
                "5-year pump warranties",
              ].map((b, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 bg-aqua-ice rounded-xl px-4 py-3"
                >
                  <span className="w-6 h-6 rounded-full bg-aqua-blue text-white flex items-center justify-center text-xs font-bold shrink-0">
                    ✓
                  </span>
                  <span className="text-sm font-medium text-aqua-navy">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS WITH COUNT-UP ANIMATION */}
      <section
        ref={statsRef}
        className="py-20 bg-aqua-red relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-10 bg-white"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 85% 100%)" }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center text-white">
            {STATS.map((s, i) => (
              <div
                key={i}
                className={`${statsInView ? "animate-fadeUp" : "opacity-0"}`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <p className="font-sora font-extrabold text-4xl md:text-6xl mb-2 drop-shadow-lg">
                  <CountUp
                    target={s.value}
                    suffix={s.suffix}
                    started={statsInView}
                  />
                </p>
                <p className="text-red-100 font-medium tracking-wide text-sm uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 bg-aqua-ice">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="How We Work"
            title="Values drilled into everything we do"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                t: "Honest Ground",
                d: "If the survey says there's no viable water, we tell you before you spend a cent on drilling. We'd rather lose a job than drill a dry hole on your budget.",
              },
              {
                t: "Transparent Pricing",
                d: "Staged quotes, per-metre drilling rates you can verify, and zero hidden extras. You approve every stage before the next one starts.",
              },
              {
                t: "Leave It Better",
                d: "We reinstate gardens, compact the drill site, seal the borehole head properly and take our rubble with us. Your property ends tidier than we found it.",
              },
            ].map((v, i) => (
              <Reveal key={i}>
                <div className="bg-white rounded-3xl p-8 h-full border-b-4 border-aqua-blue hover:border-aqua-red transition-colors duration-300 shadow-sm">
                  <span className="font-sora font-extrabold text-5xl text-blue-100 block mb-4">
                    0{i + 1}
                  </span>
                  <h3 className="text-xl font-bold text-aqua-navy mb-3">
                    {v.t}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {v.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="The People"
            title="Meet the crew"
            sub="Hydrogeologists, drillers, plumbers and electricians — all employed in-house, all accountable to you."
          />
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                n: "Johan Botha",
                r: "Founder & Lead Hydrogeologist",
                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
              },
              {
                n: "Lerato Maseko",
                r: "Drilling Operations Manager",
                img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
              },
              {
                n: "Koos van Wyk",
                r: "Head of Plumbing & Installation",
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
              },
              {
                n: "Fatima Patel",
                r: "Water Quality & Filtration Lead",
                img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
              },
            ].map((m, i) => (
              <Reveal key={i}>
                <div className="group rounded-3xl overflow-hidden bg-aqua-ice">
                  <div className="overflow-hidden h-72">
                    <img
                      src={m.img}
                      alt={m.n}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h4 className="font-bold text-aqua-navy">{m.n}</h4>
                    <p className="text-xs text-aqua-blue font-medium mt-1">
                      {m.r}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================== SERVICES ============================== */
function Services() {
  const [active, setActive] = useState(0);
  return (
    <div className="animate-fadeIn pt-28">
      <section className="relative py-20 bg-aqua-navy">
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="inline-block bg-aqua-red text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6 animate-fadeUp">
            Our Services
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-3xl leading-tight animate-fadeUp anim-delay-1">
            Everything water.
            <br />
            <span className="text-aqua-sky">Done properly. Done once.</span>
          </h1>
          <p className="text-blue-100 max-w-xl mt-6 animate-fadeUp anim-delay-2">
            We drill the borehole and we install the plumbing — the whole thing,
            all at once, with one team responsible for the outcome.
          </p>
        </div>
      </section>

      <section className="py-20 bg-aqua-ice">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={i}>
              <div
                onMouseEnter={() => setActive(i)}
                className={`service-card cursor-default rounded-3xl p-8 h-full border-2 ${
                  active === i
                    ? "bg-aqua-navy border-aqua-navy"
                    : "bg-white border-transparent"
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${
                      active === i ? "bg-aqua-red" : "bg-aqua-ice"
                    }`}
                  >
                    {s.icon}
                  </div>
                  <span
                    className={`font-sora font-extrabold text-4xl ${
                      active === i ? "text-white/10" : "text-blue-50"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3
                  className={`text-xl font-bold mb-3 ${active === i ? "text-white" : "text-aqua-navy"}`}
                >
                  {s.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${active === i ? "text-blue-100" : "text-slate-500"}`}
                >
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            eyebrow="The Full Package"
            title="Drill + Install. All at once."
            sub="Why juggle a driller, a plumber and an electrician when one crew delivers the complete system?"
          />
          <Reveal>
            <div className="bg-aqua-ice rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <img
                  src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=700&q=80"
                  alt="Complete installation"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <ul className="space-y-4">
                  {[
                    "Single point of accountability — one contract, one warranty, one phone number",
                    "No scheduling gaps between drilling and plumbing crews",
                    "System designed as a whole: pump matched to yield, filtration matched to lab results",
                    "One staged payment plan instead of juggling multiple invoices",
                  ].map((b, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-7 h-7 rounded-full bg-aqua-red text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="text-sm text-aqua-navy font-medium leading-relaxed">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ============================== PROCESS ============================== */
function Process() {
  return (
    <div className="animate-fadeIn pt-28">
      <section className="relative py-20 bg-aqua-navy">
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="inline-block bg-aqua-red text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6 animate-fadeUp">
            How We Work
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-3xl leading-tight animate-fadeUp anim-delay-1">
            Seven steps from <span className="text-aqua-red">dry land</span> to
            flowing water.
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 relative">
          <div className="absolute left-[27px] md:left-1/2 top-4 bottom-4 w-1 bg-blue-100 rounded-full"></div>
          {PROCESS.map((p, i) => (
            <Reveal key={p.step}>
              <div
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${i % 2 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="md:w-1/2 flex md:justify-end">
                  <div
                    className={`${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"} pl-16 md:pl-0`}
                  >
                    <span className="text-xs font-bold tracking-widest uppercase text-aqua-red">
                      {p.time}
                    </span>
                    <h3 className="text-2xl font-extrabold text-aqua-navy mt-1 mb-2">
                      {p.step} · {p.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full bg-aqua-navy border-4 border-white shadow-xl flex items-center justify-center">
                  <span className="font-sora font-extrabold text-aqua-red text-sm">
                    {p.step}
                  </span>
                </div>
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            </Reveal>
          ))}
          <Reveal>
            <div className="mt-8 bg-aqua-red rounded-3xl p-10 text-center text-white">
              <h3 className="font-sora font-extrabold text-2xl md:text-3xl mb-3">
                Typical timeline: 2–6 weeks to water
              </h3>
              <p className="text-red-100 max-w-xl mx-auto mb-6">
                Johannesburg permit approvals (2–4 weeks) and laboratory results
                (7–14 days) are the usual factors — we manage both for you from
                day one.
              </p>
              <a
                href="tel:0112345678"
                className="inline-block bg-white text-aqua-red font-bold px-8 py-3.5 rounded-full hover:bg-blue-50 transition-colors"
              >
                Start Step 01 Today →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ============================== GALLERY ============================== */
function Gallery() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", "Drilling", "Installation", "Plumbing", "Irrigation"];
  const tagMap = [
    "Drilling",
    "Installation",
    "Plumbing",
    "Drilling",
    "Installation",
    "Drilling",
    "Plumbing",
    "Irrigation",
    "Installation",
  ];
  const items = GALLERY.map((g, i) => ({ ...g, tag: tagMap[i] }));
  const shown =
    filter === "All" ? items : items.filter((g) => g.tag === filter);
  return (
    <div className="animate-fadeIn pt-28">
      <section className="relative py-20 bg-aqua-navy">
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="inline-block bg-aqua-red text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6 animate-fadeUp">
            Gallery
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-3xl leading-tight animate-fadeUp anim-delay-1">
            Our past projects,{" "}
            <span className="text-aqua-sky">in pictures.</span>
          </h1>
        </div>
      </section>

      <section className="py-20 bg-aqua-ice">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filter === t
                    ? "bg-aqua-red text-white shadow-lg shadow-aqua-red/30"
                    : "bg-white text-aqua-navy hover:bg-aqua-blue hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((g, i) => (
              <Reveal key={g.img + i}>
                <div className="gallery-item relative rounded-3xl overflow-hidden shadow-md h-72 cursor-pointer">
                  <img
                    src={g.img}
                    alt={g.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-aqua-navy/0 hover:bg-aqua-navy/60 transition-colors duration-500 flex items-end">
                    <div className="p-6 translate-y-6 opacity-0 hover:translate-y-0 hover:opacity-100 transition-all duration-500">
                      <span className="bg-aqua-red text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                        {g.tag}
                      </span>
                      <h3 className="text-white font-bold text-lg mt-2">
                        {g.title}
                      </h3>
                      <p className="text-blue-100 text-sm">{g.sub}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE-STYLE REVIEWS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Client Reviews"
            title="What Joburg says about us"
          />
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-aqua-ice rounded-full px-6 py-3">
              <span className="font-sora font-extrabold text-3xl text-aqua-navy">
                4.9
              </span>
              <span className="text-aqua-red text-xl tracking-wider">
                ★★★★★
              </span>
              <span className="text-sm text-slate-500 font-medium">
                Based on 312 Google reviews
              </span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal key={i}>
                <div className="review-card bg-white border border-slate-100 rounded-2xl p-6 shadow-sm h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-aqua-blue text-white flex items-center justify-center font-bold">
                      {r.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-aqua-navy text-sm">
                        {r.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {r.time} · {r.area}
                      </p>
                    </div>
                    <svg width="22" height="22" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                  </div>
                  <p className="text-aqua-red text-sm tracking-wider mb-2">
                    {"★".repeat(r.stars)}
                    {"☆".repeat(5 - r.stars)}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {r.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-10">
            Reviews shown as placeholder content — replace with verified Google
            reviews before launch.
          </p>
        </div>
      </section>
    </div>
  );
}

/* ============================== CONTACT ============================== */
function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    area: "",
    service: "",
    msg: "",
  });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const input =
    "w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-aqua-navy focus:outline-none focus:border-aqua-blue focus:ring-2 focus:ring-aqua-blue/20 transition-all placeholder:text-slate-400";
  return (
    <div className="animate-fadeIn pt-28">
      <section className="relative py-20 bg-aqua-navy">
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="inline-block bg-aqua-red text-white text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6 animate-fadeUp">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-3xl leading-tight animate-fadeUp anim-delay-1">
            Let's find your <span className="text-aqua-red">water.</span>
          </h1>
        </div>
      </section>

      <section className="py-20 bg-aqua-ice">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-10">
          {/* FORM */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="bg-white rounded-3xl p-12 text-center shadow-sm animate-scaleIn">
                <div className="w-20 h-20 rounded-full bg-aqua-blue text-white flex items-center justify-center text-4xl mx-auto mb-6">
                  ✓
                </div>
                <h2 className="text-3xl font-extrabold text-aqua-navy mb-3">
                  Request received!
                </h2>
                <p className="text-slate-500 max-w-md mx-auto">
                  Thanks, {form.name || "there"}. A member of our team will call
                  you within one working day to arrange your free site
                  assessment.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({
                      name: "",
                      phone: "",
                      area: "",
                      service: "",
                      msg: "",
                    });
                  }}
                  className="mt-8 border-2 border-aqua-blue text-aqua-blue font-bold px-8 py-3 rounded-full hover:bg-aqua-blue hover:text-white transition-all"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
                <h2 className="text-2xl font-extrabold text-aqua-navy mb-2">
                  Request a free quote
                </h2>
                <p className="text-sm text-slate-500 mb-8">
                  Fill this in and we'll call you back within one working day.
                </p>
                <form onSubmit={submit} className="grid md:grid-cols-2 gap-5">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name *"
                    className={input}
                  />
                  <input
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="Phone number *"
                    className={input}
                  />
                  <select
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className={input}
                  >
                    <option value="">Your suburb / area</option>
                    {AREAS.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                    <option>Other (Gauteng)</option>
                  </select>
                  <select
                    value={form.service}
                    onChange={(e) =>
                      setForm({ ...form, service: e.target.value })
                    }
                    className={input}
                  >
                    <option value="">Service needed</option>
                    {SERVICES.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                    <option>Complete package (drill + install)</option>
                  </select>
                  <textarea
                    rows="4"
                    value={form.msg}
                    onChange={(e) => setForm({ ...form, msg: e.target.value })}
                    placeholder="Tell us about your property and water needs…"
                    className={`${input} md:col-span-2 resize-none`}
                  ></textarea>
                  <button
                    type="submit"
                    className="md:col-span-2 bg-aqua-red hover:bg-aqua-deepred text-white font-bold py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-aqua-red/30"
                  >
                    Send Request →
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* INFO */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-aqua-navy rounded-3xl p-8 text-white">
              <h3 className="font-sora font-bold text-lg mb-5">
                Where to find us
              </h3>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <span className="text-aqua-sky text-lg">📍</span>
                  <span>
                    <strong className="block text-white">
                      Head Office & Yard
                    </strong>
                    <span className="text-blue-200">
                      12 Water Road, Kya Sands
                      <br />
                      Johannesburg, 2191
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-aqua-sky text-lg">📞</span>
                  <span>
                    <strong className="block text-white">Phone</strong>
                    <span className="text-blue-200">
                      011 234 5678 · 082 456 7890
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-aqua-sky text-lg">✉️</span>
                  <span>
                    <strong className="block text-white">Email</strong>
                    <span className="text-blue-200">info@aquabore.co.za</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-aqua-sky text-lg">🕐</span>
                  <span>
                    <strong className="block text-white">Hours</strong>
                    <span className="text-blue-200">
                      Mon–Fri: 07:00–17:00
                      <br />
                      Sat: 07:00–13:00 · Emergency callouts 24/7
                    </span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="font-sora font-bold text-lg text-aqua-navy mb-4">
                Areas we serve
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Based in Johannesburg — covering the greater metro and
                surrounds:
              </p>
              <div className="flex flex-wrap gap-2">
                {AREAS.map((a) => (
                  <span
                    key={a}
                    className="bg-aqua-ice text-aqua-blue text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-4">
                …and anywhere within ~60km of our yard, including Pretoria East,
                Krugersdorp and Springs by arrangement.
              </p>
            </div>
            <div className="bg-aqua-red rounded-3xl p-8 text-white flex items-center gap-4">
              <span className="text-4xl">💧</span>
              <div>
                <p className="font-sora font-bold">Water emergency?</p>
                <p className="text-sm text-red-100">
                  Pump failure or burst line — call our 24/7 line:{" "}
                  <strong>082 456 7890</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MAP */}
        <div className="max-w-7xl mx-auto px-6 mt-10">
          <div className="bg-white rounded-3xl p-2 shadow-sm">
            <iframe
              title="map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=27.93%2C-26.18%2C28.25%2C-25.93&layer=mapnik&marker=-26.05%2C28.09"
              className="w-full h-80 rounded-2xl border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================== APP ============================== */
export default function App() {
  const [page, setPage] = useState("home");
  useEffect(() => {
    document.title = `AquaBore Drilling & Plumbing — ${
      page === "home"
        ? "Johannesburg"
        : page.charAt(0).toUpperCase() + page.slice(1)
    }`;
  }, [page]);

  return (
    <div className="min-h-screen bg-white">
      {/* Keyframes + custom utilities (kept inline so the file is self-contained) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', sans-serif; background: #ffffff; }
        h1,h2,h3,h4 { font-family: 'Sora', sans-serif; }

        @keyframes fadeUp { from { opacity:0; transform: translateY(30px);} to { opacity:1; transform: translateY(0);} }
        @keyframes fadeIn { from { opacity:0;} to { opacity:1;} }
        @keyframes slideInLeft { from { opacity:0; transform: translateX(-40px);} to { opacity:1; transform: translateX(0);} }
        @keyframes slideInRight { from { opacity:0; transform: translateX(40px);} to { opacity:1; transform: translateX(0);} }
        @keyframes scaleIn { from { opacity:0; transform: scale(.92);} to { opacity:1; transform: scale(1);} }
        @keyframes marquee { from { transform: translateX(0);} to { transform: translateX(-50%);} }
        @keyframes drip { 0%{ transform: translateY(0); opacity:1;} 80%{ opacity:1;} 100%{ transform: translateY(46px); opacity:0;} }
        @keyframes wavePulse { 0%,100%{ transform: scaleY(1);} 50%{ transform: scaleY(1.35);} }

        .animate-fadeUp { animation: fadeUp .8s ease both; }
        .animate-fadeIn { animation: fadeIn 1s ease both; }
        .animate-slideInLeft { animation: slideInLeft .8s ease both; }
        .animate-slideInRight { animation: slideInRight .8s ease both; }
        .animate-scaleIn { animation: scaleIn .7s ease both; }
        .anim-delay-1 { animation-delay: .15s; }
        .anim-delay-2 { animation-delay: .3s; }
        .anim-delay-3 { animation-delay: .45s; }
        .anim-delay-4 { animation-delay: .6s; }
        .marquee-track { animation: marquee 28s linear infinite; }
        .drip { animation: drip 1.6s ease-in infinite; }
        .wave-bar { animation: wavePulse 1.4s ease-in-out infinite; transform-origin: bottom; }

        .reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        .nav-link { position: relative; }
        .nav-link::after { content:''; position:absolute; left:0; bottom:-4px; width:0; height:2px; background:#D62828; transition: width .3s ease; }
        .nav-link:hover::after, .nav-link.active::after { width:100%; }
        .nav-link.active { color:#D62828; }

        .review-card { transition: transform .35s ease, box-shadow .35s ease; }
        .review-card:hover { transform: translateY(-6px); box-shadow: 0 18px 40px -14px rgba(11,31,58,.25); }

        .service-card { transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease; }
        .service-card:hover { transform: translateY(-8px); border-color:#1D4ED8; box-shadow: 0 24px 48px -16px rgba(29,78,216,.28); }

        .gallery-item { transition: transform .4s ease; }
        .gallery-item:hover { transform: scale(1.03); }
        .gallery-item img { transition: transform .6s ease; }
        .gallery-item:hover img { transform: scale(1.08); }
      `}</style>

      <Navbar page={page} setPage={setPage} />
      <main>
        {page === "home" && <Home setPage={setPage} />}
        {page === "about" && <About />}
        {page === "services" && <Services />}
        {page === "process" && <Process />}
        {page === "gallery" && <Gallery />}
        {page === "contact" && <Contact />}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
