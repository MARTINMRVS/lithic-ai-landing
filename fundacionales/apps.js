// Aplicaciones + guidelines — logo A · Núcleo lítico
// Paleta A Bronce Calibrado · Tipo Fraunces × Inter × JetBrains Mono

const AP = {
  bg: '#0a0a0b', surface: '#121214', surfaceHi: '#17171a', surfaceHi2: '#1a1a1e',
  line: '#26262b', lineHi: '#35353c',
  text: '#e8e6e1', dim: '#a6a29a', mute: '#6b6860',
  bronze: '#c8956c', bronzeHi: '#d9a684', bronzeSoft: 'rgba(200,149,108,0.12)',
  green: '#9cbf8a', amber: '#d9a24f', red: '#d97c7c',
  light: '#fafaf8', lightSurface: '#f2f1ec', lightLine: '#d9d6cd', lightText: '#1a1a1c', lightDim: '#4a4842',
};

// ─── Logo A (símbolo oficial) ───
const LogoA = ({ size = 48, color, accent, mono }) => {
  const c = color || AP.text;
  const a = mono ? c : (accent || AP.bronze);
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path d="M24 4 L41 14 L38 36 L13 42 L6 22 Z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M24 4 L18 22" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M41 14 L21 23" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 22 L17 24" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="19" cy="23" r="1.8" fill={a} />
    </svg>
  );
};

const WM = ({ color, accent, size = 30, mono }) => {
  const c = color || AP.text;
  const a = mono ? c : (accent || AP.bronze);
  return (
    <span style={{
      fontFamily:"'Fraunces', serif", fontWeight: 400, fontSize: size,
      letterSpacing:'-0.015em', color: c, display:'inline-flex', alignItems:'baseline',
      gap: size * 0.32, lineHeight: 1,
    }}>
      <span>Lithic</span>
      <span style={{fontFamily:"'JetBrains Mono', monospace", fontSize: size * 0.4,
        letterSpacing:'0.2em', color: a, textTransform:'uppercase', fontWeight: 500,
        transform: 'translateY(-0.18em)'}}>AI</span>
    </span>
  );
};

const Lock = ({ size = 44, color, accent, mono, gap, vertical }) => (
  <div style={{display:'inline-flex', flexDirection: vertical ? 'column' : 'row',
    alignItems:'center', gap: gap ?? 14}}>
    <LogoA size={size} color={color} accent={accent} mono={mono} />
    <WM size={size * 0.58} color={color} accent={accent} mono={mono} />
  </div>
);

const Eye = ({ children, color = AP.bronze, size = 11 }) => (
  <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: size,
    letterSpacing:'0.24em', textTransform:'uppercase', color}}>{children}</div>
);

const Head = ({ eyebrow, title, lead, light }) => (
  <div style={{marginBottom: 40}}>
    <Eye color={light ? AP.bronze : AP.bronze}>{eyebrow}</Eye>
    <h2 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 52,
      lineHeight: 1.05, letterSpacing:'-0.02em', margin:'16px 0 0',
      color: light ? AP.lightText : AP.text}}>{title}</h2>
    {lead && <p style={{fontFamily:"'Inter', sans-serif", fontSize: 15, lineHeight: 1.65,
      color: light ? AP.lightDim : AP.dim, maxWidth: 680, margin:'14px 0 0'}}>{lead}</p>}
  </div>
);

const Frame = ({ children, bg = AP.bg, padding = '64px 72px', light }) => (
  <div style={{background: bg, color: light ? AP.lightText : AP.text, minHeight:'100%',
    width:'100%', padding, fontFamily:"'Inter', sans-serif"}}>{children}</div>
);

