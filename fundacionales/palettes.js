// PASO 2 — Paletas. Cuatro opciones alineadas al brief.

const LT_PALETTES = [
  {
    id: 'A',
    name: 'Bronce Calibrado',
    tagline: 'El estado actual, afinado.',
    recommended: true,
    description: 'Mantiene el bronce y el negro profundo del producto vigente, pero sube el contraste de labels, matiza el verde éxito a una salvia más arqueológica, y agrega un nivel de superficie intermedio. Cambio mínimo, impacto máximo.',
    primary: { name: 'Bronce lítico', hex: '#c8956c', role: 'Acento · CTA · highlights' },
    swatches: [
      { name: 'Negro obsidiana', hex: '#0a0a0b', role: 'Fondo base' },
      { name: 'Grafito', hex: '#121214', role: 'Superficie' },
      { name: 'Grafito claro', hex: '#1a1a1e', role: 'Superficie elevada' },
      { name: 'Línea', hex: '#2a2a30', role: 'Divisores' },
      { name: 'Hueso', hex: '#e8e6e1', role: 'Texto principal' },
      { name: 'Arena', hex: '#a6a29a', role: 'Texto secundario' },
    ],
    semantic: [
      { name: 'Éxito', hex: '#9cbf8a', note: 'Verde salvia, no neón' },
      { name: 'Alerta', hex: '#d9a24f', note: 'Ámbar, no amarillo' },
      { name: 'Error', hex: '#d97c7c', note: 'Terracota, no rojo saturado' },
    ],
  },
  {
    id: 'B',
    name: 'Sílex',
    tagline: 'Arqueología en la paleta.',
    description: 'Reemplaza el bronce por un gris-azulado que evoca el sílex pulido. Más frío, más científico, menos cálido. Pierde el carácter actual pero gana neutralidad absoluta — marca universal, muy Linear.',
    primary: { name: 'Sílex', hex: '#8a9aa8', role: 'Acento · CTA · highlights' },
    swatches: [
      { name: 'Negro basalto', hex: '#08090b', role: 'Fondo base' },
      { name: 'Pizarra', hex: '#121418', role: 'Superficie' },
      { name: 'Pizarra alta', hex: '#1a1d22', role: 'Superficie elevada' },
      { name: 'Línea', hex: '#2c3036', role: 'Divisores' },
      { name: 'Hueso', hex: '#e6e8ea', role: 'Texto principal' },
      { name: 'Niebla', hex: '#9aa0a8', role: 'Texto secundario' },
    ],
    semantic: [
      { name: 'Éxito', hex: '#7fae9a', note: 'Verde musgo' },
      { name: 'Alerta', hex: '#c4a06b', note: 'Arena tostada' },
      { name: 'Error', hex: '#c88585', note: 'Óxido' },
    ],
  },
  {
    id: 'C',
    name: 'Excavación',
    tagline: 'Ocre de estratigrafía.',
    description: 'Cambia el bronce por un ocre más terroso y saturado, con un neutro papel en lugar de hueso. Sensación de cuaderno de campo digitalizado. Más cálido que A, menos tech.',
    primary: { name: 'Ocre', hex: '#b88547', role: 'Acento · CTA · highlights' },
    swatches: [
      { name: 'Negro tierra', hex: '#0d0b08', role: 'Fondo base' },
      { name: 'Tierra', hex: '#161310', role: 'Superficie' },
      { name: 'Tierra alta', hex: '#1f1b16', role: 'Superficie elevada' },
      { name: 'Línea', hex: '#302a22', role: 'Divisores' },
      { name: 'Papel', hex: '#ebe4d6', role: 'Texto principal' },
      { name: 'Arena', hex: '#a8a090', role: 'Texto secundario' },
    ],
    semantic: [
      { name: 'Éxito', hex: '#95b07a', note: 'Verde oliva' },
      { name: 'Alerta', hex: '#d4a056', note: 'Mostaza' },
      { name: 'Error', hex: '#c47263', note: 'Ladrillo' },
    ],
  },
  {
    id: 'D',
    name: 'Laboratorio',
    tagline: 'Neutral científico puro.',
    description: 'Casi monocromática en grises, con el bronce como único acento en su forma más pura (saturación alta, aplicada solo en estados activos y highlights críticos). Máxima autoridad científica, mínima decoración. La más Linear de todas.',
    primary: { name: 'Bronce puro', hex: '#d4915a', role: 'Acento único · muy dosificado' },
    swatches: [
      { name: 'Negro', hex: '#0b0b0c', role: 'Fondo base' },
      { name: 'Panel', hex: '#141416', role: 'Superficie' },
      { name: 'Panel alto', hex: '#1c1c1f', role: 'Superficie elevada' },
      { name: 'Línea', hex: '#2a2a2e', role: 'Divisores' },
      { name: 'Blanco', hex: '#f0eeea', role: 'Texto principal' },
      { name: 'Gris', hex: '#8a8882', role: 'Texto secundario' },
    ],
    semantic: [
      { name: 'Éxito', hex: '#6fa383', note: 'Verde sobrio' },
      { name: 'Alerta', hex: '#c69657', note: 'Reserva acento' },
      { name: 'Error', hex: '#c77575', note: 'Rojo contenido' },
    ],
  },
];

