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
const VEHICLES = [...new Set(journeyStops.map((s) => s.vehicle))];
const STOPS = journeyStops.map((_, i) => i / (N - 1));

// Sky colours per stop: Bangkok morning → day → flight → harbour sunset → orbit night.
const SKY_TOP = ["#ffcf6e", "#9fd3ff", "#8fc9ff", "#5fb2ff", "#7c7ee0", "#0d1233"];
const SKY_BOTTOM = ["#fff0cf", "#e9f6ff", "#e3f3ff", "#d6efff", "#f6b7c8", "#2a2f6b"];
// How high the rider sits above the ground at each stop (plane flies, rocket lifts off).
const RIDER_Y = ["0svh", "0svh", "0svh", "-30svh", "0svh", "-22svh"];
// Scroll pacing: the journey pauses at every stop, and longest at the last one,
// so the page doesn't drop into the next section right after the rocket.
const HOLD_START = 0.05;
const HOLD_STOP = 0.06;
const HOLD_END = 0.16;
const MOVE = (1 - HOLD_START - HOLD_END - HOLD_STOP * (N - 2)) / (N - 1);
const PACE_IN = [0, HOLD_START];
const PACE_OUT = [0, 0];
const HOLD_CENTER = [HOLD_START / 2];
for (let i = 1; i < N; i += 1) {
  const arrive = PACE_IN[PACE_IN.length - 1] + MOVE;
  PACE_IN.push(arrive); PACE_OUT.push(i);
  const hold = i < N - 1 ? HOLD_STOP : HOLD_END;
  HOLD_CENTER.push(Math.min(1, arrive + hold / 2));
  if (i < N - 1) { PACE_IN.push(arrive + HOLD_STOP); PACE_OUT.push(i); }
}
PACE_IN.push(1); PACE_OUT.push(N - 1);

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
  const paced = useTransform(scrollYProgress, PACE_IN, PACE_OUT.map((v) => v / (N - 1)));
  const progress = useSpring(paced, { stiffness: 140, damping: 28, mass: 0.4 });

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
    window.scrollTo({ top: top + HOLD_CENTER[i] * travel, behavior: reduce ? "auto" : "smooth" });
  };

  const vehicle = journeyStops[active].vehicle;

  return (
    <section ref={ref} id="journey" className="journey" style={{ height: `${N * 150}svh` }} aria-label="My journey from Bangkok to Seoul">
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
                {i === 0 && (
                  <div className="hello-portrait"><Image src="/images/journey/fern-portrait-front.png" alt="Illustration of Fern" width={553} height={560} priority /></div>
                )}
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
          {/* All vehicles stay mounted and cross-fade with CSS, so a fast scroll
              can never leave an old one stuck on screen. */}
          {VEHICLES.map((kind) => (
            <div key={kind} className={`rider-vehicle ${kind === vehicle ? "is-on" : ""}`}>
              <Vehicle kind={kind} />
            </div>
          ))}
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
