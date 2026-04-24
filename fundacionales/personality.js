// PASO 1 — Personalidad de marca

const LtArchetypeCard = ({ idx, name, kept, traits, voice, verdict, recommended }) => (
  <div style={{
    background: recommended ? 'linear-gradient(180deg, rgba(200,149,108,0.08), transparent 40%)' : 'transparent',
    border: `1px solid ${recommended ? 'rgba(200,149,108,0.4)' : LT_DARK.line}`,
    padding: '32px 30px 30px',
    position: 'relative',
    minHeight: 380,
    display:'flex', flexDirection:'column',
  }}>
    {recommended && (
      <div style={{
        position:'absolute', top: -1, right: -1,
        background: LT_DARK.bronze, color: '#1a1208',
        padding: '6px 12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: '0.18em', textTransform:'uppercase',
        fontWeight: 600,
      }}>Recomendado</div>
    )}
    <LtEyebrow size={10} color={LT_DARK.textMute}>{idx}</LtEyebrow>
    <h3 style={{
      fontFamily: "'Fraunces', serif",
      fontWeight: 300, fontSize: 36, letterSpacing:'-0.02em',
      margin: '14px 0 6px',
      fontStyle: kept ? 'normal' : 'italic',
      color: LT_DARK.text,
    }}>
      {name}
    </h3>
    <div style={{fontSize: 12, color: LT_DARK.bronze, fontFamily:"'JetBrains Mono', monospace", marginBottom: 20, letterSpacing:'0.08em'}}>
      {kept}
    </div>
    <div style={{display:'flex', flexWrap:'wrap', gap: 6, marginBottom: 24}}>
      {traits.map(t => (
        <span key={t} style={{
          fontSize: 11,
          fontFamily:"'JetBrains Mono', monospace",
          padding: '4px 9px',
          border: `1px solid ${LT_DARK.line}`,
          color: LT_DARK.textDim,
          letterSpacing: '0.04em',
        }}>{t}</span>
      ))}
    </div>
    <div style={{fontSize:13, color: LT_DARK.textDim, lineHeight: 1.65, fontStyle:'italic',
      fontFamily:"'Fraunces', serif", borderLeft: `2px solid ${LT_DARK.line}`, paddingLeft: 14, marginBottom: 24}}>
      “{voice}”
    </div>
    <div style={{marginTop:'auto', fontSize: 12, color: LT_DARK.textMute, lineHeight: 1.55}}>
      {verdict}
    </div>
  </div>
);

