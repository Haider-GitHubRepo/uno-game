import type { CSSProperties } from 'react';

type UnoColor = 'red' | 'yellow' | 'blue' | 'green' | 'black';

type NumberCardProps = {
  variant: 'number';
  color: Exclude<UnoColor, 'black'>;
  number: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  className?: string;
  style?: CSSProperties;
};

type ActionCardProps = {
  variant: 'reverse' | 'skip' | 'drawTwo';
  color: Exclude<UnoColor, 'black'>;
  className?: string;
  style?: CSSProperties;
};

type WildCardProps = {
  variant: 'wild' | 'wildDrawFour';
  color?: 'black';
  className?: string;
  style?: CSSProperties;
};

export type UNOCardProps = NumberCardProps | ActionCardProps | WildCardProps;

const colorPalette: Record<UnoColor, { start: string; end: string; accent: string; text: string }> =
  {
    red: { start: '#f87171', end: '#ef4444', accent: '#fca5a5', text: '#ffffff' },
    yellow: { start: '#fde68a', end: '#f59e0b', accent: '#fde68a', text: '#0f172a' },
    blue: { start: '#60a5fa', end: '#3b82f6', accent: '#93c5fd', text: '#ffffff' },
    green: { start: '#34d399', end: '#22c55e', accent: '#86efac', text: '#0f172a' },
    black: { start: '#111827', end: '#0f172a', accent: '#94a3b8', text: '#f8fafc' },
  };

const actionLabels: Record<Exclude<UNOCardProps['variant'], 'number' | 'wild'>, string> = {
  reverse: 'REVERSE',
  skip: 'SKIP',
  drawTwo: '+2',
  wildDrawFour: '+4',
};

const getCornerText = (props: UNOCardProps) => {
  if (props.variant === 'number') {
    return String(props.number);
  }

  if (props.variant === 'wild') {
    return 'WILD';
  }

  if (props.variant === 'wildDrawFour') {
    return '+4';
  }

  return actionLabels[props.variant];
};

const getCenterText = (props: UNOCardProps) => {
  if (props.variant === 'number') {
    return String(props.number);
  }

  if (props.variant === 'wild') {
    return 'WILD';
  }

  if (props.variant === 'wildDrawFour') {
    return '+4';
  }

  return actionLabels[props.variant];
};

export default function UNOCard(props: UNOCardProps) {
  const { variant, color = 'black', className = '', style } = props;
  const cardColor = variant === 'wild' || variant === 'wildDrawFour' ? 'black' : color;
  const palette = colorPalette[cardColor];
  const cornerText = getCornerText(props);
  const centerText = getCenterText(props);
  const label = variant === 'wild' ? 'WILD' : variant === 'wildDrawFour' ? '+4' : centerText;
  const id = `uno-card-${variant}-${cardColor}`;

  return (
    <div
      className={`uno-card group relative inline-block overflow-hidden rounded-[28px] border border-white/10 bg-slate-950 shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow ${className}`}
      style={{ width: '100%', maxWidth: 260, ...style }}
      role="img"
      aria-label={`UNO card ${variant} ${cardColor}`}
    >
      <svg viewBox="0 0 180 260" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.start} />
            <stop offset="100%" stopColor={palette.end} />
          </linearGradient>
          <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="20"
              stdDeviation="18"
              floodColor={palette.accent}
              floodOpacity="0.18"
            />
          </filter>
        </defs>

        <rect x="10" y="10" width="160" height="240" rx="28" fill={`url(#${id}-bg)`} />
        <rect
          x="14"
          y="14"
          width="152"
          height="232"
          rx="24"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
        />

        <g filter={`url(#${id}-glow)`}>
          <circle cx="90" cy="90" r="38" fill="rgba(255,255,255,0.15)" />
        </g>

        {variant === 'wild' ? (
          <g>
            <circle
              cx="90"
              cy="90"
              r="40"
              fill="transparent"
              stroke="white"
              strokeWidth="3"
              opacity="0.24"
            />
            <path d="M50 90 A40 40 0 0 1 130 90" stroke="#ef4444" strokeWidth="12" fill="none" />
            <path d="M57 76 A40 40 0 0 1 100 122" stroke="#facc15" strokeWidth="12" fill="none" />
            <path d="M122 76 A40 40 0 0 0 90 126" stroke="#22c55e" strokeWidth="12" fill="none" />
            <path d="M90 50 A40 40 0 0 0 43 90" stroke="#3b82f6" strokeWidth="12" fill="none" />
          </g>
        ) : null}

        <text
          x="26"
          y="42"
          fill={palette.text}
          fontSize="18"
          fontWeight="700"
          letterSpacing="0.08em"
        >
          {cornerText}
        </text>
        <text
          x="155"
          y="242"
          fill={palette.text}
          fontSize="18"
          fontWeight="700"
          letterSpacing="0.08em"
          textAnchor="end"
        >
          {cornerText}
        </text>

        {variant === 'number' ? (
          <text
            x="90"
            y="156"
            fill={palette.text}
            fontSize="110"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {centerText}
          </text>
        ) : (
          <g>
            <rect x="28" y="88" width="124" height="82" rx="20" fill="rgba(255,255,255,0.16)" />
            <text
              x="90"
              y="132"
              fill={palette.text}
              fontSize="32"
              fontWeight="800"
              letterSpacing="0.06em"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {label}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
