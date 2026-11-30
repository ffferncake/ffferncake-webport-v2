"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import Vehicle from "./vehicle";
import { sceneArt } from "./scene-art";
import { journeyStops } from "../../data/portfolio";

const N = journeyStops.length;
const STOPS = journeyStops.map((_, i) => i / (N - 1));

// Sky colours per stop: Bangkok morning → day → flight → harbour sunset → orbit night.
const SKY_TOP = ["#ffcf6e", "#9fd3ff", "#8fc9ff", "#5fb2ff", "#7c7ee0", "#0d1233"];
const SKY_BOTTOM = ["#fff0cf", "#e9f6ff", "#e3f3ff", "#d6efff", "#f6b7c8", "#2a2f6b"];
// How high the rider sits above the ground at each stop (plane flies, rocket lifts off).
const RIDER_Y = ["0svh", "0svh", "0svh", "-30svh", "0svh", "-22svh"];
const GROUND = { hello: "road", school: "road", "first-jobs": "road", flight: "sea", harbour: "sea", orbit: "pad" };

// Great-circle distance in km, for the trip counter.
const toRad = (d) => (d * Math.PI) / 180;
function haversine([la1, lo1], [la2, lo2]) {
  const a = Math.sin(toRad(la2 - la1) / 2) ** 2 + Math.cos(toRad(la1)) * Math.cos(toRad(la2)) * Math.sin(toRad(lo2 - lo1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

function readout(p) {
  const t = p * (N - 1);
  const i = Math.min(Math.floor(t), N - 2);
  const f = t - i;
  const [a, b] = [journeyStops[i].coords, journeyStops[i + 1].coords];
  const lat = a[0] + (b[0] - a[0]) * f;
  const lng = a[1] + (b[1] - a[1]) * f;
  return { lat, lng, km: haversine(journeyStops[0].coords, [lat, lng]) };
}

export default function Journey() {
  const ref = useRef(null);
  const coordRef = useRef(null);
  const kmRef = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [openFact, setOpenFact] = useState(null);
  const [narrow, setNarrow] = useState(false);

  // On phones the illustrations are cropped to fill the screen instead of shrinking.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  const x = useTransform(progress, [0, 1], ["0vw", `-${(N - 1) * 100}vw`]);
  const skyTop = useTransform(progress, STOPS, SKY_TOP);
  const skyBottom = useTransform(progress, STOPS, SKY_BOTTOM);
  const sky = useMotionTemplate`linear-gradient(180deg, ${skyTop} 0%, ${skyBottom} 78%)`;
  const riderY = useTransform(progress, STOPS, RIDER_Y);
  const spin = useTransform(progress, (p) => `${p * 360 * 28}deg`);
  const velocity = useVelocity(scrollYProgress);
  const tilt = useSpring(useTransform(velocity, [-0.6, 0, 0.6], reduce ? [0, 0, 0] : [5, 0, -5]), { stiffness: 200, damping: 20 });

  useMotionValueEvent(progress, "change", (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    const idx = Math.round(clamped * (N - 1));
    setActive((prev) => (prev === idx ? prev : idx));
    const { lat, lng, km } = readout(clamped);
    if (coordRef.current) coordRef.current.textContent = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
    if (kmRef.current) kmRef.current.textContent = `${Math.round(km).toLocaleString("en-US")} km`;
  });

  const goTo = (i) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / (N - 1)) * travel, behavior: reduce ? "auto" : "smooth" });
  };

  const vehicle = journeyStops[active].vehicle;

  return (
    <section ref={ref} id="journey" className="journey" style={{ height: `${N * 110}svh` }} aria-label="My journey from Bangkok to Seoul">
      <div className="journey-stage">
        <motion.div className="sky" style={{ background: sky }} />

        <motion.div className="world" style={{ x, width: `${N * 100}vw` }}>
          <div className="ground-row" aria-hidden="true">
            {journeyStops.map((s) => <div key={s.id} className={`ground ground--${GROUND[s.id]}`} />)}
          </div>
          {journeyStops.map((stop, i) => {
            const Art = sceneArt[stop.id];
            const factOpen = openFact === stop.id;
            const toggle = () => setOpenFact(factOpen ? null : stop.id);
            return (
              <article key={stop.id} className={`scene scene--${stop.id} ${active === i ? "is-active" : ""}`} aria-labelledby={`stop-${stop.id}`}>
                <div className="scene-art"><Art open={factOpen} onToggle={toggle} fit={narrow ? "xMidYMax slice" : "xMidYMax meet"} /></div>
                {i === 0 ? (
                  <div className="scene-intro">
                    <p className="scene-place">{stop.place}</p>
                    <h1 id={`stop-${stop.id}`}>{stop.title}</h1>
                    <p>{stop.text}</p>
                    <a className="skip-journey" href="#projects">Skip to projects</a>
                  </div>
                ) : (
                  <div className="scene-card">
                    <p className="scene-place">{stop.place}</p>
                    <h2 id={`stop-${stop.id}`}>{stop.title}</h2>
                    {stop.text && <p className="stop-text">{stop.text}</p>}
                    {stop.items && <ol className="stop-items">
                      {stop.items.map((item) => (
                        <li key={item.title + item.period}>
                          <span className="stop-logo"><Image src={item.logo} alt="" width={44} height={44} /></span>
                          <div>
                            <p className="stop-period">{item.period}</p>
                            <h3>{item.title}</h3>
                            <p>{item.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>}
                  </div>
                )}
                <AnimatePresence>
                  {factOpen && (
                    <motion.div className="fact-bubble" role="status" initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }}>
                      <b>{stop.fact.label}</b>
                      <p>{stop.fact.text}</p>
                      <button type="button" onClick={() => setOpenFact(null)} aria-label="Close note">×</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </motion.div>

        <motion.div className={`rider rider--${vehicle}`} style={{ y: riderY, rotate: tilt, "--spin": spin }} aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={vehicle} className="rider-vehicle" initial={{ opacity: 0, scale: 0.6, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6, y: -20 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
              <Vehicle kind={vehicle} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="journey-hud">
          <p className="trip">
            <span ref={coordRef}>13.7563° N, 100.5018° E</span>
            <span className="trip-km"><span ref={kmRef}>0 km</span><span className="trip-from"> from Bangkok</span></span>
          </p>
          <nav className="stop-dots" aria-label="Journey stops">
            {journeyStops.map((s, i) => (
              <button key={s.id} type="button" aria-current={active === i ? "step" : undefined} aria-label={`Go to ${s.title}`} title={s.title} onClick={() => goTo(i)}>
                <span />
              </button>
            ))}
          </nav>
        </div>

        <p className={`scroll-hint ${active > 0 ? "is-hidden" : ""}`} aria-hidden="true">Scroll to ride</p>
      </div>
    </section>
  );
}
