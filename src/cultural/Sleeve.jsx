const ink = '#141c25',
  cream = '#ffefbe',
  orange = '#ff731b',
  red = '#cc2432';
const colours = {
  rhythm: ['#ffc632', '#e74821'],
  gesture: ['#68cec1', '#22447c'],
  voice: ['#f2819a', '#b02442'],
  dance: ['#6264bb', '#f293aa'],
  frame: ['#fea541', '#ce3023'],
  video: ['#5aaac3', '#21475a'],
  film: ['#e64a39', '#741936'],
  clue: ['#b2bd57', '#116854'],
  challenge: ['#ef7190', '#901340'],
  bracket: ['#5790cf', '#182756'],
  speed: ['#ffb52b', '#cc2633'],
  versus: ['#f66047', '#893449'],
  auction: ['#8bc38c', '#196253'],
  cricket: ['#61c6dc', '#204b99'],
};
const copies = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));

function Tiger() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(0,-8)">
      <path
        d="M-125 14C-134 -174 134 -174 125 14"
        fill="none"
        stroke={ink}
        strokeWidth="25"
      />
      <path
        d="M-131 -3C-127 -168 127 -168 131 -3"
        fill="none"
        stroke={cream}
        strokeWidth="4"
      />
      <path
        fill={orange}
        stroke={ink}
        strokeWidth="6"
        d="M0 -92Q91 -93 99 -17L111 38 66 98 0 119 -66 98 -111 38 -99 -17Q-91 -93 0 -92Z"
      />
      <path d="M0 112C-47 112 -50 52 -47 33H47C50 52 47 112 0 112" fill={ink} />
      <path
        d="M-30 79Q-17 65 0 77Q17 65 30 79Q23 103 0 102Q-23 103 -30 79"
        fill={red}
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path
            fill={orange}
            stroke={ink}
            strokeWidth="6"
            d="M40 -82Q78 -127 98 -98Q118 -72 85 -43Z"
          />
          <path d="M58 -80Q103 -118 88 -59Z" />
          <path fill={cream} d="M89 -88Q90 -74 83 -72L69 -82Z" />
          <g transform="rotate(-10 113 3)">
            <rect
              x="108"
              y="-39"
              width="34"
              height="86"
              rx="16"
              fill={red}
              stroke={ink}
              strokeWidth="6"
            />
            <path
              d="M133 -25V30M127 -23V29M121 -23V30"
              stroke={ink}
              strokeWidth="3"
            />
            <rect x="92" y="-48" width="26" height="106" rx="13" />
            <path d="M110 -39V46" stroke={cream} strokeWidth="3" />
          </g>
          <path
            d="M89 -25L107 19 94 12 112 51 96 40 103 72 85 60 88 85 70 77 67 101 44 90 20 118 37 65 59 16Z"
            fill={cream}
            stroke={ink}
            strokeWidth="5"
          />
          <path d="M22 -88L72 -68 24 -76 12 -61 51 -58 19 -51 9 -43 35 -42 7 -33 0 -22 0 -92Z" />
          <path d="M84 -58L49 -51 84 -48 58 -37 91 -38 77 -24 95 -20 98 -39Z" />
          <path
            fill={cream}
            d="M17 -12Q53 -49 84 -27L54 -25 85 -18 66 -4 77 8Q66 23 49 15L35 6 18 27Z"
          />
          <path d="M12 -12L47 -25 28 -12Q57 -16 82 -14L62 -4Q53 13 30 6L15 14Z" />
          <path d="M24 -7L61 -10Q41 10 24 -7" fill="#ffd546" />
          <circle cx="43" cy="-6" r="6" />
          <circle cx="45" cy="-8" r="1.7" fill={cream} />
          <path d="M94 -8L55 19 97 4 77 22 101 26 69 32 93 51 60 42 76 71 50 52 51 81 34 62 33 20 53 22 80 -3Z" />
          <path
            d="M11 20Q33 4 52 23Q70 28 65 46Q59 62 36 57Q17 56 0 41V26Z"
            fill={cream}
            stroke={ink}
            strokeWidth="4"
          />
          <path
            d="M27 53L41 54Q40 76 26 87L30 69Z"
            fill={cream}
            stroke={ink}
            strokeWidth="2"
          />
          <path d="M7 50L18 55 15 64Z" fill={cream} />
          <path
            d="M47 34Q71 23 96 34M49 40Q74 38 96 49M48 46Q72 48 88 63"
            fill="none"
            stroke={ink}
            strokeWidth="2.5"
          />
          {copies(6, (i) => (
            <circle
              key={i}
              cx={21 + (i % 3) * 9}
              cy={31 + Math.floor(i / 3) * 8 + (i % 3) * 2}
              r="2.1"
            />
          ))}
          <path d="M-1 41L-1 18 24 17Q25 25 -1 41" />
          <path fill={red} d="M0 19L19 20 0 26Z" />
          <path d="M-1 113L25 103 49 94 33 116 25 114 12 128 11 122 0 130Z" />
        </g>
      ))}
    </g>
  );
}

