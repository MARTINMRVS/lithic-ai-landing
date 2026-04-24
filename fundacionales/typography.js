// PASO 3 — Tipografía. Tres combinaciones.

const LT_TYPE_COMBOS = [
  {
    id: 'A',
    name: 'Fraunces × Inter × JetBrains Mono',
    tagline: 'El sistema actual, ya maduro.',
    recommended: true,
    display: { family: 'Fraunces', weight: 300, style: 'normal', cssStack: "'Fraunces', serif" },
    body: { family: 'Inter', weight: 400, style: 'normal', cssStack: "'Inter', sans-serif" },
    mono: { family: 'JetBrains Mono', weight: 400, style: 'normal', cssStack: "'JetBrains Mono', monospace" },
    reasons: [
      'Fraunces tiene opsz variable: se afina a 72pt y se engorda a 14pt automáticamente.',
      'Inter es el workhorse más legible en UI densa dark-mode. Coincide con Linear/Vercel.',
      'JetBrains Mono es la mono más respetada por developers y por academia (mejor que IBM Plex Mono en tablas).',
    ],
    against: 'Inter está muy usado. Se siente "default moderno". Combo seguro, no distintivo.',
  },
  {
    id: 'B',
    name: 'Source Serif × IBM Plex Sans × IBM Plex Mono',
    tagline: 'Ensamblado IBM, peso editorial.',
    display: { family: 'Source Serif 4', weight: 400, style: 'normal', cssStack: "'Source Serif 4', serif" },
    body: { family: 'IBM Plex Sans', weight: 400, style: 'normal', cssStack: "'IBM Plex Sans', sans-serif" },
    mono: { family: 'IBM Plex Mono', weight: 400, style: 'normal', cssStack: "'IBM Plex Mono', monospace" },
    reasons: [
      'Source Serif se siente más académico, más "journal". Menos caracter, más autoridad.',
      'IBM Plex fue diseñado para productos técnicos con peso institucional.',
      'Sistema totalmente coherente (misma familia para sans y mono).',
    ],
    against: 'Más conservador. Pierde el brillo contemporáneo de Fraunces. Se siente 2019.',
  },
  {
    id: 'C',
    name: 'EB Garamond × Geist × Geist Mono',
    tagline: 'Museo digital. Lo más distintivo.',
    display: { family: 'EB Garamond', weight: 500, style: 'normal', cssStack: "'EB Garamond', serif" },
    body: { family: 'Geist', weight: 400, style: 'normal', cssStack: "'Geist', sans-serif" },
    mono: { family: 'Geist Mono', weight: 400, style: 'normal', cssStack: "'Geist Mono', monospace" },
    reasons: [
      'Garamond tiene pedigrí académico de 400 años. Instantáneamente legítimo.',
      'Geist (Vercel) es la sans moderna más cuidada de 2024+. Neutral pero con carácter.',
      'Combo crea tensión deliberada: lo antiguo (Garamond) × lo nuevo (Geist). Es el concepto del producto.',
    ],
    against: 'Garamond es más delicado; necesita +1 paso de tamaño vs. Fraunces para pesar igual. Requiere disciplina.',
  },
];