// ─── 01 · Construcción y clear space ───
const A01_Construction = () => (
  <Frame>
    <Head eyebrow="Aplicación 01 · Construcción"
      title="Geometría, grilla y espacio de respeto."
      lead="El símbolo se dibuja sobre una grilla de 48 unidades. El espacio de respeto mínimo equivale a la altura de la 'AI' del wordmark." />

    <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap: 56, alignItems:'start'}}>
      <div style={{background: AP.surface, border:`1px solid ${AP.line}`, padding: 56,
        display:'flex', justifyContent:'center', alignItems:'center', minHeight: 520,
        position:'relative'}}>
        {/* grilla */}
        <svg width="360" height="360" viewBox="0 0 48 48">
          {[...Array(13)].map((_, i) => (
            <line key={'v'+i} x1={i*4} y1={0} x2={i*4} y2={48} stroke={AP.lineHi} strokeWidth="0.08" />
          ))}
          {[...Array(13)].map((_, i) => (
            <line key={'h'+i} x1={0} y1={i*4} x2={48} y2={i*4} stroke={AP.lineHi} strokeWidth="0.08" />
          ))}
          {/* logo sobre la grilla */}
          <path d="M24 4 L41 14 L38 36 L13 42 L6 22 Z" stroke={AP.text} strokeWidth="0.7" strokeLinejoin="round" fill="none" />
          <path d="M24 4 L18 22" stroke={AP.bronze} strokeWidth="0.7" strokeLinecap="round" />
          <path d="M41 14 L21 23" stroke={AP.bronze} strokeWidth="0.7" strokeLinecap="round" />
          <path d="M6 22 L17 24" stroke={AP.bronze} strokeWidth="0.7" strokeLinecap="round" />
          <circle cx="19" cy="23" r="0.9" fill={AP.bronze} />
          {/* anclas */}
          {[[24,4],[41,14],[38,36],[13,42],[6,22],[19,23]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="0.45" fill={AP.bronze} stroke={AP.bg} strokeWidth="0.15" />
          ))}
        </svg>
      </div>

      <div>
        <Eye>Puntos clave</Eye>
        <div style={{marginTop: 18, border:`1px solid ${AP.line}`}}>
          {[
            ['Talón', '24, 4', 'Punto superior · origen de percusión'],
            ['Lateral derecho', '41, 14', 'Primer contacto, plano liberado'],
            ['Extremo inferior', '13, 42', 'Punta distal de la lasca'],
            ['Impacto', '19, 23', 'Marca bronce · convergencia'],
          ].map(([k,v,d]) => (
            <div key={k} style={{padding:'14px 16px', borderBottom: `1px solid ${AP.line}`,
              display:'grid', gridTemplateColumns:'1fr 80px', gap: 12, alignItems:'baseline'}}>
              <div>
                <div style={{fontSize: 14, color: AP.text}}>{k}</div>
                <div style={{fontSize: 12, color: AP.mute, marginTop: 2}}>{d}</div>
              </div>
              <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, color: AP.bronze, textAlign:'right'}}>{v}</div>
            </div>
          ))}
        </div>

        <Eye style={{marginTop: 32}}>Espacio de respeto</Eye>
        <p style={{fontSize: 13, color: AP.dim, lineHeight: 1.6, marginTop: 14}}>
          Margen mínimo alrededor del lockup: <strong style={{color: AP.text}}>una altura x</strong> — donde x = altura del glifo "A" de "AI" en monoespaciada. Nunca menos. Ningún elemento (texto, imagen, línea) invade ese margen.
        </p>
      </div>
    </div>

    {/* clear space visual */}
    <div style={{marginTop: 56, background: AP.surface, border:`1px solid ${AP.line}`,
      padding: 64, display:'flex', justifyContent:'center', alignItems:'center', position:'relative'}}>
      <div style={{position:'relative', padding: 38, border:`1px dashed ${AP.bronze}`, opacity: 0.9}}>
        <Lock size={64} />
        {['x','x','x','x'].map((_, i) => (
          <div key={i} style={{
            position:'absolute', fontFamily:"'JetBrains Mono', monospace",
            fontSize: 10, color: AP.bronze, letterSpacing:'0.12em',
            ...({
              0: {top:-8, left:'50%', transform:'translate(-50%,-100%)'},
              1: {bottom:-8, left:'50%', transform:'translate(-50%,100%)'},
              2: {left:-8, top:'50%', transform:'translate(-100%,-50%)'},
              3: {right:-8, top:'50%', transform:'translate(100%,-50%)'},
            })[i],
          }}>x</div>
        ))}
      </div>
    </div>
  </Frame>
);

