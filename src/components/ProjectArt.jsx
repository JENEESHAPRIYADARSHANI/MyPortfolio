// Project cover art. Each cover is a 16:10 frame: either a supplied image
// (logo or photo) or an illustration drawn here on a brand-tinted gradient.

const W = "rgba(255,255,255,0.95)";
const W2 = "rgba(255,255,255,0.55)";
const W3 = "rgba(255,255,255,0.18)";

const Microservices = () => (
  <svg viewBox="0 0 320 200" className="h-full w-full">
    {[[70, 55], [250, 55], [70, 145], [250, 145]].map(([x, y]) => (
      <line key={`${x}${y}`} x1="160" y1="100" x2={x} y2={y} stroke={W2} strokeWidth="2" strokeDasharray="5 5" />
    ))}
    {[[70, 55], [250, 55], [70, 145], [250, 145]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x - 32} y={y - 20} width="64" height="40" rx="9" fill={W3} stroke={W} strokeWidth="2" />
        <rect x={x - 20} y={y - 8} width="40" height="5" rx="2.5" fill={W} />
        <rect x={x - 20} y={y + 3} width="26" height="5" rx="2.5" fill={W2} />
      </g>
    ))}
    <path d="M160 68 L188 80 V102 C188 120 175 130 160 136 C145 130 132 120 132 102 V80 Z" fill={W} />
    <circle cx="160" cy="98" r="7" fill="#5b4ae8" />
    <rect x="157" y="102" width="6" height="14" rx="3" fill="#5b4ae8" />
  </svg>
);

const Clothing = () => (
  <svg viewBox="0 0 320 200" className="h-full w-full">
    <path d="M160 52 a12 12 0 1 1 12 12 c-6 0-12 4-12 10 M160 74 L92 118 a6 6 0 0 0 4 11 H224 a6 6 0 0 0 4-11 Z"
      fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M108 129 L118 160 H202 L212 129" fill={W3} stroke={W2} strokeWidth="3" strokeLinejoin="round" />
    <g transform="rotate(14 248 70)">
      <rect x="222" y="52" width="54" height="34" rx="6" fill={W} />
      <circle cx="232" cy="69" r="4" fill="#3b6df0" />
      <rect x="242" y="63" width="26" height="5" rx="2.5" fill="#3b6df0" />
      <rect x="242" y="72" width="16" height="5" rx="2.5" fill="#8fa8f7" />
    </g>
    <rect x="40" y="70" width="42" height="56" rx="8" fill={W3} stroke={W} strokeWidth="3" />
    <path d="M50 70 v-8 a11 11 0 0 1 22 0 v8" fill="none" stroke={W} strokeWidth="3" />
  </svg>
);

const Database = () => (
  <svg viewBox="0 0 320 200" className="h-full w-full">
    <g fill={W3} stroke={W} strokeWidth="3">
      <path d="M58 62 v76 c0 9 18 16 40 16 s40-7 40-16 V62" />
      <ellipse cx="98" cy="62" rx="40" ry="15" fill={W} />
      <path d="M58 100 c0 9 18 16 40 16 s40-7 40-16" fill="none" />
    </g>
    <rect x="166" y="48" width="112" height="104" rx="12" fill={W3} stroke={W2} strokeWidth="2" />
    {[[182, 112], [202, 92], [222, 102], [242, 72]].map(([x, y]) => (
      <rect key={x} x={x} y={y} width="14" height={140 - y} rx="3" fill={W} />
    ))}
    <polyline points="186,100 206,82 226,90 250,62" fill="none" stroke={W2} strokeWidth="3" strokeLinecap="round" />
    <circle cx="262" cy="62" r="7" fill="#ffd166" />
  </svg>
);