const LtTypeSample = ({ combo }) => {
  const d = combo.display, b = combo.body, m = combo.mono;
  return (
    <div style={{background: LT_DARK.surface, border:`1px solid ${LT_DARK.line}`, padding: '36px 36px 32px'}}>
      {/* display */}
      <div style={{fontFamily: d.cssStack, fontWeight: d.weight, fontSize: 68, lineHeight: 0.98, letterSpacing:'-0.025em', color: LT_DARK.text, marginBottom: 4}}>
        Base de datos<br/>
        <span style={{fontStyle:'italic', color: LT_DARK.bronze}}>del proyecto</span>
      </div>
      <div style={{fontSize: 10, fontFamily: m.cssStack, color: LT_DARK.textMute, letterSpacing:'0.14em', textTransform:'uppercase', marginTop: 24}}>
        Display · {d.family} {d.weight}
      </div>

      <div style={{height: 1, background: LT_DARK.line, margin: '28px 0'}} />

      {/* body */}
      <p style={{fontFamily: b.cssStack, fontWeight: b.weight, fontSize: 15, lineHeight: 1.6, color: LT_DARK.text, margin: 0, maxWidth: 520}}>
        El análisis tecno-morfológico del material lítico fue realizado siguiendo los criterios tipológicos propuestos por Andrefsky (2005), asistido por herramientas de visión computacional para la clasificación inicial, con revisión y corrección por parte del arqueólogo responsable.
      </p>
      <div style={{fontSize: 10, fontFamily: m.cssStack, color: LT_DARK.textMute, letterSpacing:'0.14em', textTransform:'uppercase', marginTop: 20}}>
        Body · {b.family} {b.weight}
      </div>

      <div style={{height: 1, background: LT_DARK.line, margin: '28px 0'}} />

      {/* mono */}
      <div style={{display:'grid', gridTemplateColumns:'80px 1fr 80px', gap: 0, fontFamily: m.cssStack, fontSize: 13, border: `1px solid ${LT_DARK.line}`}}>
        {[
          ['L-0001', 'Lasca · Sílex · Beige rosáceo', '79%'],
          ['L-0002', 'Lasca · Sílex · Grisáceo',     '79%'],
          ['L-0003', 'Lasca · Sílex · Grisáceo',     '79%'],
          ['L-0004', 'Desecho · Cortical',           '56%'],
        ].map(([id, desc, pct], i) => (
          <React.Fragment key={id}>
            <div style={{padding:'10px 14px', color: LT_DARK.bronze, borderBottom: i < 3 ? `1px solid ${LT_DARK.line}` : 'none'}}>{id}</div>
            <div style={{padding:'10px 14px', color: LT_DARK.textDim, borderBottom: i < 3 ? `1px solid ${LT_DARK.line}` : 'none'}}>{desc}</div>
            <div style={{padding:'10px 14px', color: pct === '56%' ? LT_DARK.red : LT_DARK.text, textAlign:'right', borderBottom: i < 3 ? `1px solid ${LT_DARK.line}` : 'none'}}>{pct}</div>
          </React.Fragment>
        ))}
      </div>
      <div style={{fontSize: 10, fontFamily: m.cssStack, color: LT_DARK.textMute, letterSpacing:'0.14em', textTransform:'uppercase', marginTop: 16}}>
        Mono · {m.family} {m.weight} · Para IDs, métricas, logs, timestamps
      </div>
    </div>
  );
};

const LtTypeCard = ({ c }) => (
  <div style={{
    border: `1px solid ${c.recommended ? 'rgba(200,149,108,0.45)' : LT_DARK.line}`,
    background: c.recommended ? 'linear-gradient(180deg, rgba(200,149,108,0.04), transparent 30%)' : 'transparent',
    position:'relative',
  }}>
    {c.recommended && (
      <div style={{position:'absolute', top: -1, right: -1, background: LT_DARK.bronze, color:'#1a1208',
        padding:'5px 10px', fontFamily:"'JetBrains Mono', monospace", fontSize: 9, letterSpacing:'0.16em', textTransform:'uppercase', fontWeight: 600}}>
        Recomendada
      </div>
    )}
    <div style={{padding: '26px 30px 22px'}}>
      <LtEyebrow size={10} color={LT_DARK.textMute}>Combinación {c.id}</LtEyebrow>
      <h3 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 28, letterSpacing:'-0.02em', margin:'8px 0 4px', color: LT_DARK.text}}>{c.name}</h3>
      <div style={{fontSize: 13, fontStyle:'italic', color: LT_DARK.bronze, fontFamily:"'Fraunces', serif"}}>{c.tagline}</div>
    </div>

    <LtTypeSample combo={c} />

    <div style={{padding: '22px 30px 28px', borderTop: `1px solid ${LT_DARK.line}`}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 28}}>
        <div>
          <LtEyebrow size={9}>A favor</LtEyebrow>
          <ul style={{margin:'10px 0 0', padding:'0 0 0 16px', fontSize: 12, color: LT_DARK.textDim, lineHeight: 1.6}}>
            {c.reasons.map(r => <li key={r} style={{marginBottom: 6}}>{r}</li>)}
          </ul>
        </div>
        <div>
          <LtEyebrow size={9} color={LT_DARK.red}>Tradeoff</LtEyebrow>
          <p style={{margin:'10px 0 0', fontSize: 12, color: LT_DARK.textDim, lineHeight: 1.6}}>{c.against}</p>
        </div>
      </div>
    </div>
  </div>
);

