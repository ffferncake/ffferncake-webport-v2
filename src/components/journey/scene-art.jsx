"use client";
// Flat illustrations for each journey stop. All drawn on a 1200 × 500 canvas whose
// bottom edge sits on the ground strip. `Hotspot` is the clickable glowing object.

function Hotspot({ x, y, r = 46, label, open, onToggle, children }) {
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); }
  };
  return (
    <g
      className={`hotspot ${open ? "is-open" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={`${label}: ${open ? "hide" : "show"} note`}
      aria-pressed={open}
      onClick={onToggle}
      onKeyDown={onKey}
    >
      <circle className="hotspot-ring" cx={x} cy={y} r={r} />
      <circle className="hotspot-ring delay" cx={x} cy={y} r={r} />
      {children}
      <circle cx={x} cy={y} r={r + 10} fill="transparent" />
    </g>
  );
}

const Palm = ({ x, h = 130, s = 1 }) => (
  <g transform={`translate(${x} ${500 - h}) scale(${s})`}>
    <path d={`M0 0 Q-6 ${h * 0.5} 4 ${h}`} stroke="#8a5a3c" strokeWidth="9" fill="none" />
    {[-60, -25, 15, 50].map((a) => <ellipse key={a} cx="0" cy="0" rx="46" ry="11" fill="#2d9a6a" transform={`rotate(${a})`} />)}
  </g>
);

const Tree = ({ x, s = 1, color = "#3fae7a" }) => (
  <g transform={`translate(${x} 500) scale(${s})`}>
    <rect x="-5" y="-60" width="10" height="60" fill="#8a5a3c" />
    <circle cx="0" cy="-78" r="34" fill={color} />
    <circle cx="-20" cy="-62" r="22" fill={color} />
    <circle cx="22" cy="-60" r="24" fill={color} />
  </g>
);

const Cloud = ({ x, y, s = 1, o = 0.9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx="0" cy="0" rx="60" ry="22" fill="#fff" />
    <ellipse cx="-28" cy="-12" rx="30" ry="22" fill="#fff" />
    <ellipse cx="22" cy="-18" rx="34" ry="26" fill="#fff" />
  </g>
);

export function HelloArt({ open, onToggle, fit = "xMidYMax meet" }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio={fit} className="scene-svg">
      <circle cx="980" cy="120" r="70" fill="#ffd166" opacity="0.85" />
      <Cloud x={300} y={110} s={0.9} />
      {/* city blocks */}
      {[[80, 200, 90], [180, 260, 70], [260, 170, 80], [1010, 230, 90], [1110, 180, 70]].map(([x, h, w]) => (
        <g key={x}>
          <rect x={x} y={500 - h} width={w} height={h} fill="#f0a97a" />
          {Array.from({ length: Math.floor(h / 40) }).map((_, r) => <rect key={r} x={x + 14} y={510 - h + r * 40} width={w - 28} height="12" fill="#fff0d9" opacity="0.7" />)}
        </g>
      ))}
      <Hotspot x={640} y={250} r={150} label="Bangkok temple" open={open} onToggle={onToggle}>
        {/* temple: stepped prang */}
        <g fill="#f7f0e3" stroke="#d98a52" strokeWidth="3">
          <rect x="520" y="430" width="240" height="70" />
          <rect x="545" y="380" width="190" height="50" />
          <rect x="570" y="320" width="140" height="60" />
          <rect x="595" y="250" width="90" height="70" />
          <path d="M612 250 Q640 150 668 250 Z" />
          <rect x="636" y="120" width="8" height="70" fill="#d98a52" stroke="none" />
          <rect x="430" y="440" width="90" height="60" /><path d="M420 440 L475 395 L530 440 Z" fill="#ef476f" />
          <rect x="760" y="440" width="90" height="60" /><path d="M750 440 L805 395 L860 440 Z" fill="#ef476f" />
        </g>
        {[560, 600, 640, 680, 720].map((x) => <rect key={x} x={x - 6} y="455" width="12" height="45" fill="#d98a52" />)}
      </Hotspot>
      <Palm x={380} h={150} />
      <Palm x={920} h={170} />
    </svg>
  );
}

export function SchoolArt({ open, onToggle, fit = "xMidYMax meet" }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio={fit} className="scene-svg">
      <Cloud x={200} y={90} s={0.8} />
      <Cloud x={900} y={70} s={1.1} />
      {/* school building */}
      <rect x="120" y="270" width="380" height="230" fill="#fff6e8" />
      <path d="M100 270 L310 180 L520 270 Z" fill="#118ab2" />
      <circle cx="310" cy="235" r="26" fill="#fff" stroke="#118ab2" strokeWidth="5" />
      <path d="M310 235 L310 218 M310 235 L322 241" stroke="#22202e" strokeWidth="4" strokeLinecap="round" />
      {[150, 230, 350, 430].map((x) => <rect key={x} x={x} y="310" width="50" height="60" rx="4" fill="#bde4f4" />)}
      <rect x="280" y="400" width="60" height="100" rx="6" fill="#118ab2" />
      {/* university gate with flag */}
      <rect x="760" y="300" width="34" height="200" fill="#2d6a4f" />
      <rect x="1000" y="300" width="34" height="200" fill="#2d6a4f" />
      <rect x="740" y="270" width="314" height="44" rx="6" fill="#2d6a4f" />
      <rect x="1080" y="200" width="6" height="300" fill="#5b5870" />
      <path d="M1086 204 L1150 222 L1086 240 Z" fill="#40916c" />
      <Tree x={620} s={1.1} />
      <Hotspot x={900} y={420} r={58} label="Hackathon trophy" open={open} onToggle={onToggle}>
        <rect x="868" y="450" width="64" height="50" rx="4" fill="#5b5870" />
        <path d="M872 380 L928 380 Q928 430 900 436 Q872 430 872 380 Z" fill="#ffd166" />
        <path d="M872 390 Q850 392 856 410 Q862 420 876 418" stroke="#ffd166" strokeWidth="6" fill="none" />
        <path d="M928 390 Q950 392 944 410 Q938 420 924 418" stroke="#ffd166" strokeWidth="6" fill="none" />
        <rect x="892" y="436" width="16" height="14" fill="#ffd166" />
      </Hotspot>
    </svg>
  );
}

export function FirstJobsArt({ open, onToggle, fit = "xMidYMax meet" }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio={fit} className="scene-svg">
      <Cloud x={420} y={80} />
      {/* office with a big map screen */}
      <rect x="640" y="180" width="420" height="320" fill="#f3efe8" />
      <rect x="640" y="160" width="420" height="30" fill="#7b6cc4" />
      <rect x="680" y="220" width="200" height="140" rx="8" fill="#22202e" />
      <rect x="690" y="230" width="180" height="120" rx="4" fill="#9fd8b5" />
      <path d="M700 330 Q740 270 780 300 T860 250" stroke="#118ab2" strokeWidth="8" fill="none" />
      <path d="M690 290 Q760 320 870 280" stroke="#fff" strokeWidth="5" fill="none" strokeDasharray="10 8" />
      <circle cx="800" cy="296" r="9" fill="#ef476f" />
      {[910, 980].map((x) => <rect key={x} x={x} y="220" width="50" height="60" rx="4" fill="#bde4f4" />)}
      {[910, 980].map((x) => <rect key={x} x={x} y="300" width="50" height="60" rx="4" fill="#bde4f4" />)}
      <rect x="820" y="410" width="70" height="90" rx="6" fill="#7b6cc4" />
      {/* drone */}
      <g className="drone">
        <rect x="270" y="130" width="70" height="18" rx="9" fill="#22202e" />
        <rect x="250" y="122" width="40" height="5" rx="2" fill="#5b5870" />
        <rect x="320" y="122" width="40" height="5" rx="2" fill="#5b5870" />
        <path d="M290 148 L305 170 L320 148" fill="#ef476f" />
      </g>
      <Hotspot x={470} y={400} r={80} label="Survey instrument" open={open} onToggle={onToggle}>
        {/* tripod + total station */}
        <path d="M470 380 L420 500 M470 380 L520 500 M470 380 L470 500" stroke="#f78c3b" strokeWidth="8" strokeLinecap="round" />
        <rect x="446" y="330" width="48" height="50" rx="6" fill="#ffd166" />
        <rect x="456" y="342" width="28" height="20" rx="3" fill="#22202e" />
        <rect x="494" y="346" width="26" height="12" rx="4" fill="#5b5870" />
      </Hotspot>
      <Tree x={130} s={0.9} />
      <Tree x={580} s={0.7} color="#56c596" />
    </svg>
  );
}

export function FlightArt({ open, onToggle, fit = "xMidYMax meet" }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio={fit} className="scene-svg">
      <Cloud x={160} y={320} s={1.3} />
      <Cloud x={520} y={420} s={1.6} o={0.95} />
      <Cloud x={1040} y={360} s={1.2} />
      {/* islands on the horizon */}
      <path d="M760 500 Q820 440 880 470 Q930 430 1000 500 Z" fill="#2d9a6a" opacity="0.85" />
      <path d="M40 500 Q90 460 160 500 Z" fill="#2d9a6a" opacity="0.7" />
      <Hotspot x={585} y={250} r={70} label="Speech bubble" open={open} onToggle={onToggle}>
        <path d="M520 210 Q520 180 550 180 L620 180 Q650 180 650 210 L650 270 Q650 300 620 300 L580 300 L550 332 L556 300 L550 300 Q520 300 520 270 Z" fill="#fff" />
        <text x="585" y="256" textAnchor="middle" fontSize="54" fontWeight="700" fill="#118ab2" fontFamily="Apple SD Gothic Neo, Noto Sans KR, sans-serif">한</text>
      </Hotspot>
    </svg>
  );
}

export function HarbourArt({ open, onToggle, fit = "xMidYMax meet" }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio={fit} className="scene-svg">
      {/* Seoul skyline with a tower on a hill */}
      <path d="M560 500 Q700 330 860 500 Z" fill="#6f7fc9" />
      <rect x="705" y="300" width="10" height="90" fill="#e9e6f5" />
      <rect x="690" y="300" width="40" height="14" rx="6" fill="#e9e6f5" />
      <rect x="708" y="260" width="4" height="40" fill="#e9e6f5" />
      {[[880, 170], [940, 230], [1010, 150], [1070, 200], [1130, 130]].map(([x, h]) => (
        <rect key={x} x={x} y={500 - h} width="52" height={h} fill="#8c97d6" />
      ))}
      {/* cranes */}
      <g stroke="#ef476f" strokeWidth="10" fill="none">
        <path d="M120 500 L120 240 L330 240" />
        <path d="M120 300 L180 240" />
      </g>
      <rect x="300" y="240" width="6" height="90" fill="#5b5870" />
      <rect x="286" y="330" width="34" height="22" fill="#ffd166" />
      <Hotspot x={420} y={430} r={110} label="Container ship" open={open} onToggle={onToggle}>
        <path d="M250 450 L600 450 L570 500 L280 500 Z" fill="#22202e" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={290 + i * 44} y="410" width="40" height="40" fill={["#ef476f", "#118ab2", "#ffd166", "#06d6a0"][i % 4]} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={312 + i * 44} y="372" width="40" height="38" fill={["#118ab2", "#ffd166", "#ef476f"][i % 3]} />)}
        <rect x="540" y="380" width="40" height="70" fill="#fff" />
        {/* AIS ping */}
        <circle cx="560" cy="350" r="8" fill="#06d6a0" />
        <circle className="ping" cx="560" cy="350" r="8" fill="none" stroke="#06d6a0" strokeWidth="4" />
      </Hotspot>
    </svg>
  );
}

export function OrbitArt({ open, onToggle, fit = "xMidYMax meet" }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio={fit} className="scene-svg">
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={(i * 197) % 1200} cy={(i * 89) % 330} r={i % 5 === 0 ? 2.6 : 1.4} fill="#fff" opacity={0.4 + (i % 3) * 0.2} />
      ))}
      {/* earth curve */}
      <ellipse cx="600" cy="980" rx="1100" ry="560" fill="#1f6fb2" />
      <ellipse cx="600" cy="980" rx="1100" ry="560" fill="none" stroke="#7cc4ff" strokeWidth="6" opacity="0.6" />
      {/* launch tower */}
      <g stroke="#9aa0c8" strokeWidth="5" fill="none">
        <path d="M120 500 L120 250 M170 500 L170 250" />
        {[280, 330, 380, 430, 480].map((y) => <path key={y} d={`M120 ${y} L170 ${y - 30}`} />)}
      </g>
      <Hotspot x={880} y={150} r={80} label="Satellite" open={open} onToggle={onToggle}>
        <g className="satellite">
          <rect x="850" y="128" width="60" height="44" rx="6" fill="#e9e6f5" />
          <rect x="770" y="136" width="72" height="28" fill="#118ab2" stroke="#7cc4ff" strokeWidth="3" />
          <rect x="918" y="136" width="72" height="28" fill="#118ab2" stroke="#7cc4ff" strokeWidth="3" />
          <path d="M880 172 L880 196 M866 196 L894 196" stroke="#e9e6f5" strokeWidth="5" />
          <path d="M880 200 L800 330 L960 330 Z" fill="#ffd166" opacity="0.18" />
        </g>
      </Hotspot>
    </svg>
  );
}

export const sceneArt = {
  hello: HelloArt,
  school: SchoolArt,
  "first-jobs": FirstJobsArt,
  flight: FlightArt,
  harbour: HarbourArt,
  orbit: OrbitArt,
};