function Illustration({ art }) {
  const white = { stroke: cream, strokeWidth: 5, strokeLinejoin: 'round' };
  switch (art) {
    case 'rhythm':
      return <Tiger />;
    case 'gesture':
      return (
        <g {...white}>
          {copies(13, (i) => (
            <g key={i} transform={`translate(0 82) rotate(${(i - 6) * 14})`}>
              <path d="M0 0Q-53 -198 0 -213Q53 -198 0 0Z" fill="#155d5b" />
              <ellipse cy="-174" rx="18" ry="28" fill="#ffb936" />
              <ellipse cy="-170" rx="9" ry="16" />
            </g>
          ))}
          <path
            d="M-56 113Q-138 66 -47 10Q16 -22 -6 -55Q-23 -82 -1 -94Q22 -111 40 -87L67 -77 40 -74Q24 -68 35 -27Q104 85 -56 113Z"
            fill="#253e87"
          />
          <circle cx="16" cy="-85" r="3" />
          <path
            d="M-57 99Q-54 37 24 31Q12 94 -57 99ZM0 -96L-23 -121M5 -96L4 -127M12 -96L27 -123"
            fill="#2caca6"
          />
        </g>
      );
    case 'voice':
      return (
        <g {...white} transform="rotate(22)">
          <rect x="-61" y="-129" width="122" height="173" rx="54" />
          {copies(5, (i) => (
            <path
              key={i}
              strokeWidth="9"
              d={`M-50 ${i * 20 - 88}h39m22 0h39`}
            />
          ))}
          <path
            fill="none"
            strokeWidth="16"
            d="M-80 -50V-8A80 80 0 0 0 80 -8V-50M0 72V128"
          />
          <circle cy="18" r="8" fill={red} />
        </g>
      );
    case 'dance':
      return (
        <g transform="rotate(-18)" {...white}>
          <circle r="112" />
          {copies(5, (i) => (
            <g key={i} fill="none">
              <ellipse rx={20 + i * 20} ry="112" />
              <path
                d={`M${-(100 - Math.abs(i - 2) * 10)} ${i * 40 - 80}q90 32 ${200 - Math.abs(i - 2) * 20} 0`}
              />
            </g>
          ))}
          <path
            d="M54 -124L65 -74 110 -63 65 -53 54 0 44 -53 0 -63 44 -74Z"
            fill={cream}
          />
        </g>
      );
    case 'frame':
      return (
        <g transform="rotate(-14)" {...white}>
          <path d="M-125 -64H-72L-57 -90H18L35 -64H126V85H-125Z" />
          <path d="M-124 -34H125M-124 63H125M66 -48H104" />
          <circle r="76" cy="11" />
          <circle r="60" cy="11" fill={orange} />
          <circle r="47" cy="11" />
          <circle r="12" cx="12" cy="-3" fill={cream} />
        </g>
      );
    case 'video':
      return (
        <g {...white} transform="rotate(-12)">
          <path d="M-122 -16H42V85H-122ZM52 7L124 -28V94L52 61Z" />
          {[-80, 12].map((x) => (
            <g key={x}>
              <circle r="45" cx={x} cy="-66" />
              <circle r="13" cx={x} cy="-66" fill={orange} />
            </g>
          ))}
          <path d="M-93 12H10M-93 27H-52" />
        </g>
      );
    case 'film':
      return (
        <g {...white} transform="rotate(-8)">
          <path d="M-119 -41H119V106H-119Z" />
          <path d="M-116 -9H117M-88 33H86M-88 66H30" />
          {copies(5, (i) => (
            <path key={i} d={`M${i * 46 - 116} -10l28 -30`} />
          ))}
          <g transform="translate(-119 -42) rotate(-17)">
            <rect y="-34" width="238" height="34" />
            {copies(5, (i) => (
              <path key={i} d={`M${i * 46 + 5} -30l28 28`} />
            ))}
          </g>
        </g>
      );
    case 'clue':
      return (
        <g {...white} transform="rotate(12)">
          <path d="M-106 -52L0 -128 106 -52 0 114Z" />
          <path d="M-106 -52H106M0 -128L-44 -52 0 114 44 -52Z" fill="#00a674" />
        </g>
      );
    case 'challenge':
      return (
        <g {...white} strokeWidth="10">
          <circle cy="-56" r="60" />
          <path d="M-128 98L-65 -11 -5 98Z" />
          <rect x="15" y="9" width="94" height="94" />
        </g>
      );
    case 'bracket':
      return (
        <g {...white} transform="rotate(-14)">
          <path d="M-71 -74Q-117 -77 -134 52T-53 47H53Q151 168 134 52T71 -74Z" />
          <path d="M-94 -11H-38M-66 -39V17" strokeWidth="16" />
          <circle cx="55" r="12" fill={red} />
          <circle cx="88" cy="-27" r="12" fill={orange} />
        </g>
      );
    case 'speed':
      return (
        <g {...white}>
          <path d="M4 119Q-117 105 -82 -58Q-56 13 -44 -28L-12 -134Q47 -90 44 -14L76 -51Q139 84 4 119Z" />
          <path d="M0 110Q-56 92 0 -18Q72 97 0 110" fill={orange} />
        </g>
      );
    case 'versus':
      return (
        <g {...white}>
          <path d="M-37 -119H97L19 -21H87L-78 129 -27 21H-95Z" />
          <path d="M-5 -96L-47 0H6L-23 51 43 -9H-15L51 -96Z" fill={cream} />
        </g>
      );
    case 'auction':
      return (
        <g {...white} transform="rotate(36)">
          <rect x="-14" y="-30" width="28" height="172" rx="9" />
          <rect x="-88" y="-101" width="176" height="75" />
          {[-91, 65].map((x) => (
            <rect key={x} x={x} y="-112" width="26" height="96" fill={orange} />
          ))}
        </g>
      );
    case 'cricket':
      return (
        <g {...white} transform="rotate(37)">
          <path d="M-13 -138H13V-60L36 -44V117Q0 133 -36 117V-44L-13 -60Z" />
          <path d="M-26 -43L0 -14 26 -43V6L0 30 -26 6Z" fill={orange} />
          <circle cx="90" cy="20" r="38" fill={red} />
          <path d="M59 -2Q94 22 125 12M53 12Q79 35 124 23" fill="none" />
        </g>
      );
  }
}