const LtPersonality = () => (
  <LtFrame>
    <LtArtboardHead
      eyebrow="Paso 01 · Personalidad de marca"
      title="El Sabio, pero con oficio."
      lead="Los arqueólogos son escépticos por entrenamiento. La marca tiene que ganar autoridad antes de simpatía. Exploramos cuatro arquetipos alineados con el brief — proponemos uno dominante y uno secundario que matiza."
    />

    <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 16, marginBottom: 56}}>
      <LtArchetypeCard
        idx="01"
        name="El Sabio"
        kept="Dominante · 70%"
        recommended
        traits={['Precisión', 'Rigor', 'Conocimiento', 'Verdad']}
        voice="El registro arqueológico merece una herramienta que piense como un arqueólogo. No reemplazamos el criterio profesional; lo amplificamos."
        verdict="Centro gravitacional. Autoridad sin arrogancia. Define el tono editorial, la tipografía serif, el respeto por el dato."
      />
      <LtArchetypeCard
        idx="02"
        name="El Creador"
        kept="Secundario · 20%"
        traits={['Herramienta', 'Habilitador', 'Artesanía']}
        voice="Tu informe CMN, tu base de datos, tu firma. Te damos la mesa de trabajo; vos hacés la arqueología."
        verdict="Mantiene la humildad: Lithic no es el protagonista, el arqueólogo sí. Modula al Sabio para que no se vuelva condescendiente."
      />
      <LtArchetypeCard
        idx="03"
        name="El Mago"
        kept="Tensión · 10%"
        traits={['Transforma', 'Acelera', 'Revela']}
        voice="De diez semanas a dos. Lo que tardaba un trimestre ahora cabe en una tarde."
        verdict="Promesa comercial real, pero peligrosa: si domina, suena a startup playful. Úsalo solo en headlines comerciales."
      />
      <LtArchetypeCard
        idx="04"
        name="El Explorador"
        kept="Descartado"
        traits={['Aventura', 'Frontera', 'Descubrimiento']}
        voice="—"
        verdict="Tentador por el vínculo arqueología-descubrimiento, pero lleva la marca a territorio outdoor/aventura. Confunde audiencia. Lo dejamos fuera."
      />
    </div>

    <LtDivider style={{marginBottom: 40}} />

    <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr 1fr', gap: 56}}>
      <div>
        <LtEyebrow>Tono de voz</LtEyebrow>
        <div style={{marginTop: 20, display:'grid', gap: 16}}>
          {[
            ['Académico formal', 30, 'No escribimos en plural mayestático.'],
            ['Profesional moderno', 60, 'Registro base. Directo, preciso, sin tecnicismos innecesarios.'],
            ['Técnico accesible', 10, 'Aparece cuando explicamos la herramienta al arqueólogo.'],
          ].map(([label, pct, note]) => (
            <div key={label}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 6}}>
                <span style={{fontSize: 13, color: LT_DARK.text}}>{label}</span>
                <span style={{fontSize: 11, fontFamily:"'JetBrains Mono', monospace", color: LT_DARK.bronze}}>{pct}%</span>
              </div>
              <div style={{height: 3, background: LT_DARK.line, position:'relative'}}>
                <div style={{position:'absolute', inset: 0, width: `${pct}%`, background: LT_DARK.bronze}} />
              </div>
              <div style={{fontSize: 12, color: LT_DARK.textMute, marginTop: 8, lineHeight: 1.5}}>{note}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <LtEyebrow>Valores core</LtEyebrow>
        <div style={{marginTop: 20, display:'grid', gap: 0, border:`1px solid ${LT_DARK.line}`}}>
          {[
            ['01', 'Precisión', 'El dato clasificado mal cuesta una excavación.'],
            ['02', 'Rigor', 'Toda clasificación IA queda auditada. Sin magia negra.'],
            ['03', 'Oficio', 'Lithic respeta la metodología. Andrefsky, Aschero, Inizan.'],
            ['04', 'Tiempo', 'El trabajo de escritorio no debería consumir la investigación.'],
          ].map(([i, v, d]) => (
            <div key={v} style={{padding: '16px 18px', borderBottom: `1px solid ${LT_DARK.line}`}}>
              <div style={{display:'flex', alignItems:'baseline', gap: 14, marginBottom: 4}}>
                <span style={{fontSize: 10, color: LT_DARK.textMute, fontFamily:"'JetBrains Mono', monospace"}}>{i}</span>
                <span style={{fontFamily:"'Fraunces', serif", fontSize: 20, fontWeight: 400}}>{v}</span>
              </div>
              <div style={{fontSize: 12, color: LT_DARK.textDim, lineHeight: 1.55, paddingLeft: 26}}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <LtEyebrow>Do's & Don'ts</LtEyebrow>
        <div style={{marginTop: 20, display:'grid', gap: 14}}>
          {[
            ['do', 'Hablar de arqueólogos, no "usuarios"'],
            ['do', 'Citar metodologías por nombre'],
            ['do', 'Mostrar la pieza real, no iconos abstractos'],
            ['dont', 'Emoji, exclamaciones, "¡wow!"'],
            ['dont', 'Promesas mágicas sin metodología detrás'],
            ['dont', 'Gradientes purple-pink, corporate generic'],
          ].map(([type, text]) => (
            <div key={text} style={{display:'flex', gap: 12, alignItems:'flex-start'}}>
              <span style={{
                fontFamily:"'JetBrains Mono', monospace",
                fontSize: 10, letterSpacing: '0.12em',
                color: type === 'do' ? LT_DARK.green : LT_DARK.red,
                marginTop: 3, minWidth: 32,
              }}>{type === 'do' ? 'SÍ' : 'NO'}</span>
              <span style={{fontSize: 13, color: LT_DARK.text, lineHeight: 1.5}}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </LtFrame>
);

window.LtPersonality = LtPersonality;