const LtScaleRow = ({ label, px, lh, weight, family, stack, style = 'normal', sample }) => (
  <div style={{display:'grid', gridTemplateColumns:'110px 80px 1fr', gap: 24, padding:'14px 0', borderBottom: `1px solid ${LT_DARK.line}`, alignItems:'baseline'}}>
    <div>
      <div style={{fontSize: 11, fontFamily:"'JetBrains Mono', monospace", color: LT_DARK.bronze, letterSpacing:'0.08em'}}>{label}</div>
      <div style={{fontSize: 10, fontFamily:"'JetBrains Mono', monospace", color: LT_DARK.textMute, marginTop: 2}}>{family} · {weight}</div>
    </div>
    <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, color: LT_DARK.textDim}}>
      {px}/{lh}
    </div>
    <div style={{fontFamily: stack, fontWeight: weight, fontStyle: style, fontSize: px, lineHeight: lh / px, color: LT_DARK.text, letterSpacing: px > 36 ? '-0.02em' : '-0.005em'}}>
      {sample}
    </div>
  </div>
);

const LtTypography = () => (
  <LtFrame>
    <LtArtboardHead
      eyebrow="Paso 03 · Tipografía"
      title="Tres tríos. Serif display, sans body, mono data."
      lead="Los tres son solo Google Fonts. Todos usan tres fuentes con misma función: display para títulos, sans para UI densa, mono para IDs/métricas/labels técnicos. La recomendada mantiene el sistema actual; las otras dos exploran dirección editorial o dirección moderno-estricta."
    />

    <div style={{display:'grid', gridTemplateColumns:'1fr', gap: 28, marginBottom: 56}}>
      {LT_TYPE_COMBOS.map(c => <LtTypeCard key={c.id} c={c} />)}
    </div>

    <LtDivider style={{marginBottom: 40}} />

    <div>
      <LtEyebrow>Escala tipográfica propuesta (combinación A)</LtEyebrow>
      <div style={{marginTop: 20, maxWidth: 1000}}>
        <LtScaleRow label="Hero" px={96} lh={100} weight={300} family="Fraunces" stack="'Fraunces', serif" sample="Lithic AI" />
        <LtScaleRow label="H1" px={56} lh={62} weight={300} family="Fraunces" stack="'Fraunces', serif" sample="Base de datos del proyecto" />
        <LtScaleRow label="H2" px={36} lh={44} weight={300} family="Fraunces" stack="'Fraunces', serif" sample="Informe final de rescate" />
        <LtScaleRow label="H3" px={22} lh={30} weight={400} family="Fraunces" stack="'Fraunces', serif" sample="Identificación del proyecto" />
        <LtScaleRow label="Body L" px={17} lh={28} weight={400} family="Inter" stack="'Inter', sans-serif" sample="El análisis tecno-morfológico siguió Andrefsky (2005)." />
        <LtScaleRow label="Body" px={15} lh={24} weight={400} family="Inter" stack="'Inter', sans-serif" sample="Clasificación asistida por visión computacional, auditada manualmente." />
        <LtScaleRow label="Body S" px={13} lh={20} weight={400} family="Inter" stack="'Inter', sans-serif" sample="Categoría dominante: Lasca · Materia dominante: Sílex" />
        <LtScaleRow label="Label" px={11} lh={16} weight={500} family="JetBrains Mono" stack="'JetBrains Mono', monospace" sample="REGISTRO · TOTAL PIEZAS · COMPLETITUD" />
        <LtScaleRow label="Data" px={13} lh={18} weight={400} family="JetBrains Mono" stack="'JetBrains Mono', monospace" sample="L-0001 · 85 × 70 × 25 mm · 73%" />
      </div>
    </div>
  </LtFrame>
);

window.LtTypography = LtTypography;
window.LT_TYPE_COMBOS = LT_TYPE_COMBOS;
