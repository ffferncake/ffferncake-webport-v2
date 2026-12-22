"use client";
const FACE = "/images/journey/fern-portrait-cheek.png";

// A wheel that spins with scroll: the rotation comes from the --spin CSS variable
// that the journey sets on the rider.
function Wheel({ cx, cy, r }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#22202e" />
      <g className="wheel-spokes">
        <circle cx={cx} cy={cy} r={r * 0.55} fill="#d9d6e4" />
        <rect x={cx - 1.5} y={cy - r * 0.55} width="3" height={r * 1.1} fill="#8b87a0" />
        <rect x={cx - r * 0.55} y={cy - 1.5} width={r * 1.1} height="3" fill="#8b87a0" />
      </g>
    </g>
  );
}

function TukTuk() {
  return (
    <svg viewBox="0 0 300 210" className="vehicle-svg" aria-hidden="true">
      {/* canopy */}
      <path d="M60 52 Q70 22 120 20 L222 20 Q248 22 252 52 Z" fill="#1f8a70" />
      <path d="M60 52 L252 52 L252 60 L60 60 Z" fill="#17705a" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={70 + i * 30} y="52" width="15" height="8" fill="#ffd166" />)}
      {/* passenger opening with Fern */}
      <rect x="104" y="58" width="6" height="94" rx="3" fill="#17705a" />
      <rect x="226" y="58" width="6" height="94" rx="3" fill="#17705a" />
      <image href={FACE} x="118" y="62" width="96" height="96" />
      {/* body */}
      <path d="M40 150 Q36 112 70 104 L100 100 L100 172 L40 172 Z" fill="#ef476f" />
      <rect x="96" y="148" width="172" height="26" rx="8" fill="#ef476f" />
      <path d="M252 60 L262 60 Q276 100 268 150 L252 150 Z" fill="#d63c62" />
      <rect x="46" y="118" width="40" height="22" rx="5" fill="#bde4f4" />
      <circle cx="40" cy="146" r="7" fill="#ffd166" />
      <rect x="120" y="154" width="70" height="6" rx="3" fill="#ffd166" />
      <Wheel cx={68} cy={178} r={22} />
      <Wheel cx={232} cy={178} r={22} />
    </svg>
  );
}

function Plane() {
  return (
    <svg viewBox="0 0 320 180" className="vehicle-svg" aria-hidden="true">
      <path d="M150 92 L96 150 L126 150 L196 96 Z" fill="#c9d4e6" />
      <path d="M40 70 L22 30 L44 30 L78 70 Z" fill="#ef476f" />
      <path d="M30 70 Q20 96 60 104 L262 104 Q300 100 302 86 Q300 70 262 66 L60 66 Q40 66 30 70 Z" fill="#ffffff" />
      <path d="M262 66 Q300 70 302 86 L270 86 Q266 74 262 66 Z" fill="#bde4f4" />
      <rect x="40" y="94" width="230" height="6" fill="#ef476f" />
      <circle cx="172" cy="84" r="27" fill="#bde4f4" stroke="#ffffff" strokeWidth="5" />
      <clipPath id="plane-window"><circle cx="172" cy="84" r="25" /></clipPath>
      <image href={FACE} x="144" y="58" width="56" height="58" clipPath="url(#plane-window)" />
      {[100, 120, 220, 240].map((x) => <circle key={x} cx={x} cy="80" r="6" fill="#bde4f4" />)}
      <path d="M150 74 L116 30 L140 30 L190 72 Z" fill="#dfe6f2" />
    </svg>
  );
}

function Boat() {
  return (
    <svg viewBox="0 0 300 200" className="vehicle-svg" aria-hidden="true">
      <rect x="146" y="18" width="6" height="40" fill="#5b5870" />
      <path d="M152 20 L186 30 L152 40 Z" fill="#ef476f" />
      <rect x="92" y="56" width="128" height="86" rx="12" fill="#ffffff" />
      <rect x="104" y="64" width="104" height="70" rx="8" fill="#bde4f4" />
      <image href={FACE} x="114" y="62" width="80" height="80" />
      <path d="M24 136 L282 136 L252 182 L52 182 Z" fill="#f78c3b" />
      <rect x="24" y="136" width="258" height="10" fill="#ffd166" />
      <circle cx="70" cy="160" r="6" fill="#fff4dc" />
      <circle cx="96" cy="160" r="6" fill="#fff4dc" />
    </svg>
  );
}

function Rocket() {
  return (
    <svg viewBox="0 0 200 320" className="vehicle-svg rocket" aria-hidden="true">
      <path className="flame" d="M78 252 Q100 320 122 252 Z" fill="#ffd166" />
      <path className="flame" d="M88 252 Q100 296 112 252 Z" fill="#ef476f" />
      <path d="M58 200 L30 252 L70 236 Z" fill="#ef476f" />
      <path d="M142 200 L170 252 L130 236 Z" fill="#ef476f" />
      <path d="M100 14 Q150 60 146 200 L140 246 L60 246 L54 200 Q50 60 100 14 Z" fill="#ffffff" />
      <path d="M100 14 Q124 36 136 70 L64 70 Q76 36 100 14 Z" fill="#ef476f" />
      <circle cx="100" cy="128" r="36" fill="#bde4f4" stroke="#d9d6e4" strokeWidth="7" />
      <clipPath id="rocket-window"><circle cx="100" cy="128" r="33" /></clipPath>
      <image href={FACE} x="64" y="92" width="72" height="74" clipPath="url(#rocket-window)" />
      <rect x="68" y="236" width="64" height="14" rx="4" fill="#5b5870" />
    </svg>
  );
}

export default function Vehicle({ kind }) {
  if (kind === "plane") return <Plane />;
  if (kind === "boat") return <Boat />;
  if (kind === "rocket") return <Rocket />;
  return <TukTuk />;
}