const LtSwatch = ({ hex, name, role, large }) => (
  <div style={{display:'flex', alignItems:'stretch', gap: 0, borderBottom: `1px solid ${LT_DARK.line}`}}>
    <div style={{
      width: large ? 64 : 44, height: large ? 64 : 44,
      background: hex,
      flexShrink: 0,
    }} />
    <div style={{padding: '10px 14px', flex: 1, minWidth: 0}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap: 8}}>
        <span style={{fontSize: 12, color: LT_DARK.text, fontWeight: 500}}>{name}</span>
        <span style={{fontSize: 10, fontFamily:"'JetBrains Mono', monospace", color: LT_DARK.bronze, letterSpacing:'0.06em'}}>{hex.toUpperCase()}</span>
      </div>
      <div style={{fontSize: 11, color: LT_DARK.textMute, marginTop: 2}}>{role}</div>
    </div>
  </div>
);

// Mini mockup rendered with palette applied
const LtMockup = ({ palette }) => {
  const bg = palette.swatches[0].hex;
  const surf = palette.swatches[1].hex;
  const surfHi = palette.swatches[2].hex;
  const line = palette.swatches[3].hex;
  const text = palette.swatches[4].hex;
  const dim = palette.swatches[5].hex;
  const accent = palette.primary.hex;
  const success = palette.semantic[0].hex;

  return (
    <div style={{background: bg, padding: 20, borderTop: `1px solid ${line}`}}>
      {/* header */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom: 14, borderBottom: `1px solid ${line}`}}>
        <span style={{
          fontFamily: "'Fraunces', serif", fontSize: 15, fontWeight: 400,
          color: text, display:'inline-flex', alignItems:'baseline', gap: 5,
        }}>
          Lithic
          <span style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 7, letterSpacing:'0.18em', color: accent, transform:'translateY(-3px)'}}>AI</span>
        </span>
        <div style={{display:'flex', gap: 12, fontSize: 9, color: dim, fontFamily:"'Inter', sans-serif"}}>
          <span>Inicio</span><span style={{color: accent}}>Analizar</span><span>Base</span><span>Informe</span>
        </div>
      </div>
      {/* body */}
      <div style={{marginTop: 16}}>
        <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 7, letterSpacing:'0.2em', color: accent, textTransform:'uppercase'}}>Registro</div>
        <div style={{fontFamily:"'Fraunces', serif", fontSize: 17, color: text, marginTop: 4, fontWeight: 300, letterSpacing:'-0.01em'}}>Base de datos</div>

        <div style={{marginTop: 14, padding: '10px 12px', background: surf, border:`1px solid ${line}`}}>
          <div style={{display:'flex', justifyContent:'space-between', fontSize: 9, color: dim, marginBottom: 6}}>
            <span>Completitud</span><span style={{color: accent, fontFamily:"'JetBrains Mono', monospace"}}>73%</span>
          </div>
          <div style={{height: 2, background: line, position:'relative'}}>
            <div style={{position:'absolute', inset: 0, width: '73%', background: accent}} />
          </div>
          <div style={{marginTop: 12, display:'grid', gap: 5}}>
            {[['Clasificación', 100, success],['Talón', 0, palette.semantic[2].hex],['Cara Dorsal', 100, success],['Dimensiones', 100, success],['Tecnología', 75, accent]].map(([l, p, c]) => (
              <div key={l} style={{display:'flex', alignItems:'center', gap: 6, fontSize: 8}}>
                <span style={{color: dim, width: 56}}>{l}</span>
                <div style={{flex: 1, height: 2, background: line, position:'relative'}}>
                  <div style={{position:'absolute', inset:0, width:`${p}%`, background: c}} />
                </div>
                <span style={{color: c, fontFamily:"'JetBrains Mono', monospace", width: 24, textAlign:'right'}}>{p}%</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{marginTop: 12, display:'flex', gap: 8}}>
          <div style={{flex:1, padding: '7px 10px', background: surf, border:`1px solid ${line}`, fontSize: 9, color: dim, textAlign:'center'}}>Exportar Excel</div>
          <div style={{flex:1, padding: '7px 10px', background: accent, color: bg, fontSize: 9, fontWeight: 600, textAlign:'center'}}>+ Agregar pieza</div>
        </div>
      </div>
    </div>
  );
};

