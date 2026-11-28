"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Gauge,
  Heart,
  Menu,
  MoveUpRight,
  PackageCheck,
  Plus,
  ShieldCheck,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type Finish = "Walnut" | "Smoked Oak" | "Matte Ash";
type DeskSize = "48" | "60" | "72";
type Question = { question: string; answer: string };

const finishes: { name: Finish; tone: string; detail: string }[] = [
  { name: "Walnut", tone: "#8b5a3c", detail: "Warm · our signature" },
  { name: "Smoked Oak", tone: "#584438", detail: "Deep · quietly bold" },
  { name: "Matte Ash", tone: "#c5b69d", detail: "Light · considered" },
];
const sizes: { inches: DeskSize; label: string; price: number; capacity: number }[] = [
  { inches: "48", label: "Compact", price: 1299, capacity: 275 },
  { inches: "60", label: "Classic", price: 1499, capacity: 310 },
  { inches: "72", label: "Studio", price: 1699, capacity: 350 },
];
const questions: Question[] = [
  {
    question: "When will the first FormaDesk Pro batch ship?",
    answer:
      "Our first production run is planned for early fall. Join the early-access list and we’ll share a more precise delivery window as soon as your desk’s batch is confirmed.",
  },
  {
    question: "What comes in the box?",
    answer:
      "Your desk arrives with the solid-wood top, dual-motor frame, cable trough, handset with four memory presets, and everything you need to assemble it. Accessories are modular and can be added separately.",
  },
  {
    question: "How hard is assembly?",
    answer:
      "Two people can put it together in about 35 minutes with the included tools. Clear, illustrated instructions guide you through each step; no specialist tools or experience needed.",
  },
  {
    question: "What does the 10-year warranty cover?",
    answer:
      "The frame and lifting mechanism are covered for 10 years against defects in materials and workmanship. The desktop has a 5-year warranty, because real wood is meant to be lived with.",
  },
];
const studioStories = [
  {
    quote: "We used to have a desk. Now we have a place we actually want to start the day.",
    detail: "The quiet lift is a little thing that makes a big difference. And the walnut? Better in person, somehow.",
    names: "Nina & Alex",
    studio: "Independent design studio · Portland",
    location: "PORTLAND, OR",
    monogram: "N",
  },
  {
    quote: "The best tools disappear into the work. This one somehow makes the whole room feel calmer.",
    detail: "We share the studio all week, and changing heights takes seconds. The cable trough was the detail we didn't know we needed.",
    names: "Maya Chen",
    studio: "Illustrator & art director · Brooklyn",
    location: "BROOKLYN, NY",
    monogram: "M",
  },
  {
    quote: "It feels like the first piece of office furniture designed for a home, not a cubicle.",
    detail: "The proportions are just right in our small space. Solid, quiet, and honestly a pleasure to sit down at.",
    names: "Theo & Sam",
    studio: "Small-batch makers · Austin",
    location: "AUSTIN, TX",
    monogram: "T",
  },
];

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return progress;
}

