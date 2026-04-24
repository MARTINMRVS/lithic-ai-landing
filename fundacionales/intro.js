// Intro / portada del tablero
const LtIntro = () => (
  <LtFrame padding="72px 84px">
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 96}}>
      <LtWordmark size={28} />
      <LtEyebrow>Tablero · 01 de 03 · Fundacionales</LtEyebrow>
    </div>

    <div style={{maxWidth: 900}}>
      <LtEyebrow>Brief · Director creativo</LtEyebrow>
      <h1 style={{
        fontFamily: "'Fraunces', serif",
        fontWeight: 300,
        fontSize: 104,
        lineHeight: 1.0,
        letterSpacing: '-0.03em',
        margin: '24px 0 0',
      }}>
        Identidad para<br/>
        <span style={{fontStyle:'italic', color:'#c8956c'}}>un sabio</span> con<br/>
        herramientas nuevas.
      </h1>
      <p style={{
        fontSize: 17, lineHeight: 1.65, color: LT_DARK.textDim,
        maxWidth: 680, marginTop: 40,
      }}>
        Lithic AI reduce diez semanas de trabajo de escritorio a dos.
        Su marca debe sentirse <em style={{color: LT_DARK.text, fontStyle:'italic'}}>científica, moderna y confiable</em>
        — no fría, no corporativa genérica, no startup playful.
        Partimos del tema oscuro actual, pero lo elevamos: sistema tipográfico formal,
        paleta calibrada, símbolo con sustancia.
      </p>
    </div>

    <div style={{
      display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 1,
      marginTop: 96, border:`1px solid ${LT_DARK.line}`, background: LT_DARK.line,
    }}>
      {[
        ['Arquetipo', 'El Sabio', 'Conocimiento, verdad, precisión'],
        ['Tono', '60% moderno', 'Científico + SaaS contemporáneo'],
        ['Arqueología', 'Referencia sutil', 'En el símbolo, no en decoración'],
        ['Idioma', 'ES / EN', 'Bilingüe, toggle en header'],
      ].map(([k, v, d]) => (
        <div key={k} style={{background: LT_DARK.bg, padding: '28px 24px'}}>
          <LtEyebrow size={10}>{k}</LtEyebrow>
          <div style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 28, fontWeight: 300, letterSpacing:'-0.01em',
            margin: '14px 0 8px',
          }}>{v}</div>
          <div style={{fontSize: 13, color: LT_DARK.textMute, lineHeight: 1.5}}>{d}</div>
        </div>
      ))}
    </div>

    <div style={{marginTop: 72, display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
      <div style={{fontSize: 13, color: LT_DARK.textMute, maxWidth: 440, lineHeight:1.6}}>
        Navegá con scroll / trackpad. Doble click en cualquier artboard para ampliarlo.
        Clickeá los títulos para renombrar. Arrastrá para reordenar.
      </div>
      <div style={{fontSize: 12, color: LT_DARK.textMute, fontFamily:"'JetBrains Mono', monospace"}}>
        → Personalidad → Paletas → Tipografía
      </div>
    </div>
  </LtFrame>
);

window.LtIntro = LtIntro;
