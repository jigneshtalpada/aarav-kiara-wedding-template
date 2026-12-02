export function SacredLotusMotif({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Central sacred lotus & Ganesha-inspired crown */}
      <path
        d="M60 10C65 20 68 29 60 40C52 29 55 20 60 10Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M60 40C49 35 42 26 43 17C51 20 57 29 60 40Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M60 40C71 35 78 26 77 17C69 20 63 29 60 40Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M60 42C44 42 32 34 27 25C37 25 49 31 60 42Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M60 42C76 42 88 34 93 25C83 25 71 31 60 42Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Symmetrical paisley / kalash base curve */}
      <path
        d="M22 49C36 49 47 45 60 45C73 45 84 49 98 49"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M44 55C50 58 55 59 60 59C65 59 70 58 76 55"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="60" cy="6" r="1.6" fill="currentColor" />
      <circle cx="15" cy="49" r="1.3" fill="currentColor" />
      <circle cx="105" cy="49" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function BotanicalSprig({ className = '' }) {
  return (
    <svg
      viewBox="0 0 140 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 48C38 42 74 28 128 14"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M36 41C32 31 37 21 46 18C49 27 45 36 36 41Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M58 34C64 43 74 47 82 43C79 34 69 31 58 34Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M78 27C74 17 79 9 88 7C91 16 86 24 78 27Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M99 22C105 29 114 31 120 27C116 19 107 18 99 22Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="131" cy="13" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function CrestMonogram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="44"
        cy="44"
        r="39"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <circle
        cx="44"
        cy="44"
        r="34"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeDasharray="2 3"
        strokeOpacity="0.55"
      />
      <text
        x="44"
        y="49"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '20px',
          letterSpacing: '0.12em',
          fontWeight: 500,
        }}
      >
        A&amp;K
      </text>
    </svg>
  );
}

export function OrnamentalRule({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="10"
        x2="104"
        y2="10"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
      <path
        d="M120 4L126 10L120 16L114 10L120 4Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="120" cy="10" r="1.6" fill="currentColor" />
      <line
        x1="136"
        y1="10"
        x2="240"
        y2="10"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
    </svg>
  );
}