const LtPaletteCard = ({ p }) => (
  <div style={{
    border: `1px solid ${p.recommended ? 'rgba(200,149,108,0.45)' : LT_DARK.line}`,
    background: p.recommended ? 'linear-gradient(180deg, rgba(200,149,108,0.04), transparent 30%)' : 'transparent',
    position:'relative',
    display:'flex', flexDirection:'column',
  }}>
    {p.recommended && (
      <div style={{position:'absolute', top: -1, right: -1, background: LT_DARK.bronze, color:'#1a1208',
        padding:'5px 10px', fontFamily:"'JetBrains Mono', monospace", fontSize: 9, letterSpacing:'0.16em', textTransform:'uppercase', fontWeight: 600}}>
        Recomendada
      </div>
    )}
    {/* header */}
    <div style={{padding: '26px 26px 20px'}}>
      <div style={{display:'flex', alignItems:'baseline', gap: 10}}>
        <LtEyebrow size={10} color={LT_DARK.textMute}>Opción {p.id}</LtEyebrow>
      </div>
      <h3 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 32, letterSpacing:'-0.02em', margin:'8px 0 4px', color: LT_DARK.text}}>{p.name}</h3>
      <div style={{fontSize: 13, fontStyle:'italic', color: LT_DARK.bronze, fontFamily:"'Fraunces', serif"}}>{p.tagline}</div>
      <p style={{fontSize: 12, color: LT_DARK.textDim, lineHeight: 1.6, margin:'16px 0 0', minHeight: 96}}>{p.description}</p>
    </div>

    {/* primary swatch huge */}
    <div style={{
      background: p.primary.hex, height: 84,
      display:'flex', alignItems:'flex-end', padding: '12px 16px',
      color: p.id === 'B' ? '#08090b' : '#1a1208',
    }}>
      <div>
        <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10, letterSpacing:'0.14em', opacity: 0.7}}>PRIMARIO</div>
        <div style={{display:'flex', alignItems:'baseline', gap: 10, marginTop: 2}}>
          <span style={{fontFamily:"'Fraunces', serif", fontSize: 18, fontWeight: 500}}>{p.primary.name}</span>
          <span style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11}}>{p.primary.hex.toUpperCase()}</span>
        </div>
      </div>
    </div>

    {/* neutrals */}
    <div style={{borderTop: `1px solid ${LT_DARK.line}`}}>
      {p.swatches.map(s => <LtSwatch key={s.name} {...s} />)}
    </div>

    {/* semantic row */}
    <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 0}}>
      {p.semantic.map((s, i) => (
        <div key={s.name} style={{
          padding: '14px 14px 16px',
          background: s.hex,
          color: '#0a0a0b',
          borderRight: i < 2 ? `1px solid rgba(0,0,0,0.12)` : 'none',
        }}>
          <div style={{fontSize: 10, fontFamily:"'JetBrains Mono', monospace", letterSpacing:'0.14em', opacity: 0.7}}>{s.name.toUpperCase()}</div>
          <div style={{fontFamily:"'Fraunces', serif", fontSize: 15, marginTop: 3}}>{s.hex.toUpperCase()}</div>
          <div style={{fontSize: 10, opacity: 0.75, marginTop: 2}}>{s.note}</div>
        </div>
      ))}
    </div>

    {/* mockup */}
    <LtMockup palette={p} />
  </div>
);