// ─── 02 · Webapp header (mockup con la vista actual rediseñada) ───
const A02_Webapp = () => (
  <Frame padding="0">
    {/* browser chrome */}
    <div style={{background: AP.surface, borderBottom: `1px solid ${AP.line}`,
      padding:'16px 24px', display:'flex', alignItems:'center', gap: 14}}>
      <div style={{display:'flex', gap: 8}}>
        <div style={{width:12, height:12, borderRadius:6, background:'#ff5f57'}}/>
        <div style={{width:12, height:12, borderRadius:6, background:'#febc2e'}}/>
        <div style={{width:12, height:12, borderRadius:6, background:'#28c840'}}/>
      </div>
      <div style={{flex:1, background: AP.bg, border:`1px solid ${AP.line}`, borderRadius: 6,
        padding:'6px 14px', fontSize: 12, color: AP.dim, fontFamily:"'JetBrains Mono', monospace", maxWidth: 520, margin:'0 auto'}}>
        app.lithic.ai/proyectos/TBA-2026-003
      </div>
    </div>

    {/* app header */}
    <div style={{background: AP.bg, padding: '18px 32px', borderBottom: `1px solid ${AP.line}`,
      display:'flex', alignItems:'center', gap: 32}}>
      <Lock size={30} />
      <div style={{height: 18, width: 1, background: AP.line}} />
      <nav style={{display:'flex', gap: 26, flex: 1}}>
        {['Inicio','Base de datos','Analizar','Informes','Catálogo'].map((n, i) => (
          <a key={n} style={{fontSize: 13, color: i === 1 ? AP.text : AP.dim,
            textDecoration:'none', fontWeight: i === 1 ? 500 : 400,
            borderBottom: i === 1 ? `2px solid ${AP.bronze}` : 'none',
            paddingBottom: 4}}>{n}</a>
        ))}
      </nav>
      <div style={{display:'flex', alignItems:'center', gap: 16}}>
        <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, color: AP.mute, letterSpacing:'0.08em'}}>ES · EN</div>
        <div style={{width: 28, height: 28, borderRadius: 14, background: AP.bronzeSoft,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:"'Fraunces', serif", fontSize: 13, color: AP.bronze}}>DB</div>
      </div>
    </div>

    {/* body */}
    <div style={{padding: '48px 48px 64px', background: AP.bg}}>
      <Eye>Proyecto · TBA-2026-003</Eye>
      <h1 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 44,
        letterSpacing:'-0.02em', margin:'18px 0 8px', lineHeight: 1.05}}>
        Sitio Las Cuevas III<br/>
        <span style={{fontStyle:'italic', color: AP.dim, fontSize: 34}}>Temporada 2026 · Sector B</span>
      </h1>
      <p style={{fontSize: 14, color: AP.dim, maxWidth: 560, margin:'16px 0 36px', lineHeight: 1.6}}>
        Rescate arqueológico. 847 piezas registradas. Análisis tecno-morfológico asistido por visión computacional con auditoría manual.
      </p>

      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 16, marginBottom: 40}}>
        {[
          ['Piezas', '847', '+42 esta semana'],
          ['Completitud', '73%', '12 campos faltantes'],
          ['Clasificadas IA', '619', '228 pendientes auditoría'],
          ['Informe CMN', '68%', 'Borrador listo'],
        ].map(([k, v, d]) => (
          <div key={k} style={{background: AP.surface, border:`1px solid ${AP.line}`, padding: '20px 22px'}}>
            <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10, letterSpacing:'0.18em', color: AP.mute, textTransform:'uppercase'}}>{k}</div>
            <div style={{fontFamily:"'Fraunces', serif", fontSize: 40, fontWeight: 300, letterSpacing:'-0.02em', margin:'10px 0 4px'}}>{v}</div>
            <div style={{fontSize: 12, color: AP.dim}}>{d}</div>
          </div>
        ))}
      </div>

      {/* tabla */}
      <div style={{border:`1px solid ${AP.line}`}}>
        <div style={{display:'grid', gridTemplateColumns:'80px 1.2fr 1fr 0.8fr 0.8fr 80px',
          padding:'14px 20px', borderBottom:`1px solid ${AP.line}`, background: AP.surface}}>
          {['ID','Clasificación','Materia prima','Medidas','Completitud','Estado'].map((h, i) => (
            <div key={h} style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10, letterSpacing:'0.16em', color: AP.mute, textTransform:'uppercase', textAlign: i >= 4 ? 'right' : 'left'}}>{h}</div>
          ))}
        </div>
        {[
          ['L-0001','Lasca secundaria','Sílex beige rosáceo','38×24×8 mm','100%','OK'],
          ['L-0002','Lasca primaria','Sílex grisáceo','42×28×11 mm','79%','Rev.'],
          ['L-0003','Desecho cortical','Obsidiana','22×18×5 mm','100%','OK'],
          ['L-0004','Núcleo agotado','Sílex grisáceo','56×48×38 mm','56%','Rev.'],
          ['L-0005','Punta fragmentada','Sílex beige','—','33%','Falta'],
        ].map(([id, cl, mp, md, comp, st], i) => (
          <div key={id} style={{display:'grid', gridTemplateColumns:'80px 1.2fr 1fr 0.8fr 0.8fr 80px',
            padding:'14px 20px', borderBottom: i < 4 ? `1px solid ${AP.line}` : 'none', fontSize: 13, alignItems:'center'}}>
            <div style={{fontFamily:"'JetBrains Mono', monospace", color: AP.bronze}}>{id}</div>
            <div style={{color: AP.text}}>{cl}</div>
            <div style={{color: AP.dim}}>{mp}</div>
            <div style={{fontFamily:"'JetBrains Mono', monospace", color: AP.dim, fontSize: 12}}>{md}</div>
            <div style={{color: comp === '100%' ? AP.green : comp === '79%' ? AP.text : AP.red, fontFamily:"'JetBrains Mono', monospace", fontSize: 12, textAlign:'right'}}>{comp}</div>
            <div style={{textAlign:'right'}}>
              <span style={{fontSize: 10, fontFamily:"'JetBrains Mono', monospace",
                padding:'3px 8px', letterSpacing:'0.14em',
                color: st === 'OK' ? AP.green : st === 'Rev.' ? AP.amber : AP.red,
                border: `1px solid ${st === 'OK' ? AP.green : st === 'Rev.' ? AP.amber : AP.red}`,
                textTransform:'uppercase'}}>{st}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

// ─── 03 · Favicon + social avatars ───
const A03_Social = () => (
  <Frame>
    <Head eyebrow="Aplicación 03 · Favicon + avatares"
      title="El símbolo funciona solo, a cualquier escala."
      lead="Desde el favicon de 16 px hasta un avatar de 512 px. El símbolo lee claro incluso cuando el wordmark no entraría." />

    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 48, marginBottom: 56}}>
      {/* favicon en browser tab */}
      <div>
        <Eye color={AP.mute}>Browser tab · favicon</Eye>
        <div style={{marginTop: 16, background: AP.surface, border:`1px solid ${AP.line}`, padding: 20}}>
          <div style={{display:'flex', gap: 6}}>
            {[
              ['app.lithic.ai', true],
              ['GitHub', false],
              ['Docs', false],
            ].map(([t, active], i) => (
              <div key={i} style={{
                background: active ? AP.bg : AP.surfaceHi,
                border:`1px solid ${AP.line}`, borderBottom: active ? 'none' : `1px solid ${AP.line}`,
                padding:'8px 14px', display:'flex', alignItems:'center', gap: 8,
                borderRadius: '6px 6px 0 0', minWidth: 150,
              }}>
                <div style={{width: 14, height: 14, display:'flex', alignItems:'center', justifyContent:'center'}}>
                  {active ? <LogoA size={14} /> : <div style={{width: 10, height: 10, background: AP.mute, borderRadius: 5}} />}
                </div>
                <span style={{fontSize: 11, color: active ? AP.text : AP.dim}}>{t}</span>
                <span style={{marginLeft:'auto', fontSize: 10, color: AP.mute}}>×</span>
              </div>
            ))}
          </div>
          <div style={{marginTop: 24, display:'flex', gap: 32, alignItems:'flex-end'}}>
            {[16, 32, 64].map(sz => (
              <div key={sz} style={{textAlign:'center'}}>
                <div style={{background: AP.bg, width: sz + 20, height: sz + 20, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${AP.line}`}}>
                  <LogoA size={sz} />
                </div>
                <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10, color: AP.mute, marginTop: 8, letterSpacing:'0.1em'}}>{sz}PX</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* avatares sociales */}
      <div>
        <Eye color={AP.mute}>Avatares sociales · 400 × 400</Eye>
        <div style={{marginTop: 16, display:'grid', gridTemplateColumns:'1fr 1fr', gap: 14}}>
          {/* variante bronce sólido */}
          <div style={{aspectRatio:'1', background: AP.bronze, display:'flex', alignItems:'center', justifyContent:'center'}}>
            <LogoA size={100} color={AP.bg} accent={AP.bg} mono />
          </div>
          {/* negro acento */}
          <div style={{aspectRatio:'1', background: AP.bg, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${AP.line}`}}>
            <LogoA size={100} />
          </div>
          {/* hueso claro */}
          <div style={{aspectRatio:'1', background: AP.text, display:'flex', alignItems:'center', justifyContent:'center'}}>
            <LogoA size={100} color={AP.bg} accent={AP.bronze} />
          </div>
          {/* hueso mono */}
          <div style={{aspectRatio:'1', background: AP.lightSurface, display:'flex', alignItems:'center', justifyContent:'center'}}>
            <LogoA size={100} color={AP.lightText} mono />
          </div>
        </div>
      </div>
    </div>

    {/* LinkedIn card */}
    <Eye color={AP.mute}>LinkedIn company preview</Eye>
    <div style={{marginTop: 16, background: AP.light, color: AP.lightText, maxWidth: 520,
      border:`1px solid ${AP.lightLine}`}}>
      <div style={{height: 100, background: `linear-gradient(135deg, ${AP.bg} 0%, ${AP.surface} 100%)`,
        display:'flex', alignItems:'center', justifyContent:'center'}}>
        <Lock size={40} color={AP.text} accent={AP.bronze} />
      </div>
      <div style={{padding:'16px 20px 18px', position:'relative'}}>
        <div style={{position:'absolute', top:-32, left: 20, width: 64, height: 64,
          background: AP.bronze, border:`4px solid ${AP.light}`,
          display:'flex', alignItems:'center', justifyContent:'center'}}>
          <LogoA size={36} color={AP.bg} accent={AP.bg} mono />
        </div>
        <div style={{marginTop: 36}}>
          <div style={{fontFamily:"'Fraunces', serif", fontSize: 18, fontWeight: 500, letterSpacing:'-0.01em'}}>Lithic AI</div>
          <div style={{fontSize: 12, color: AP.lightDim, marginTop: 3}}>Software · Buenos Aires, Argentina · 12 seguidores</div>
          <div style={{fontSize: 13, color: AP.lightText, marginTop: 10, lineHeight: 1.5}}>
            Procesamiento arqueológico lítico asistido por IA. De diez semanas a dos.
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

// ─── 04 · Email signature + business card ───
const A04_Stationery = () => (
  <Frame light bg={AP.lightSurface}>
    <Head light eyebrow="Aplicación 04 · Papelería"
      title="Firma de email y tarjeta."
      lead="Sobria, alineada, sin ornamentos. La jerarquía la hace la tipografía: Fraunces para el nombre, Inter para el cargo, JetBrains Mono para datos." />

    <div style={{display:'grid', gridTemplateColumns:'1.3fr 1fr', gap: 56}}>
      {/* email signature */}
      <div>
        <Eye color={AP.mute}>Firma de email</Eye>
        <div style={{marginTop: 16, background: AP.light, padding: 40, border:`1px solid ${AP.lightLine}`}}>
          <p style={{margin: 0, fontSize: 14, color: AP.lightText, lineHeight: 1.65}}>
            Gracias por tu mensaje. Respondo esta semana — estoy revisando los resultados del sector B.
          </p>
          <p style={{margin:'14px 0 0', fontSize: 14, color: AP.lightText}}>
            Saludos,<br/>Diego Barroso
          </p>
          {/* divider */}
          <div style={{height: 1, background: AP.lightLine, margin:'28px 0 24px'}} />
          {/* signature block */}
          <div style={{display:'flex', alignItems:'center', gap: 18}}>
            <Lock size={40} color={AP.lightText} accent={AP.bronze} />
            <div style={{height: 40, width: 1, background: AP.lightLine}} />
            <div>
              <div style={{fontFamily:"'Fraunces', serif", fontSize: 16, fontWeight: 500, letterSpacing:'-0.01em', color: AP.lightText}}>Diego Barroso</div>
              <div style={{fontSize: 12, color: AP.lightDim, marginTop: 2}}>Fundador · Arqueólogo</div>
              <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, color: AP.bronze, marginTop: 8, letterSpacing:'0.04em'}}>
                diego@lithic.ai<span style={{color: AP.lightLine, margin:'0 6px'}}>·</span>lithic.ai
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* business card */}
      <div>
        <Eye color={AP.mute}>Tarjeta · 85 × 55 mm</Eye>
        <div style={{marginTop: 16, display:'grid', gap: 14}}>
          {/* front */}
          <div style={{aspectRatio:'85/55', background: AP.bg, padding: 28,
            display:'flex', flexDirection:'column', justifyContent:'space-between', position:'relative'}}>
            <Lock size={28} color={AP.text} accent={AP.bronze} />
            <div>
              <div style={{fontFamily:"'Fraunces', serif", fontSize: 22, fontWeight: 400, letterSpacing:'-0.01em', color: AP.text}}>Diego Barroso</div>
              <div style={{fontSize: 11, color: AP.dim, marginTop: 2}}>Fundador · Arqueólogo</div>
            </div>
            <div style={{position:'absolute', top: 28, right: 28, width: 8, height: 8, background: AP.bronze}} />
          </div>
          {/* back */}
          <div style={{aspectRatio:'85/55', background: AP.bronze, color: AP.bg, padding: 28,
            display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
            <LogoA size={32} color={AP.bg} accent={AP.bg} mono />
            <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.06em', lineHeight: 1.7}}>
              <div>diego@lithic.ai</div>
              <div>+54 9 11 XXXX XXXX</div>
              <div>lithic.ai</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

// ─── 05 · Uso correcto / incorrecto ───
const A05_Misuse = () => (
  <Frame>
    <Head eyebrow="Aplicación 05 · Uso correcto · incorrecto"
      title="Cómo no arruinar el logo."
      lead="Ocho errores típicos. Tratá el logo como tratarías una pieza: sin modificarla, sin distorsionarla, sin clonarla." />

    <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 1, background: AP.line}}>
      {[
        {ok:true, label:'Wordmark sobre oscuro', render:<Lock size={32} />},
        {ok:true, label:'Wordmark sobre bronce', render:<Lock size={32} color={AP.bg} accent={AP.bg} mono />, bg: AP.bronze},
        {ok:true, label:'Símbolo solo en favicon', render:<LogoA size={36} />},
        {ok:true, label:'Monocromo en claro', render:<Lock size={32} color={AP.lightText} mono />, bg: AP.light},

        {ok:false, label:'Rotar el símbolo', render:<Lock size={32} />, rotate: 18},
        {ok:false, label:'Estirar la proporción', render:<Lock size={32} />, stretch: 'scaleY(0.6)'},
        {ok:false, label:'Agregar contorno', render:<Lock size={32} />, outline: true},
        {ok:false, label:'Gradiente en el símbolo', render:<div style={{display:'inline-flex', alignItems:'center', gap: 14}}>
          <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
            <defs>
              <linearGradient id="bad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff3d9a"/>
                <stop offset="1" stopColor="#6b5cff"/>
              </linearGradient>
            </defs>
            <path d="M24 4 L41 14 L38 36 L13 42 L6 22 Z" stroke="url(#bad)" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M24 4 L18 22 M41 14 L21 23 M6 22 L17 24" stroke="url(#bad)" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="19" cy="23" r="1.8" fill="url(#bad)"/>
          </svg>
          <WM />
        </div>},
      ].map((v, i) => (
        <div key={i} style={{background: v.bg || AP.surface, padding:'40px 20px', position:'relative',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight: 160}}>
          <div style={{position:'absolute', top: 12, left: 14,
            fontFamily:"'JetBrains Mono', monospace", fontSize: 9, letterSpacing:'0.18em',
            color: v.ok ? AP.green : AP.red, textTransform:'uppercase'}}>{v.ok ? 'SÍ' : 'NO'}</div>
          <div style={{
            transform: v.rotate ? `rotate(${v.rotate}deg)` : v.stretch || undefined,
            filter: v.outline ? 'drop-shadow(0 0 0 #d97c7c) drop-shadow(0 0 0 #d97c7c)' : undefined,
            outline: v.outline ? `2px solid ${AP.red}` : 'none', padding: v.outline ? 6 : 0,
          }}>{v.render}</div>
          <div style={{marginTop: 22, fontSize: 11, color: v.bg === AP.light ? AP.lightDim : AP.dim, textAlign:'center'}}>{v.label}</div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── 06 · Tokens ───
const A06_Tokens = () => (
  <Frame>
    <Head eyebrow="Aplicación 06 · Design tokens"
      title="CSS variables. Copiá, pegá, listo."
      lead="Una sola fuente de verdad. Si algo cambia, cambia acá — y se propaga a toda la webapp." />

    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 32}}>
      <div style={{background: AP.surface, border:`1px solid ${AP.line}`, padding: 28, fontFamily:"'JetBrains Mono', monospace", fontSize: 12, lineHeight: 1.75, color: AP.dim, overflow:'auto'}}>
        <div style={{color: AP.mute, fontSize: 10, letterSpacing:'0.2em', marginBottom: 14, textTransform:'uppercase'}}>/* tokens.css · :root */</div>
        <div style={{color: AP.bronze, marginBottom: 8}}>:root {'{'}</div>
        {[
          ['/* color · base */', ''],
          ['--lt-bg', '#0a0a0b'],
          ['--lt-surface', '#121214'],
          ['--lt-surface-hi', '#1a1a1e'],
          ['--lt-line', '#26262b'],
          ['--lt-line-hi', '#35353c'],
          ['/* color · text */', ''],
          ['--lt-text', '#e8e6e1'],
          ['--lt-text-dim', '#a6a29a'],
          ['--lt-text-mute', '#6b6860'],
          ['/* color · acento */', ''],
          ['--lt-bronze', '#c8956c'],
          ['--lt-bronze-hi', '#d9a684'],
          ['--lt-bronze-soft', 'rgba(200,149,108,0.12)'],
          ['/* color · semántico */', ''],
          ['--lt-success', '#9cbf8a'],
          ['--lt-warn', '#d9a24f'],
          ['--lt-error', '#d97c7c'],
        ].map(([k, v], i) => (
          <div key={i} style={{paddingLeft: k.startsWith('/*') ? 0 : 16, color: k.startsWith('/*') ? AP.mute : undefined, marginTop: k.startsWith('/*') ? 14 : 0}}>
            {k.startsWith('/*') ? k : <>
              <span style={{color: AP.text}}>{k}</span>
              <span style={{color: AP.mute}}>: </span>
              <span style={{color: AP.bronze}}>{v}</span>
              {v.startsWith('#') && <span style={{display:'inline-block', width: 10, height: 10, background: v, marginLeft: 8, verticalAlign:'middle'}} />}
              <span style={{color: AP.mute}}>;</span>
            </>}
          </div>
        ))}
        <div style={{color: AP.bronze, marginTop: 8}}>{'}'}</div>
      </div>

      <div style={{background: AP.surface, border:`1px solid ${AP.line}`, padding: 28, fontFamily:"'JetBrains Mono', monospace", fontSize: 12, lineHeight: 1.75, color: AP.dim}}>
        <div style={{color: AP.mute, fontSize: 10, letterSpacing:'0.2em', marginBottom: 14, textTransform:'uppercase'}}>/* tokens.css · tipografía, espacio */</div>
        <div style={{color: AP.bronze, marginBottom: 8}}>:root {'{'}</div>
        {[
          ['/* type · familias */', ''],
          ['--lt-font-display', "'Fraunces', serif"],
          ['--lt-font-body', "'Inter', sans-serif"],
          ['--lt-font-mono', "'JetBrains Mono', monospace"],
          ['/* type · escala */', ''],
          ['--lt-size-hero', '96px / 100'],
          ['--lt-size-h1', '56px / 62'],
          ['--lt-size-h2', '36px / 44'],
          ['--lt-size-h3', '22px / 30'],
          ['--lt-size-body-l', '17px / 28'],
          ['--lt-size-body', '15px / 24'],
          ['--lt-size-body-s', '13px / 20'],
          ['--lt-size-label', '11px / 16'],
          ['/* espacio · 4 / 8 grid */', ''],
          ['--lt-s-1', '4px'],
          ['--lt-s-2', '8px'],
          ['--lt-s-3', '16px'],
          ['--lt-s-4', '24px'],
          ['--lt-s-5', '40px'],
          ['--lt-s-6', '64px'],
          ['/* radio */', ''],
          ['--lt-radius', '0'],
          ['/* ← sin radio. Todo cuadrado. */', ''],
        ].map(([k, v], i) => (
          <div key={i} style={{paddingLeft: k.startsWith('/*') ? 0 : 16, color: k.startsWith('/*') ? AP.mute : undefined, marginTop: k.startsWith('/*') ? 14 : 0}}>
            {k.startsWith('/*') ? k : <>
              <span style={{color: AP.text}}>{k}</span>
              <span style={{color: AP.mute}}>: </span>
              <span style={{color: AP.bronze}}>{v}</span>
              <span style={{color: AP.mute}}>;</span>
            </>}
          </div>
        ))}
        <div style={{color: AP.bronze, marginTop: 8}}>{'}'}</div>
      </div>
    </div>

    <div style={{marginTop: 32, padding: 24, border:`1px solid ${AP.bronze}`, background: AP.bronzeSoft, fontSize: 13, color: AP.text, lineHeight: 1.65}}>
      <strong style={{color: AP.bronze, fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.16em', textTransform:'uppercase', display:'block', marginBottom: 8}}>Download</strong>
      El tokens.css completo está en el sidebar del canvas como <code style={{fontFamily:"'JetBrains Mono', monospace", color: AP.bronze}}>/tokens/lithic-tokens.css</code>. Importalo en la webapp con <code style={{fontFamily:"'JetBrains Mono', monospace", color: AP.bronze}}>@import</code> y usalo como <code style={{fontFamily:"'JetBrains Mono', monospace", color: AP.bronze}}>var(--lt-bronze)</code>.
    </div>
  </Frame>
);

// ─── 07 · Guidelines resumen ───
const A07_Summary = () => (
  <Frame>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 56}}>
      <Lock size={30} />
      <Eye>Brand guidelines · v1.0 · 2026</Eye>
    </div>

    <div style={{maxWidth: 780}}>
      <Eye>Cierre del tablero</Eye>
      <h1 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 88, lineHeight: 1.02, letterSpacing:'-0.03em', margin:'24px 0 0'}}>
        Un sistema<br/>
        <span style={{fontStyle:'italic', color: AP.bronze}}>para Lithic AI.</span>
      </h1>
      <p style={{fontSize: 17, lineHeight: 1.7, color: AP.dim, maxWidth: 640, marginTop: 36}}>
        Personalidad: El Sabio con oficio. Paleta: Bronce Calibrado. Tipografía: Fraunces × Inter × JetBrains Mono. Logo: Núcleo lítico. Aplicado a webapp, favicon, papelería, social, y tokens listos para producción.
      </p>
    </div>

    <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 1, marginTop: 72, border:`1px solid ${AP.line}`, background: AP.line}}>
      {[
        ['01', 'Personalidad', 'Sabio 70% · Creador 20% · Mago 10%. Nunca emoji, nunca "¡wow!", nunca corporate genérico.'],
        ['02', 'Paleta', 'Bronce #c8956c sobre negro #0a0a0b. Superficies en capas. Verde salvia, ámbar, terracota — nunca neón.'],
        ['03', 'Tipografía', 'Fraunces Light para display. Inter 400/500 para UI. JetBrains Mono para IDs, métricas y labels técnicos.'],
        ['04', 'Logo', 'Núcleo lítico con tres líneas de percusión convergentes. El talón es el único detalle en bronce.'],
        ['05', 'Lockup', 'Símbolo + wordmark en horizontal. Espacio de respeto = 1x. Sin gradientes, sin rotación, sin contornos.'],
        ['06', 'Voz', 'Arqueólogos, no "usuarios". Metodologías por nombre (Andrefsky, Aschero). Piezas reales, no iconos.'],
      ].map(([k, v, d]) => (
        <div key={k} style={{background: AP.bg, padding:'28px 26px'}}>
          <Eye color={AP.mute} size={10}>{k}</Eye>
          <div style={{fontFamily:"'Fraunces', serif", fontSize: 24, fontWeight: 300, margin:'12px 0 8px', letterSpacing:'-0.01em'}}>{v}</div>
          <div style={{fontSize: 13, color: AP.dim, lineHeight: 1.55}}>{d}</div>
        </div>
      ))}
    </div>

    <div style={{marginTop: 72, paddingTop: 40, borderTop: `1px solid ${AP.line}`, display:'grid', gridTemplateColumns:'1fr 1fr', gap: 56}}>
      <div>
        <Eye>Entregables</Eye>
        <ul style={{margin:'18px 0 0', padding:'0 0 0 20px', fontSize: 14, color: AP.text, lineHeight: 2}}>
          <li>Logo SVG — 4 variantes (color, mono oscuro, mono claro, solo símbolo)</li>
          <li>tokens.css — variables CSS para producción</li>
          <li>Tableros HTML — este brand kit (3 docs)</li>
          <li>Guía de voz — do's & don'ts aplicados</li>
        </ul>
      </div>
      <div>
        <Eye>Próximos pasos sugeridos</Eye>
        <ul style={{margin:'18px 0 0', padding:'0 0 0 20px', fontSize: 14, color: AP.dim, lineHeight: 2}}>
          <li>Integrar tokens.css en la webapp actual</li>
          <li>Reemplazar wordmark actual por el nuevo lockup</li>
          <li>Producir favicon multitamaño (.ico + .png 32/180/512)</li>
          <li>Template de informe CMN con la identidad aplicada</li>
        </ul>
      </div>
    </div>
  </Frame>
);

window.A01_Construction = A01_Construction;
window.A02_Webapp = A02_Webapp;
window.A03_Social = A03_Social;
window.A04_Stationery = A04_Stationery;
window.A05_Misuse = A05_Misuse;
window.A06_Tokens = A06_Tokens;
window.A07_Summary = A07_Summary;