const Auction = () => (
  <svg viewBox="0 0 320 200" className="h-full w-full">
    <g transform="rotate(-35 150 90)">
      <rect x="112" y="64" width="80" height="34" rx="8" fill={W} />
      <rect x="146" y="98" width="12" height="70" rx="6" fill={W2} />
    </g>
    <rect x="72" y="150" width="96" height="14" rx="7" fill={W} />
    {[[208, 52, "$ 120"], [222, 92, "$ 145"], [236, 132, "$ 180"]].map(([x, y, t], i) => (
      <g key={t}>
        <rect x={x} y={y} width="74" height="28" rx="14" fill={i === 2 ? W : W3} stroke={W} strokeWidth="2" />
        <text x={x + 37} y={y + 18.5} textAnchor="middle" fontSize="12" fontWeight="700"
          fill={i === 2 ? "#4a38d6" : W} fontFamily="DM Sans, sans-serif">{t}</text>
      </g>
    ))}
  </svg>
);

const AlertAid = () => (
  <svg viewBox="0 0 320 200" className="h-full w-full">
    <circle cx="160" cy="96" r="78" fill="none" stroke={W3} strokeWidth="2" />
    <circle cx="160" cy="96" r="54" fill="none" stroke={W2} strokeWidth="2" />
    <rect x="128" y="30" width="64" height="132" rx="14" fill={W3} stroke={W} strokeWidth="3" />
    <rect x="150" y="38" width="20" height="4" rx="2" fill={W2} />
    <path d="M160 64 c-14 0-24 10-24 23 0 17 24 39 24 39 s24-22 24-39 c0-13-10-23-24-23 z" fill={W} />
    <path d="M160 74 l11 20 h-22 z" fill="#e5484d" />
    <rect x="159" y="80" width="2.4" height="8" rx="1" fill={W} />
    <circle cx="160.2" cy="91" r="1.4" fill={W} />
    <rect x="140" y="136" width="40" height="8" rx="4" fill={W2} />
  </svg>
);

const Maze = () => {
  // 7×5 maze grid with a highlighted shortest path
  const walls = [
    "M40 30 H280 M40 170 H280 M40 30 V150 M280 50 V170",
    "M74 30 V90 M108 70 V150 M142 30 V70 M142 110 V170 M176 70 V130 M210 30 V90 M210 130 V170 M244 70 V150",
    "M74 130 H108 M142 110 H176 M210 90 H244",
  ];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      {walls.map((d) => (
        <path key={d} d={d} stroke={W2} strokeWidth="4" strokeLinecap="round" fill="none" />
      ))}
      <polyline points="57,160 57,110 91,110 91,50 125,50 125,90 159,90 159,50 193,50 193,110 227,110 227,160 262,160 262,40"
        fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 10" />
      <circle cx="57" cy="160" r="8" fill="#ffd166" />
      <circle cx="262" cy="40" r="8" fill={W} />
    </svg>
  );
};

const illustrations = {
  microservices: Microservices,
  clothing: Clothing,
  database: Database,
  auction: Auction,
  alert: AlertAid,
  maze: Maze,
};

const gradients = {
  microservices: "from-[#1f4fd8] to-[#6c4cf0]",
  clothing: "from-[#7a3fe0] to-[#c04ad8]",
  database: "from-[#0f7fb3] to-[#2f5fe0]",
  auction: "from-[#3b3fd8] to-[#8a4cf0]",
  alert: "from-[#d6455b] to-[#7a3fe0]",
  maze: "from-[#0e9488] to-[#2563eb]",
};

export const ProjectArt = ({ project, className = "" }) => {
  const { art, image, imageFit = "cover", title } = project;
  const frame = `relative aspect-[16/10] w-full overflow-hidden ${className}`;

  if (image) {
    return imageFit === "contain" ? (
      <div className={`${frame} grid place-items-center bg-white`}>
        <img src={image} alt={title} className="max-h-[72%] max-w-[78%] object-contain" />
      </div>
    ) : (
      <div className={frame}>
        <img src={image} alt={title} className="h-full w-full object-cover object-top" />
      </div>
    );
  }

  const Art = illustrations[art];
  return (
    <div className={`${frame} bg-gradient-to-br ${gradients[art]}`}>
      <div className="absolute inset-0 p-6">
        <Art />
      </div>
    </div>
  );
};