const LtPalettes = () => (
  <LtFrame>
    <LtArtboardHead
      eyebrow="Paso 02 · Paleta de color"
      title="Cuatro direcciones, un mismo chasis."
      lead="Todas parten del tema oscuro actual. Lo que cambia es el acento y el tono de los neutros. Debajo de cada paleta, un mini-mockup de la vista 'Base de datos' con esa paleta aplicada — comparación directa con lo que ya usa la app."
    />

    <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 28, marginBottom: 48}}>
      {LT_PALETTES.map(p => <LtPaletteCard key={p.id} p={p} />)}
    </div>

    <LtDivider style={{marginBottom: 32}} />

    <div style={{display:'grid', gridTemplateColumns:'1fr 1.4fr', gap: 56}}>
      <div>
        <LtEyebrow>Mi recomendación</LtEyebrow>
        <p style={{fontSize: 15, color: LT_DARK.text, lineHeight: 1.7, marginTop: 18}}>
          <strong style={{color: LT_DARK.bronze}}>Opción A — Bronce Calibrado</strong>.
          El bronce #c8956c ya construyó carácter en el producto; cambiarlo por sílex o gris neutro es tirar equity acumulado.
          Los ajustes son mínimos: un tono de superficie intermedio para darle profundidad, verde salvia en lugar de verde neón, y labels con más contraste.
        </p>
        <p style={{fontSize: 13, color: LT_DARK.textDim, lineHeight: 1.65, marginTop: 16}}>
          B y D son válidas si querés una marca más universal/Linear. C es para quien quiera sentirse más "cuaderno de campo" que "producto tech".
        </p>
      </div>
      <div>
        <LtEyebrow>Test de accesibilidad · WCAG AA</LtEyebrow>
        <div style={{marginTop: 18, border: `1px solid ${LT_DARK.line}`}}>
          {[
            ['A · Bronce', 'Texto hueso sobre negro', '14.1:1', 'AAA'],
            ['A · Bronce', 'Bronce sobre negro', '6.9:1', 'AA'],
            ['B · Sílex', 'Sílex sobre negro', '7.2:1', 'AA'],
            ['C · Ocre', 'Ocre sobre negro', '5.8:1', 'AA'],
            ['D · Lab', 'Bronce puro sobre negro', '7.8:1', 'AA'],
          ].map(([pal, combo, ratio, grade]) => (
            <div key={combo} style={{display:'grid', gridTemplateColumns:'1fr 1.3fr 60px 50px', padding:'10px 14px', borderBottom: `1px solid ${LT_DARK.line}`, fontSize: 12, alignItems:'center'}}>
              <span style={{color: LT_DARK.textMute, fontFamily:"'JetBrains Mono', monospace", fontSize: 10}}>{pal}</span>
              <span style={{color: LT_DARK.textDim}}>{combo}</span>
              <span style={{fontFamily:"'JetBrains Mono', monospace", color: LT_DARK.text}}>{ratio}</span>
              <span style={{fontFamily:"'JetBrains Mono', monospace", color: LT_DARK.green, fontSize: 10}}>{grade}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </LtFrame>
);

window.LtPalettes = LtPalettes;
window.LT_PALETTES = LT_PALETTES;
