import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Drill,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  Hammer,
  Settings,
  Zap,
  Send,
  MessageCircle,
  Quote,
  Waves,
  ClipboardCheck,
} from "lucide-react";

// Social media brand icons
import { FaInstagram, FaFacebookF } from "react-icons/fa";
// ============================================
// COMPANY CONFIGURATION
// Replace these details with the client's data.
// ============================================

const COMPANY = {
  name: "AquaDrill",
  tagline: "Complete Water Solutions",
  phone: "+27 00 000 0000",
  whatsapp: "27000000000",
  email: "info@example.co.za",
  location: "Johannesburg, Gauteng, South Africa",
};

// ============================================
// IMAGES
// Illustrative stock images, not client projects.
// ============================================

const images = {
  hero: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1800&q=85",
  drilling:
    "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900&q=85",
  installation:
    "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&q=85",
  plumbing:
    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=900&q=85",
  technician:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=85",
  pump: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",
  water:
    "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=900&q=85",
  project:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85",
};

// ============================================
// SERVICES
// ============================================

const services = [
  {
    title: "Borehole Drilling",
    description:
      "Professional borehole drilling for residential, commercial and agricultural properties.",
    image: images.drilling,
    icon: Drill,
    number: "01",
  },
  {
    title: "Complete Borehole Installation",
    description:
      "Complete installations including submersible pumps, pipes, pressure systems and electrical connections.",
    image: images.installation,
    icon: Settings,
    number: "02",
  },
  {
    title: "Plumbing Installation",
    description:
      "Professional plumbing, pipework, water distribution and new system installations.",
    image: images.plumbing,
    icon: Wrench,
    number: "03",
  },
  {
    title: "Water Pump Systems",
    description:
      "Supply and installation of borehole pumps, booster pumps and pressure control systems.",
    image: images.pump,
    icon: Zap,
    number: "04",
  },
  {
    title: "Water Filtration",
    description:
      "Water treatment and filtration solutions selected according to water quality requirements.",
    image: images.water,
    icon: Droplets,
    number: "05",
  },
  {
    title: "Maintenance & Repairs",
    description:
      "Inspection, maintenance and repair services to keep your water systems operating efficiently.",
    image: images.technician,
    icon: Hammer,
    number: "06",
  },
];

// ============================================
// HOW THE PROCESS WORKS
// ============================================

const process = [
  {
    title: "Consultation",
    description:
      "We discuss your requirements, property location, water needs and project expectations.",
    icon: MessageCircle,
  },
  {
    title: "Site Assessment",
    description:
      "The property is assessed to determine suitable drilling locations and project requirements.",
    icon: MapPin,
  },
  {
    title: "Drilling",
    description:
      "The drilling process begins using suitable equipment and the required borehole casing.",
    icon: Drill,
  },
  {
    title: "Pump & Plumbing Installation",
    description:
      "The pump, pipes, electrical components and water distribution systems are installed.",
    icon: Settings,
  },
  {
    title: "Testing & Handover",
    description:
      "The completed system is tested and handed over with operating and maintenance guidance.",
    icon: ClipboardCheck,
  },
];

// ============================================
// GALLERY
// Stock photographs for initial demonstration.
// ============================================

const projects = [
  {
    title: "Borehole Drilling",
    category: "Drilling",
    location: "Johannesburg",
    image: images.drilling,
  },
  {
    title: "Pump Installation",
    category: "Installation",
    location: "Sandton",
    image: images.pump,
  },
  {
    title: "Residential Plumbing",
    category: "Plumbing",
    location: "Midrand",
    image: images.plumbing,
  },
  {
    title: "Water System Setup",
    category: "Installation",
    location: "Fourways",
    image: images.installation,
  },
  {
    title: "Technical Water Project",
    category: "Drilling",
    location: "Randburg",
    image: images.technician,
  },
  {
    title: "Water Infrastructure",
    category: "Plumbing",
    location: "Roodepoort",
    image: images.project,
  },
];

// ============================================
// SAMPLE TESTIMONIALS
// Replace with genuine customer feedback.
// ============================================