export function Sleeve({ event, art, number }) {
  const [base, shade] = colours[art];
  const title = event.title.replace(/ (Competition|Tournament)$/, '');
  return (
    <svg
      viewBox="0 0 400 400"
      className="lp-cover"
      aria-hidden="true"
      fill={ink}
    >
      <rect width="400" height="400" fill={base} />
      <g transform="translate(200 195)">
        {copies(34, (i) => (
          <path
            key={i}
            transform={`rotate(${(i * 360) / 34})`}
            d="M0 0L0 -320H29Z"
            fill={shade}
            opacity=".54"
          />
        ))}
        <circle r="145" fill={shade} stroke={ink} strokeWidth="4" />
        <circle
          r="139"
          fill="none"
          stroke={cream}
          strokeWidth="3"
          strokeDasharray="2 5"
        />
        <Illustration art={art} />
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s},1)`}>
            <path
              d="M110 -91L136 -154 166 -129 137 -107 148 -95 121 -72 124 -91Z"
              fill={cream}
              stroke={ink}
              strokeWidth="3"
            />
            <path
              d="M154 18L161 52 181 58 161 65 154 96 148 65 124 58 148 52Z"
              fill={cream}
              stroke={ink}
              strokeWidth="3"
            />
          </g>
        ))}
      </g>
      <path d="M0 0H400V35H0ZM0 313L400 294V400H0Z" fill={ink} />
      <path d="M0 315L400 296M0 388L400 369" stroke={base} strokeWidth="3" />
      <g fill={cream} textAnchor="middle">
        <text x="200" y="24" fontFamily="mono" fontSize="15" letterSpacing="1">
          ★　 PAATA RECORDS　 ★
        </text>
        <text x="34" y="24" fontFamily="mono" fontSize="14">
          VJIT
        </text>
        <text x="365" y="24" fontFamily="mono" fontSize="14">
          № {number}
        </text>
        <text
          transform="translate(200 365) skewY(-2.8)"
          fontFamily="Anton"
          fontSize="53"
          textLength={Math.min(353, title.length * 31)}
          lengthAdjust="spacingAndGlyphs"
        >
          {title.toUpperCase()}
        </text>
      </g>
      <rect
        x="7"
        y="7"
        width="386"
        height="386"
        fill="none"
        stroke={cream}
        strokeWidth="2"
      />
    </svg>
  );
}