export default function FormaDeskLanding() {
  const [finish, setFinish] = useState<Finish>("Walnut");
  const [size, setSize] = useState<DeskSize>("60");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [heightCm, setHeightCm] = useState("170");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("7");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<"early-access" | "spec-sheet">("early-access");
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const scrollProgress = useScrollProgress();

  const selectedSize = sizes.find((item) => item.inches === size) ?? sizes[1];
  const activeStory = studioStories[storyIndex];
  const personHeight =
    heightUnit === "cm"
      ? Number(heightCm) || 0
      : Math.round(((Number(feet) || 0) * 12 + (Number(inches) || 0)) * 2.54);
  const sitHeight = Math.round(personHeight * 0.245);
  const standHeight = Math.round(personHeight * 0.625);
  const eyeOffset = Math.round(personHeight * 0.07);
  const formattedPrice = selectedSize.price.toLocaleString("en-US");

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  async function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("loading");
    setFormMessage("");
    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interest }),
      });
      const data: { message?: string } = await response.json();
      if (!response.ok) throw new Error(data.message ?? "We couldn’t submit that just now.");
      setFormStatus("success");
      setFormMessage(data.message ?? "Thanks. We’ll be in touch soon.");
      setEmail("");
    } catch (error) {
      setFormStatus("error");
      setFormMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <main>
      <div className="scroll-track" aria-hidden="true">
        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      </div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="FormaDesk home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><span /><span /></span>
          <span>forma<span className="brand-light">desk</span></span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#product" onClick={closeMenu}>The desk</a>
          <a href="#details" onClick={closeMenu}>Why Forma</a>
          <a href="#fit" onClick={closeMenu}>Find your fit</a>
          <a href="#stories" onClick={closeMenu}>Stories</a>
          <a className="nav-mobile-cta" href="#reserve" onClick={closeMenu}>Get early access <ArrowRight size={15} /></a>
        </nav>
        <a className="header-cta" href="#reserve">Get early access <ArrowRight size={15} /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A better kind of workday</div>
          <h1>Make room<br />for <em>better</em> work.</h1>
          <p className="hero-description">
            Meet the desk that moves with you. Thoughtfully made from solid wood and precision aluminum, for the long hours and the good ideas.
          </p>
          <div className="hero-actions">
            <a className="button button-brass" href="#product">Meet FormaDesk Pro <ArrowRight size={16} /></a>
            <a className="text-link" href="#details">See what makes it different <ArrowDown size={15} /></a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>+</span></div>
            <div><strong>Thoughtfully made.</strong><small>For the way you work.</small></div>
            <span className="proof-divider" />
            <div className="hero-proof-stat"><strong>10<span>yr</span></strong><small>frame warranty</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <Image
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=88"
            alt="Sunlit modern studio with a warm, natural wood workspace"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 58vw"
            className="hero-image"
          />
          <div className="hero-image-wash" />
          <div className="hero-image-caption"><span className="caption-dot" /> THE FORMA DESK PRO <span>01 / 04</span></div>
          <div className="hero-floating-card">
            <span className="floating-icon"><Sparkles size={16} /></span>
            <div><strong>Made for your rhythm</strong><small>Sit. Stand. Find your flow.</small></div>
            <ArrowUpRight size={16} />
          </div>
          <div className="hero-number">01<span>—</span>04</div>
        </div>
        <div className="hero-bottom-note"><span>01</span> Designed to do more than hold your laptop <span className="note-line" /></div>
      </section>

      <section className="product-section section-pad" id="product">
        <div className="section-heading product-heading">
          <div>
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> YOUR SPACE, YOUR WAY</div>
            <h2>One desk.<br /><em>More possibility.</em></h2>
          </div>
          <p>Every FormaDesk Pro starts with exceptional materials. The rest is up to you.</p>
        </div>
        <div className="configurator">
          <div className={`configurator-preview finish-${finish.toLowerCase().replace(" ", "-")} size-${size}`}>
            <Image
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt={`${finish} FormaDesk Pro standing desk in a minimal studio`}
              fill
              sizes="(max-width: 800px) 100vw, 62vw"
              className="config-image"
            />
            <div className="preview-overlay" />
            <div className="preview-topline"><span>FORMA / OBJECT 01</span><span>VIEW IN YOUR SPACE <MoveUpRight size={12} /></span></div>
            <div className="desk-silhouette" aria-hidden="true">
              <span className="desk-top" /><span className="desk-leg desk-leg-left" /><span className="desk-leg desk-leg-right" /><span className="desk-foot desk-foot-left" /><span className="desk-foot desk-foot-right" />
            </div>
            <div className="preview-label"><span className="label-index">01</span><span>{finish.toUpperCase()} / {size}&quot;</span></div>
          </div>
          <div className="configurator-controls">
            <div className="config-intro">
              <span className="product-kicker">FORMA COLLECTION · 2026</span>
              <div className="product-name-row"><h3>FormaDesk Pro</h3><span className="rating"><span>★★★★★</span> 4.9</span></div>
              <p>Solid wood. Quiet power. A little more room to think.</p>
            </div>
            <div className="control-group">
              <div className="control-heading"><span>01 — CHOOSE YOUR FINISH</span><span>{finish}</span></div>
              <div className="swatch-list" role="group" aria-label="Choose desktop finish">
                {finishes.map((item) => (
                  <button
                    className={`finish-swatch ${finish === item.name ? "selected" : ""}`}
                    key={item.name}
                    type="button"
                    aria-label={`${item.name}: ${item.detail}`}
                    aria-pressed={finish === item.name}
                    onClick={() => setFinish(item.name)}
                  >
                    <span style={{ backgroundColor: item.tone }} />
                  </button>
                ))}
                <span className="swatch-description">{finishes.find((item) => item.name === finish)?.detail}</span>
              </div>
            </div>
            <div className="control-group">
              <div className="control-heading"><span>02 — FIND YOUR FOOTPRINT</span><a href="#fit">Sizing guide <ArrowUpRight size={12} /></a></div>
              <div className="size-list" role="group" aria-label="Choose desk width">
                {sizes.map((item) => (
                  <button
                    className={`size-option ${size === item.inches ? "selected" : ""}`}
                    key={item.inches}
                    type="button"
                    aria-pressed={size === item.inches}
                    onClick={() => setSize(item.inches)}
                  >
                    <strong>{item.inches}&quot;</strong><span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="spec-chips"><span><Gauge size={14} /> {selectedSize.capacity} lb capacity</span><span><Volume2 size={14} /> 38 dB lift</span></div>
            <div className="price-row"><div><strong>${formattedPrice}</strong><span>USD · free delivery</span></div><a href="#reserve" className="button button-dark">Reserve yours <ArrowRight size={15} /></a></div>
            <p className="config-footnote"><ShieldCheck size={14} /> Your deposit is fully refundable, always.</p>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <span className="quote-mark">“</span>
        <p>We spend a third of our lives at a desk. <em>It should feel like a good place to be.</em></p>
        <span className="quote-attribution">A NOTE FROM THE FOUNDERS <span>—</span> FORMA, EST. 2024</span>
      </section>

      <section className="engineering-section section-pad" id="details">
        <div className="section-heading engineering-heading">
          <div>
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> THE DETAILS MATTER</div>
            <h2>Thought through.<br /><em>Down to the last inch.</em></h2>
          </div>
          <p>Nothing extra. Nothing overlooked. Just the right details, built to work beautifully together.</p>
        </div>
        <div className="bento-grid">
          <article className="bento-card bento-motor">
            <div className="bento-card-top"><span className="bento-index">01 / MOVEMENT</span><Volume2 size={18} /></div>
            <div className="sound-meter" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <h3>Whisper-quiet<br />dual motors.</h3>
            <p>Glide between sitting and standing without breaking your train of thought.</p>
            <div className="bento-metric">38 <span>dB</span><small>quieter than a library conversation</small></div>
          </article>
          <article className="bento-card bento-cable">
            <div className="bento-card-top"><span className="bento-index">02 / CLARITY</span><Plus size={18} /></div>
            <div className="cable-illustration" aria-hidden="true"><span /><span /><span /><span /><span /><i /></div>
            <h3>A clean desk<br />starts underneath.</h3>
            <p>A full-width, tool-free cable trough tucks every last wire out of sight.</p>
            <span className="bento-tag">INCLUDED, ALWAYS</span>
          </article>
          <article className="bento-card bento-modular">
            <div className="bento-card-top"><span className="bento-index">03 / MAKE IT YOURS</span><Sparkles size={18} /></div>
            <div className="modular-visual" aria-hidden="true"><div className="module module-one"><span /></div><div className="module module-two"><span /></div><div className="module module-three"><span /></div><div className="module module-shadow" /></div>
            <h3>Good things<br />click together.</h3>
            <p>Magnetic add-ons put your everyday essentials right where you need them.</p>
            <a href="#reserve" className="mini-link">Explore the system <ArrowRight size={14} /></a>
          </article>
          <article className="bento-card bento-warranty">
            <div className="warranty-seal"><ShieldCheck size={32} strokeWidth={1.25} /><span>BUILT<br />TO LAST</span></div>
            <div className="warranty-copy"><span className="bento-index">04 / PEACE OF MIND</span><h3>Ten years.<br />No asterisks.</h3><p>We make it to last. We’ll stand behind it, too.</p></div>
            <div className="warranty-years">10<span>YEAR FRAME WARRANTY</span></div>
          </article>
          <article className="bento-card bento-material">
            <Image
              src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=80"
              alt="Close detail of warm walnut wood grain"
              fill
              sizes="(max-width: 760px) 100vw, 40vw"
              className="material-image"
            />
            <div className="material-overlay" />
            <div className="bento-card-top"><span className="bento-index">05 / MATERIALS</span><ArrowUpRight size={18} /></div>
            <div className="material-copy"><span className="material-caption">GROWN SLOW. CHOSEN WITH CARE.</span><h3>Real wood.<br />Real character.</h3><p>Responsibly sourced, hand-finished walnut with grain no one else will have.</p></div>
          </article>
        </div>
      </section>

      <section className="fit-section" id="fit">
        <div className="fit-photo">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
            alt="A calm, light-filled home office with natural wood furnishings"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="fit-image"
          />
          <div className="fit-photo-overlay" />
          <div className="fit-photo-label"><span>BUILT AROUND YOU</span><span>EST. 2024</span></div>
          <div className="fit-photo-quote">Your best work<br />has a <em>good place</em><br />to begin.</div>
        </div>
        <div className="fit-calculator">
          <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE SCIENCE, A LOT OF COMFORT</div>
          <h2>Find your<br /><em>just right.</em></h2>
          <p className="fit-intro">The right height makes all the difference. Add your height and we’ll give you a thoughtful place to start.</p>
          <div className="height-input-area">
            <div className="height-label-row"><label htmlFor="height-cm">YOUR HEIGHT</label><div className="unit-toggle" role="group" aria-label="Height unit"><button type="button" className={heightUnit === "cm" ? "active" : ""} aria-pressed={heightUnit === "cm"} onClick={() => setHeightUnit("cm")}>cm</button><button type="button" className={heightUnit === "ft" ? "active" : ""} aria-pressed={heightUnit === "ft"} onClick={() => setHeightUnit("ft")}>ft / in</button></div></div>
            {heightUnit === "cm" ? (
              <div className="height-input-wrap"><input id="height-cm" aria-label="Your height in centimeters" type="number" min="100" max="230" value={heightCm} onChange={(event) => setHeightCm(event.target.value)} /><span>cm</span></div>
            ) : (
              <div className="imperial-inputs"><label><input aria-label="Height in feet" type="number" min="3" max="8" value={feet} onChange={(event) => setFeet(event.target.value)} /><span>ft</span></label><label><input aria-label="Additional height in inches" type="number" min="0" max="11" value={inches} onChange={(event) => setInches(event.target.value)} /><span>in</span></label></div>
            )}
          </div>
          <div className="result-list" aria-live="polite">
            <div className="result-item"><span className="result-icon"><Clock3 size={16} /></span><div><span>SITTING DESK HEIGHT</span><strong>{sitHeight} <small>cm</small></strong></div><span className="result-note">elbows at 90°</span></div>
            <div className="result-item"><span className="result-icon"><MoveUpRight size={16} /></span><div><span>STANDING DESK HEIGHT</span><strong>{standHeight} <small>cm</small></strong></div><span className="result-note">soft elbows</span></div>
            <div className="result-item"><span className="result-icon"><CircleHelp size={16} /></span><div><span>MONITOR EYE-LEVEL OFFSET</span><strong>+{eyeOffset} <small>cm</small></strong></div><span className="result-note">from desktop</span></div>
          </div>
          <p className="calculator-disclaimer">A comfortable starting point, not a medical recommendation. Fine-tune for your chair and posture.</p>
        </div>
      </section>

      <section className="comparison-section section-pad">
        <div className="comparison-heading">
          <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> A MORE CONSIDERED CHOICE</div>
          <h2>Not just a desk.<br /><em>A better everyday.</em></h2>
        </div>
        <div className="comparison-wrap">
          <div className="comparison-table" role="table" aria-label="FormaDesk Pro compared to a standard office desk">
            <div className="comparison-row comparison-head" role="row"><span role="columnheader">THE EVERYDAY DETAILS</span><span role="columnheader">FORMA PRO</span><span role="columnheader">STANDARD DESK</span></div>
            {[
              ["Height that moves with you", "Sit to stand, smoothly", "One height. All day."],
              ["Materials worth touching", "Solid, hand-finished wood", "Laminate or veneer"],
              ["Cable clutter", "Concealed, built-in trough", "A knot of good luck"],
              ["How loud is the lift?", "38 dB · quieter than a whisper", "A meeting-room interruption"],
              ["What happens after year one?", "10-year frame warranty", "You’re on your own"],
            ].map((row) => (
              <div className="comparison-row" role="row" key={row[0]}><span role="cell">{row[0]}</span><span role="cell"><Check size={16} />{row[1]}</span><span role="cell"><span className="comparison-dash">—</span>{row[2]}</span></div>
            ))}
            <div className="comparison-foot"><span>BETTER BY DESIGN. BETTER BY THE DAY.</span><a href="#product">Meet FormaDesk Pro <ArrowRight size={14} /></a></div>
          </div>
        </div>
      </section>

      <section className="stories-section" id="stories">
        <div className="stories-image">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=85"
            alt="Creative studio workspace with sunlight and carefully chosen furniture"
            fill
            sizes="(max-width: 760px) 100vw, 56vw"
            className="stories-photo"
          />
          <div className="stories-image-overlay" />
          <div className="studio-caption"><span>STUDIO NO. 04</span><span>{activeStory.location}</span></div>
          <div className="studio-stamp">GOOD<br />WORK<br /><span>HAPPENS HERE</span></div>
        </div>
        <div className="stories-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> NOTES FROM YOUR NEXT DESK</div>
          <h2>Room to<br /><em>make things.</em></h2>
          <div className="testimonial-quote">“<span>{activeStory.quote}</span></div>
          <p className="testimonial-text">{activeStory.detail}</p>
          <div className="testimonial-person"><div className="person-monogram">{activeStory.monogram}</div><div><strong>{activeStory.names}</strong><span>{activeStory.studio}</span></div><span className="story-count">{String(storyIndex + 1).padStart(2, "0")} <i>/</i> 03</span></div>
          <div className="story-controls"><button type="button" aria-label="Previous story" onClick={() => setStoryIndex((storyIndex + studioStories.length - 1) % studioStories.length)}><ArrowRight className="reverse-arrow" size={16} /></button><button type="button" aria-label="Next story" onClick={() => setStoryIndex((storyIndex + 1) % studioStories.length)}><ArrowRight size={16} /></button><span>MORE DESK STORIES <MoveUpRight size={12} /></span></div>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="faq-intro">
          <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> GOOD QUESTIONS</div>
          <h2>A few things<br /><em>you might wonder.</em></h2>
          <p>We’re here to make the decision feel easy. Still curious? We’d love to hear from you.</p>
          <a href="mailto:hello@formadesk.example" className="mini-link">Talk to a real person <ArrowRight size={14} /></a>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <div className={`faq-item ${openQuestion === index ? "is-open" : ""}`} key={item.question}>
              <button type="button" aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>
                <span className="faq-number">0{index + 1}</span><span>{item.question}</span><ChevronDown size={17} />
              </button>
              {openQuestion === index && <p className="faq-answer">{item.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="reserve-section" id="reserve">
        <div className="reserve-mark" aria-hidden="true"><span /><span /></div>
        <div className="reserve-content">
          <div className="eyebrow"><span className="eyebrow-line" /> FIRST BATCH, FIRST IN</div>
          <h2>Good work<br />starts <em>here.</em></h2>
          <p>Get a first look at the FormaDesk Pro. Early access means first dibs, a little thank-you on your first order, and no pressure. Ever.</p>
          <form className="reserve-form" onSubmit={submitReservation} noValidate>
            <label htmlFor="reserve-email" className="sr-only">Email address</label>
            <div className="email-field"><input id="reserve-email" type="email" placeholder="Your email address" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /><button type="submit" disabled={formStatus === "loading"} aria-label="Join the early access list">{formStatus === "loading" ? "Sending…" : <ArrowRight size={18} />}</button></div>
            <div className="form-options">
              <label><input type="radio" name="interest" value="early-access" checked={interest === "early-access"} onChange={() => setInterest("early-access")} /> <span>Reserve early access</span></label>
              <label><input type="radio" name="interest" value="spec-sheet" checked={interest === "spec-sheet"} onChange={() => setInterest("spec-sheet")} /> <span>Send me the spec sheet</span></label>
            </div>
            <p className={`form-feedback ${formStatus}`} role={formStatus === "error" ? "alert" : "status"} aria-live="polite">{formMessage || "No spam. No pressure. Just the occasional good thing."}</p>
          </form>
          <div className="reserve-trust"><span><PackageCheck size={14} /> Refundable deposit</span><span><Heart size={14} /> Made with intention</span></div>
        </div>
        <div className="reserve-side-note">A LITTLE LESS ORDINARY <span>—</span> FORMA DESK PRO / 01</div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home" aria-label="FormaDesk home"><span className="brand-mark" aria-hidden="true"><span /><span /></span><span>forma<span className="brand-light">desk</span></span></a>
          <p>Make room for<br /><em>better work.</em></p>
          <div className="footer-links"><a href="#product">The desk</a><a href="#details">Why Forma</a><a href="#fit">Find your fit</a><a href="#faq">FAQs</a></div>
          <a className="footer-back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-bottom"><span>© 2026 FORMA DESK CO. MADE WITH INTENTION.</span><span>DESIGNED FOR THE WAY YOU WORK.</span><div><a href="#faq">Privacy</a><a href="#faq">Terms</a><a href="mailto:hello@formadesk.example">Contact</a></div></div>
      </footer>
    </main>
  );
}