const testimonials = [
  {
    name: "Thabo Mokoena",
    location: "Johannesburg",
    review:
      "Sample testimonial: Replace this with feedback from a real customer who has approved its publication.",
    initials: "TM",
  },
  {
    name: "Lerato Nkosi",
    location: "Sandton",
    review:
      "Sample testimonial: Replace this with feedback from a real customer who has approved its publication.",
    initials: "LN",
  },
  {
    name: "Pieter van der Merwe",
    location: "Midrand",
    review:
      "Sample testimonial: Replace this with feedback from a real customer who has approved its publication.",
    initials: "PV",
  },
];

// ============================================
// SERVICE AREAS
// Confirm coverage with the actual company.
// ============================================

const areas = [
  "Johannesburg",
  "Sandton",
  "Randburg",
  "Midrand",
  "Fourways",
  "Rosebank",
  "Roodepoort",
  "Soweto",
  "Bedfordview",
  "Edenvale",
  "Kempton Park",
  "Germiston",
  "Boksburg",
  "Alberton",
  "Krugersdorp",
  "Centurion",
];

// ============================================
// REUSABLE SECTION HEADING
// ============================================

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  light = false,
}) {
  return (
    <div className={`max-w-2xl mb-12 ${center ? "mx-auto text-center" : ""}`}>
      <span
        className={`text-xs font-black uppercase tracking-[0.22em] ${
          light ? "text-red-400" : "text-red-600"
        }`}
      >
        {eyebrow}
      </span>

      <h2
        className={`text-3xl md:text-5xl font-black tracking-tight mt-4 leading-tight ${
          light ? "text-white" : "text-[#123B67]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 leading-8 ${
            light ? "text-blue-100/70" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================
// ANIMATED COUNTER
// ============================================

function Counter({ value, suffix = "+" }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let current = 0;
    const increment = Math.max(1, Math.ceil(value / 50));

    const timer = setInterval(() => {
      current = Math.min(current + increment, value);
      setCount(current);

      if (current >= value) clearInterval(timer);
    }, 30);

    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ============================================
// MAIN APP
// ============================================

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    service: "Borehole Drilling",
    message: "",
  });

  const navItems = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["About Us", "#about"],
    ["Our Process", "#process"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  const filteredProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  const whatsappLink = `https://wa.me/${
    COMPANY.whatsapp
  }?text=${encodeURIComponent(
    "Hello! I would like to enquire about your borehole drilling and plumbing services.",
  )}`;

  // Create an email containing the form details.
  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Website enquiry - ${form.service}`);

    const body = encodeURIComponent(`
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Location: ${form.location}
Service: ${form.service}

Message:
${form.message}
`);

    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans overflow-x-hidden">
      {/* ======================================
          TOP BAR
      ====================================== */}

      <div className="hidden md:block bg-[#102F50] text-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between text-xs">
          <div className="flex gap-7">
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-red-400" />
              Johannesburg, Gauteng
            </span>

            <span className="flex items-center gap-2">
              <Clock size={14} className="text-red-400" />
              Contact us for operating hours
            </span>
          </div>

          <p>Professional Water Solutions</p>
        </div>
      </div>

      {/* ======================================
          NAVIGATION
      ====================================== */}

      <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 md:px-6 h-20 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3">
            <div className="bg-[#123B67] p-2.5 rounded-xl text-white">
              <Droplets size={28} />
            </div>

            <div>
              <h1 className="text-xl font-black text-[#123B67] leading-tight">
                AQUA<span className="text-red-600">DRILL</span>
              </h1>
              <p className="text-[9px] tracking-[0.2em] font-bold text-slate-400">
                COMPLETE WATER SOLUTIONS
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-semibold text-slate-600 hover:text-red-600 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex gap-5 items-center">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 font-bold text-sm text-[#123B67]"
            >
              <Phone size={17} />
              Call Us
            </a>

            <a
              href="#contact"
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg font-bold text-sm transition-colors"
            >
              Get a Quote
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#123B67]"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 p-5 shadow-xl space-y-3">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 font-semibold text-[#123B67]"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block bg-red-600 text-white text-center p-3 rounded-lg font-bold"
            >
              Request a Quote
            </a>
          </div>
        )}
      </header>

      {/* ======================================
          HERO
      ====================================== */}

      <section
        id="home"
        className="relative min-h-[690px] lg:min-h-[760px] bg-[#102F50] flex items-center"
      >
        <div className="absolute inset-0">
          <img
            src={images.hero}
            alt="Professional water infrastructure work"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-[#102F50]/75" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="text-white">
              <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Complete Water Solutions
                </span>
              </div>

              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight">
                Reliable Water.
                <br />
                <span className="text-red-500">Built to Last.</span>
              </h2>

              <p className="text-blue-100/80 text-lg leading-8 mt-8 max-w-xl">
                From professional borehole drilling to complete plumbing and
                water system installations, we bring everything together to keep
                your water flowing.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <a
                  href="#contact"
                  className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-7 py-4 font-bold flex items-center gap-3 transition-all"
                >
                  Request a Quote
                  <ArrowRight size={19} />
                </a>

                <a
                  href="#services"
                  className="border border-white/40 hover:bg-white hover:text-[#123B67] rounded-lg px-7 py-4 font-bold transition-all"
                >
                  Explore Services
                </a>
              </div>

              <div className="flex flex-wrap gap-6 mt-12 text-sm text-blue-100/80">
                <span className="flex gap-2 items-center">
                  <CheckCircle2 size={17} className="text-red-400" />
                  Residential
                </span>
                <span className="flex gap-2 items-center">
                  <CheckCircle2 size={17} className="text-red-400" />
                  Commercial
                </span>
                <span className="flex gap-2 items-center">
                  <CheckCircle2 size={17} className="text-red-400" />
                  Industrial
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="hidden lg:block">
            <div className="relative">
              <img
                src={images.drilling}
                alt="Drilling equipment"
                className="w-full h-[480px] object-cover rounded-2xl border border-white/20 shadow-2xl"
              />

              <div className="absolute -bottom-8 -left-10 bg-white rounded-xl p-6 shadow-xl max-w-xs">
                <div className="flex gap-4 items-center">
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg">
                    <Droplets size={28} />
                  </div>

                  <div>
                    <h3 className="font-black text-[#123B67]">
                      Complete Solutions
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      From ground to tap.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-0 h-2 bg-red-600 w-full" />
      </section>

      {/* ======================================
          SERVICE HIGHLIGHTS
      ====================================== */}

      <section className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
          {[
            [Drill, "Borehole Drilling"],
            [Wrench, "Plumbing"],
            [Settings, "Installations"],
            [ShieldCheck, "Maintenance"],
          ].map(([Icon, title]) => (
            <div
              key={title}
              className="flex items-center justify-center gap-3 py-7 px-3"
            >
              <Icon size={24} className="text-red-600" />
              <span className="text-sm font-bold text-[#123B67]">{title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================
          INTRODUCTION
      ====================================== */}

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img
                src={images.technician}
                alt="Water installation technician"
                className="w-full h-[460px] object-cover rounded-2xl"
              />

              <div className="absolute -bottom-6 -right-5 md:-right-8 bg-[#123B67] text-white p-7 rounded-xl max-w-[220px]">
                <Droplets size={34} className="text-red-400 mb-4" />
                <h3 className="font-black text-2xl">Water First.</h3>
                <p className="text-sm text-blue-100 mt-2">
                  Solutions for every property.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div>
              <span className="text-red-600 font-black uppercase tracking-widest text-sm">
                Welcome to AquaDrill
              </span>

              <h2 className="text-4xl md:text-5xl font-black text-[#123B67] mt-5 leading-tight">
                Everything You Need for a Reliable Water Supply.
              </h2>

              <p className="text-slate-500 leading-8 mt-7">
                A reliable water system requires more than just drilling a
                borehole. It needs the right pump, plumbing, filtration and
                professional installation.
              </p>

              <p className="text-slate-500 leading-8 mt-4">
                Our service offering brings these solutions together, making it
                easier to plan and complete your water project from the initial
                assessment to the final installation.
              </p>

              <div className="grid grid-cols-2 gap-5 mt-8">
                {[
                  "Complete installations",
                  "Residential projects",
                  "Commercial solutions",
                  "Maintenance support",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={19} className="text-red-600 shrink-0" />
                    <span className="text-sm font-bold text-[#123B67]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#about"
                className="inline-flex items-center gap-3 text-red-600 font-bold mt-10 hover:gap-5 transition-all"
              >
                More About Us <ArrowRight size={19} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================================
          SERVICES
      ====================================== */}

      <section id="services" className="py-24 px-6 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Water Solutions."
            description="From drilling to complete installations, discover the services designed to meet your water requirements."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Reveal key={service.number} delay={index * 80}>
                  <article className="group bg-white rounded-xl overflow-hidden border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      <span className="absolute top-4 left-4 bg-white text-[#123B67] px-3 py-2 rounded-md text-sm font-black">
                        {service.number}
                      </span>
                    </div>

                    <div className="p-7">
                      <div className="flex items-center justify-between">
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg">
                          <Icon size={24} />
                        </div>

                        <ArrowUpRight className="text-slate-300 group-hover:text-red-600 transition-colors" />
                      </div>

                      <h3 className="text-xl font-black text-[#123B67] mt-6">
                        {service.title}
                      </h3>

                      <p className="text-slate-500 text-sm leading-7 mt-3">
                        {service.description}
                      </p>

                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 text-red-600 font-bold text-sm mt-6"
                      >
                        Enquire Now <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          PROCESS
      ====================================== */}

      <section id="process" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="How It Works"
            title="Your Project. From Start to Finish."
            description="We follow a structured approach to help take your water project from initial consultation to a completed system."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.title} delay={index * 100}>
                  <div className="relative h-full">
                    <div className="w-16 h-16 bg-[#F1F5FA] text-red-600 rounded-xl flex items-center justify-center mb-6">
                      <Icon size={29} />
                    </div>

                    <span className="text-red-600 font-black text-xs tracking-widest">
                      STEP 0{index + 1}
                    </span>

                    <h3 className="text-xl font-black text-[#123B67] mt-3">
                      {step.title}
                    </h3>

                    <p className="text-slate-500 text-sm leading-7 mt-3">
                      {step.description}
                    </p>

                    {index !== process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-20 w-16 border-t-2 border-dashed border-red-200" />
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          CALL TO ACTION
      ====================================== */}

      <section className="bg-red-600 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-white">
          <div>
            <span className="text-red-100 text-xs font-black uppercase tracking-widest">
              Ready to get started?
            </span>

            <h2 className="text-3xl md:text-4xl font-black mt-3">
              Let's Get Your Water Project Moving.
            </h2>

            <p className="text-red-100 mt-3">
              Speak to us about your drilling or installation requirements.
            </p>
          </div>

          <a
            href="#contact"
            className="bg-white text-red-600 px-8 py-4 rounded-lg font-black hover:bg-[#123B67] hover:text-white transition-all flex items-center gap-3 shrink-0"
          >
            Get a Free Quote <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* ======================================
          ABOUT US
      ====================================== */}

      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <span className="text-red-600 font-black text-sm uppercase tracking-widest">
                  About Our Company
                </span>

                <h2 className="text-4xl md:text-5xl font-black text-[#123B67] mt-5 leading-tight">
                  Delivering Practical Water Solutions.
                </h2>

                <p className="text-slate-500 leading-8 mt-7">
                  AquaDrill is a proposed water solutions company based in
                  Johannesburg, Gauteng. Our aim is to provide a convenient and
                  professional service for customers requiring borehole
                  drilling, plumbing and complete water installations.
                </p>

                <p className="text-slate-500 leading-8 mt-4">
                  We believe that every project deserves careful planning,
                  appropriate equipment and attention to detail. Our proposed
                  approach focuses on residential, commercial and industrial
                  water requirements.
                </p>

                <div className="grid grid-cols-2 gap-7 mt-9">
                  <div>
                    <ShieldCheck size={30} className="text-red-600 mb-3" />
                    <h3 className="font-black text-[#123B67]">Quality Focus</h3>
                    <p className="text-slate-500 text-sm mt-2">
                      Attention to workmanship and installations.
                    </p>
                  </div>

                  <div>
                    <Waves size={30} className="text-red-600 mb-3" />
                    <h3 className="font-black text-[#123B67]">
                      Complete Service
                    </h3>
                    <p className="text-slate-500 text-sm mt-2">
                      Multiple water solutions under one roof.
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 bg-[#123B67] text-white px-7 py-4 rounded-lg font-bold mt-10 hover:bg-red-600 transition-all"
                >
                  Talk to Our Team <ArrowRight size={19} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <img
                src={images.project}
                alt="Water infrastructure project"
                className="w-full h-[510px] object-cover rounded-2xl"
              />
            </Reveal>
          </div>

          {/* DEMO STATISTICS */}
          <div className="mt-28 bg-[#123B67] rounded-2xl p-9 md:p-14">
            <div className="text-center mb-12">
              <span className="text-red-400 font-black uppercase tracking-widest text-xs">
                Our Journey
              </span>

              <h3 className="text-white text-3xl md:text-4xl font-black mt-4">
                Our Numbers Tell a Story.
              </h3>

              <p className="text-blue-200/70 text-xs mt-3">
                DEMONSTRATION FIGURES — replace with verified company data.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
              {[
                [120, "+", "Projects Completed"],
                [95, "+", "Customers Served"],
                [8, "+", "Years Experience"],
                [15, "+", "Service Areas"],
              ].map(([number, suffix, label]) => (
                <div key={label} className="text-center">
                  <p className="text-4xl md:text-5xl font-black text-white">
                    <Counter value={number} suffix={suffix} />
                  </p>

                  <p className="text-blue-200 text-sm mt-3 font-semibold">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          GALLERY
      ====================================== */}

      <section id="gallery" className="py-24 px-6 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Our Gallery"
            title="A Look at Our Work."
            description="Explore examples of borehole drilling, plumbing and water installation work."
          />

          <p className="text-xs text-slate-500 mb-6">
            Demonstration gallery using stock images. Replace these with actual
            company project photographs.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {["All", "Drilling", "Installation", "Plumbing"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-lg text-sm font-bold transition-all ${
                  activeFilter === filter
                    ? "bg-red-600 text-white"
                    : "bg-white text-[#123B67] hover:bg-[#123B67] hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 80}>
                <article className="relative h-[330px] overflow-hidden rounded-xl group bg-slate-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Solid overlay, no gradients */}
                  <div className="absolute inset-0 bg-[#102F50]/55 group-hover:bg-[#102F50]/65 transition-colors" />

                  <div className="absolute bottom-0 left-0 p-7 text-white">
                    <span className="bg-red-600 px-3 py-2 rounded text-xs font-bold">
                      {project.category}
                    </span>

                    <h3 className="text-xl font-black mt-4">{project.title}</h3>

                    <p className="flex items-center gap-2 text-sm text-blue-100 mt-2">
                      <MapPin size={15} />
                      {project.location}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="absolute top-5 right-5 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    size={25}
                  />
                </article>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#123B67] text-white px-8 py-4 rounded-lg font-bold hover:bg-red-600 transition-all"
            >
              Discuss Your Project <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* ======================================
          WHY CHOOSE US
      ====================================== */}

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div>
              <span className="text-red-600 font-black uppercase tracking-widest text-sm">
                Why Choose Us
              </span>

              <h2 className="text-4xl md:text-5xl font-black text-[#123B67] mt-5">
                More Than Just Drilling.
              </h2>

              <p className="text-slate-500 leading-8 mt-6">
                A successful water project requires planning, suitable equipment
                and a properly installed system. We aim to bring all these
                elements together.
              </p>

              <div className="space-y-7 mt-10">
                {[
                  [
                    "Complete Water Solutions",
                    "Drilling, plumbing, pumps and installations.",
                  ],
                  [
                    "Tailored Project Planning",
                    "Solutions based on individual property requirements.",
                  ],
                  [
                    "Residential & Commercial",
                    "Services for different property types.",
                  ],
                  [
                    "Maintenance Support",
                    "Ongoing maintenance and technical assistance.",
                  ],
                ].map(([title, description]) => (
                  <div key={title} className="flex gap-4">
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg h-fit">
                      <CheckCircle2 size={22} />
                    </div>

                    <div>
                      <h3 className="font-black text-[#123B67]">{title}</h3>

                      <p className="text-slate-500 text-sm mt-2 leading-6">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative">
              <img
                src={images.pump}
                alt="Water system equipment"
                className="w-full h-[500px] rounded-2xl object-cover"
              />

              <div className="absolute bottom-6 left-6 right-6 bg-white p-7 rounded-xl">
                <h3 className="font-black text-[#123B67] text-xl">
                  One Team. Complete Water Solutions.
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  From your initial enquiry to the finished installation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================================
          CUSTOMER TESTIMONIALS
      ====================================== */}

      <section className="py-24 px-6 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Customer Feedback"
            title="What Our Customers Say."
            description="Customer feedback helps us understand what matters most in a water solutions service."
          />

          <div className="grid md:grid-cols-3 gap-7">
            {testimonials.map((review) => (
              <Reveal key={review.name}>
                <article className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm h-full">
                  <div className="flex gap-1 text-yellow-500 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={17} fill="currentColor" />
                    ))}
                  </div>

                  <Quote size={30} className="text-red-200 mb-4" />

                  <p className="text-slate-600 text-sm leading-7">
                    "{review.review}"
                  </p>

                  <div className="flex items-center gap-3 border-t border-slate-100 mt-7 pt-6">
                    <div className="w-11 h-11 rounded-full bg-[#123B67] text-white flex items-center justify-center font-black">
                      {review.initials}
                    </div>

                    <div>
                      <h4 className="font-black text-[#123B67]">
                        {review.name}
                      </h4>

                      <p className="text-xs text-slate-400">
                        {review.location}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-[10px] font-black uppercase tracking-wider text-red-600">
                    Sample review — not verified
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          SERVICE AREAS + GOOGLE MAP
      ====================================== */}

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow="Our Coverage"
              title="Serving Johannesburg & Surrounding Areas."
              description="Based in Johannesburg, our proposed service coverage includes residential and commercial locations across Gauteng. Contact us to confirm availability."
            />

            <div className="grid grid-cols-2 gap-4">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex gap-2 items-center text-sm font-semibold text-[#123B67]"
                >
                  <MapPin size={16} className="text-red-600 shrink-0" />
                  {area}
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-red-600 text-white px-7 py-4 rounded-lg font-bold mt-10 hover:bg-red-700 transition-all"
            >
              Check Availability <ArrowRight size={19} />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <iframe
              title="Johannesburg location map"
              src="https://maps.google.com/maps?q=Johannesburg%2C%20South%20Africa&t=&z=10&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="470"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />

            <div className="bg-[#123B67] text-white p-6 flex gap-4 items-center">
              <MapPin className="text-red-400" size={25} />
              <div>
                <h3 className="font-black">Johannesburg, Gauteng</h3>
                <p className="text-sm text-blue-200">South Africa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          CONTACT SECTION
      ====================================== */}

      <section id="contact" className="py-24 px-6 bg-[#102F50]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Contact details */}

          <div className="text-white">
            <span className="text-red-400 font-black uppercase tracking-widest text-sm">
              Get In Touch
            </span>

            <h2 className="text-4xl md:text-5xl font-black mt-5 leading-tight">
              Let's Talk About Your Water Project.
            </h2>

            <p className="text-blue-100/70 leading-8 mt-6">
              Have a new borehole project or need professional plumbing and
              installation? Get in touch with us and tell us what you need.
            </p>

            <div className="space-y-7 mt-12">
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex gap-5 items-center group"
              >
                <div className="bg-white/10 p-4 rounded-xl text-red-400 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Phone size={23} />
                </div>

                <div>
                  <p className="text-blue-200 text-xs uppercase tracking-widest">
                    Phone
                  </p>
                  <p className="font-bold mt-1">{COMPANY.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex gap-5 items-center group"
              >
                <div className="bg-white/10 p-4 rounded-xl text-red-400 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Mail size={23} />
                </div>

                <div>
                  <p className="text-blue-200 text-xs uppercase tracking-widest">
                    Email
                  </p>
                  <p className="font-bold mt-1">{COMPANY.email}</p>
                </div>
              </a>

              <div className="flex gap-5 items-center">
                <div className="bg-white/10 p-4 rounded-xl text-red-400">
                  <MapPin size={23} />
                </div>

                <div>
                  <p className="text-blue-200 text-xs uppercase tracking-widest">
                    Location
                  </p>
                  <p className="font-bold mt-1">Johannesburg, Gauteng</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex gap-3 items-center bg-green-600 hover:bg-green-700 px-7 py-4 rounded-lg font-bold mt-12 transition-all"
            >
              <MessageCircle size={21} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact form */}

          <div className="bg-white rounded-2xl p-7 md:p-10 shadow-2xl">
            <h3 className="text-2xl font-black text-[#123B67]">
              Request a Quote
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              Tell us about your requirements.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#123B67] mb-2">
                    Full Name *
                  </label>

                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#123B67] mb-2">
                    Phone Number *
                  </label>

                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+27 ..."
                    className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-red-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#123B67] mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#123B67] mb-2">
                  Your Location *
                </label>

                <input
                  required
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="e.g. Sandton, Johannesburg"
                  className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#123B67] mb-2">
                  Service Required *
                </label>

                <select
                  required
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-red-500 bg-white text-sm"
                >
                  {services.map((service) => (
                    <option key={service.number}>{service.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#123B67] mb-2">
                  Project Details
                </label>

                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us more about your project..."
                  className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-red-500 resize-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white p-4 rounded-lg font-black flex items-center justify-center gap-3 transition-all"
              >
                Send Enquiry <Send size={18} />
              </button>

              <p className="text-xs text-slate-400 text-center">
                This demonstration form opens the visitor's email application.
                Configure a form service or backend for direct submission.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ======================================
          FOOTER
      ====================================== */}

      <footer className="bg-[#0B223A] text-white pt-16 px-6">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-red-600 p-2.5 rounded-lg">
                <Droplets size={26} />
              </div>

              <h3 className="font-black text-xl">AQUADRILL</h3>
            </div>

            <p className="text-blue-200/60 leading-7 text-sm mt-6">
              Professional borehole drilling, plumbing and complete water
              installation solutions.
            </p>

            <div className="flex gap-4 mt-7">
              <a
                href="#contact"
                aria-label="Facebook"
                className="bg-white/10 p-3 rounded-lg hover:bg-red-600 transition-all"
              >
                <FaInstagram />
              </a>

              <a
                href="#contact"
                aria-label="Instagram"
                className="bg-white/10 p-3 rounded-lg hover:bg-red-600 transition-all"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-black text-lg mb-6">Quick Links</h3>

            <div className="space-y-4 text-sm text-blue-200/70">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="block hover:text-red-400 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black text-lg mb-6">Our Services</h3>

            <div className="space-y-4 text-sm text-blue-200/70">
              {services.map((service) => (
                <a
                  key={service.number}
                  href="#services"
                  className="block hover:text-red-400 transition-colors"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black text-lg mb-6">Contact Information</h3>

            <div className="space-y-5 text-sm text-blue-200/70">
              <p className="flex gap-3 items-center">
                <Phone size={17} className="text-red-400" />
                {COMPANY.phone}
              </p>

              <p className="flex gap-3 items-center">
                <Mail size={17} className="text-red-400" />
                {COMPANY.email}
              </p>

              <p className="flex gap-3 items-center">
                <MapPin size={17} className="text-red-400" />
                Johannesburg, Gauteng
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 py-7 flex flex-col md:flex-row justify-between gap-4 text-xs text-blue-200/50">
          <p>© {new Date().getFullYear()} AquaDrill. All rights reserved.</p>

          <p>Professional Water Solutions | Johannesburg, South Africa</p>
        </div>
      </footer>

      {/* ======================================
          FLOATING WHATSAPP BUTTON
      ====================================== */}

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-all"
      >
        <MessageCircle size={27} />
      </a>
    </div>
  );
}
