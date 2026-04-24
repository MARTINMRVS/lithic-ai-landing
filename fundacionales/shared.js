// Shared tokens and helpers for Lithic AI fundacionales
// All style objects are prefixed `lt` to avoid name collisions.

const LT_DARK = {
  bg: '#0a0a0b',
  surface: '#121214',
  surfaceHi: '#17171a',
  line: '#26262b',
  lineHi: '#35353c',
  text: '#e8e6e1',
  textDim: '#a6a29a',
  textMute: '#6b6860',
  bronze: '#c8956c',
  bronzeHi: '#d9a684',
  bronzeSoft: 'rgba(200, 149, 108, 0.12)',
  green: '#8fbf7f',
  red: '#d97c7c',
};

const LT_LIGHT = {
  bg: '#fafaf8',
  surface: '#f2f1ec',
  surfaceHi: '#e9e7e0',
  line: '#d9d6cd',
  lineHi: '#c4c0b4',
  text: '#1a1a1c',
  textDim: '#4a4842',
  textMute: '#7a7770',
};

// --- Tiny wordmark used across artboards for consistency -------
const LtWordmark = ({ font = 'Fraunces', size = 22, color = '#e8e6e1', accent = '#c8956c', weight = 400 }) => (
  <span style={{
    fontFamily: `'${font}', serif`,
    fontSize: size,
    fontWeight: weight,
    letterSpacing: '-0.01em',
    color,
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: size * 0.28,
    lineHeight: 1,
  }}>
    <span>Lithic</span>
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: size * 0.42,
      letterSpacing: '0.18em',
      color: accent,
      textTransform: 'uppercase',
      fontWeight: 500,
      transform: 'translateY(-0.15em)',
    }}>AI</span>
  </span>
);

// --- Label eyebrow ---------------------------------------------
const LtEyebrow = ({ children, color = LT_DARK.bronze, size = 11, style }) => (
  <div style={{
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: size,
    letterSpacing: '0.24em',
    textTransform: 'uppercase',
    color,
    ...style,
  }}>{children}</div>
);

// --- Section heading inside an artboard ------------------------
const LtArtboardHead = ({ eyebrow, title, lead, tokens = LT_DARK }) => (
  <div style={{ marginBottom: 40 }}>
    <LtEyebrow>{eyebrow}</LtEyebrow>
    <h2 style={{
      fontFamily: "'Fraunces', serif",
      fontWeight: 300,
      fontSize: 54,
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
      margin: '18px 0 0',
      color: tokens.text,
    }}>{title}</h2>
    {lead && <p style={{
      fontFamily: "'Inter', sans-serif",
      fontSize: 15,
      lineHeight: 1.6,
      color: tokens.textDim,
      maxWidth: 640,
      margin: '16px 0 0',
    }}>{lead}</p>}
  </div>
);

// --- Divider ---------------------------------------------------
const LtDivider = ({ tokens = LT_DARK, style }) => (
  <div style={{ height: 1, background: tokens.line, width: '100%', ...style }} />
);

// --- Artboard frame wrapper with dark bg -----------------------
const LtFrame = ({ children, bg = LT_DARK.bg, padding = '64px 72px', style }) => (
  <div style={{
    background: bg,
    color: LT_DARK.text,
    minHeight: '100%',
    width: '100%',
    padding,
    fontFamily: "'Inter', sans-serif",
    ...style,
  }}>{children}</div>
);

Object.assign(window, {
  LT_DARK, LT_LIGHT,
  LtWordmark, LtEyebrow, LtArtboardHead, LtDivider, LtFrame,
});
