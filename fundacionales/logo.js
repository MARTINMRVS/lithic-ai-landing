// Logo — 4 opciones para Lithic AI
// Paleta fijada: A · Bronce Calibrado  |  Tipo: Fraunces × Inter × JetBrains Mono

const LG = {
  bg: '#0a0a0b',
  surface: '#121214',
  surfaceHi: '#1a1a1e',
  line: '#26262b',
  text: '#e8e6e1',
  dim: '#a6a29a',
  mute: '#6b6860',
  bronze: '#c8956c',
  bronzeHi: '#d9a684',
  light: '#fafaf8',
  lightLine: '#d9d6cd',
  lightText: '#1a1a1c',
};

// ─────────────────── LOGO A · Icono abstracto + wordmark ───────────────────
// Concepto: fracture lines / líneas de percusión en una forma nuclear (núcleo lítico).
// Tres líneas convergen a un punto de impacto — la "firma" diagnóstica que deja un talón.
const LogoA = ({ size = 48, color = LG.text, accent = LG.bronze, mono }) => {
  const c = mono ? color : color;
  const a = mono ? color : accent;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* núcleo: forma pentagonal asimétrica como lasca */}
      <path d="M24 4 L41 14 L38 36 L13 42 L6 22 Z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
      {/* líneas de percusión convergentes hacia el talón */}
      <path d="M24 4 L18 22" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M41 14 L21 23" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 22 L17 24" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="19" cy="23" r="1.8" fill={a} />
    </svg>
  );
};

// ─────────────────── LOGO B · Lettermark ───────────────────
// L con muesca diagonal — percusión aplicada sobre la letra.
const LogoB = ({ size = 48, color = LG.text, accent = LG.bronze, mono }) => {
  const c = color;
  const a = mono ? color : accent;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <rect x="2" y="2" width="44" height="44" stroke={c} strokeWidth="1.2" />
      {/* L */}
      <path d="M14 11 L14 34 L30 34" stroke={c} strokeWidth="2.4" strokeLinecap="square" />
      {/* muesca / lasca removida */}
      <path d="M30 34 L37 27 L30 27 Z" fill={a} />
      <path d="M37 27 L33 22" stroke={a} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
};

// ─────────────────── LOGO C · Icono figurativo ───────────────────
// Silueta de punta de proyectil estilizada (tipo "cola de pescado"),
// con línea horizontal de escala ─ referencia directa pero contenida.
const LogoC = ({ size = 48, color = LG.text, accent = LG.bronze, mono }) => {
  const c = color;
  const a = mono ? color : accent;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* punta */}
      <path d="M24 5
               C 20 12, 18 20, 18 28
               C 18 34, 20 38, 21 40
               L 24 43
               L 27 40
               C 28 38, 30 34, 30 28
               C 30 20, 28 12, 24 5 Z"
            fill={c} />
      {/* filo central: línea clara que divide la pieza (arista) */}
      <line x1="24" y1="7" x2="24" y2="41" stroke={LG.bg} strokeWidth="0.6" opacity="0.5" />
      {/* pedúnculo / acanaladura basal en el acento */}
      <path d="M22 40 L24 43 L26 40" stroke={a} strokeWidth="1" fill="none" />
      {/* marca de escala horizontal */}
      <line x1="8" y1="45" x2="40" y2="45" stroke={a} strokeWidth="0.8" />
      <line x1="8" y1="43" x2="8" y2="47" stroke={a} strokeWidth="0.8" />
      <line x1="40" y1="43" x2="40" y2="47" stroke={a} strokeWidth="0.8" />
    </svg>
  );
};

// ─────────────────── LOGO D · Wordmark puro ───────────────────
const LogoDMark = ({ color = LG.text, accent = LG.bronze, size = 38, mono }) => {
  const a = mono ? color : accent;
  return (
    <span style={{
      fontFamily: "'Fraunces', serif",
      fontSize: size, fontWeight: 300,
      letterSpacing: '-0.025em', color,
      display: 'inline-flex', alignItems: 'baseline', gap: size * 0.14,
      lineHeight: 1,
    }}>
      Lithic<span style={{fontStyle:'italic', color: a, fontWeight: 400}}>ai</span>
      <span style={{width: 5, height: 5, background: a, display:'inline-block', transform: 'translateY(-2px)'}} />
    </span>
  );
};

// ─────────────────── Wordmark estándar para A/B/C ───────────────────
const LtWM = ({ color = LG.text, accent = LG.bronze, size = 30, mono }) => {
  const a = mono ? color : accent;
  return (
    <span style={{
      fontFamily: "'Fraunces', serif", fontWeight: 400,
      fontSize: size, letterSpacing: '-0.015em', color,
      display:'inline-flex', alignItems:'baseline', gap: size * 0.32,
      lineHeight: 1,
    }}>
      <span>Lithic</span>
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: size * 0.4, letterSpacing: '0.2em',
        color: a, textTransform:'uppercase', fontWeight: 500,
        transform: 'translateY(-0.18em)',
      }}>AI</span>
    </span>
  );
};

// ─────────────────── Lockup helpers ───────────────────
const Lockup = ({ Icon, wordmark: Wm, color, accent, iconSize = 46, mono, vertical }) => {
  if (Wm === 'D') {
    return <LogoDMark color={color} accent={accent} size={iconSize * 0.82} mono={mono} />;
  }
  return (
    <div style={{
      display:'inline-flex',
      flexDirection: vertical ? 'column' : 'row',
      alignItems: vertical ? 'center' : 'center',
      gap: vertical ? 14 : 14,
    }}>
      <Icon size={iconSize} color={color} accent={accent} mono={mono} />
      <LtWM color={color} accent={accent} size={iconSize * 0.58} mono={mono} />
    </div>
  );
};

// ─────────────────── Logo card ───────────────────
const LogoCard = ({ id, name, concept, rationale, tradeoff, Icon, wordmarkKind, recommended }) => {
  return (
    <div style={{
      border:`1px solid ${recommended ? 'rgba(200,149,108,0.45)' : LG.line}`,
      background: recommended ? 'linear-gradient(180deg, rgba(200,149,108,0.04), transparent 30%)' : 'transparent',
      position:'relative',
      display:'flex', flexDirection:'column',
    }}>
      {recommended && (
        <div style={{position:'absolute', top:-1, right:-1, background: LG.bronze, color:'#1a1208',
          padding:'5px 10px', fontFamily:"'JetBrains Mono', monospace", fontSize: 9,
          letterSpacing:'0.16em', textTransform:'uppercase', fontWeight: 600}}>Recomendada</div>
      )}
      {/* header */}
      <div style={{padding:'24px 28px 20px'}}>
        <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10, letterSpacing:'0.24em', textTransform:'uppercase', color: LG.bronze}}>Opción {id}</div>
        <h3 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 28, letterSpacing:'-0.02em', margin:'8px 0 4px', color: LG.text}}>{name}</h3>
        <div style={{fontSize: 12, color: LG.dim, lineHeight: 1.6, marginTop: 8, minHeight: 34}}>{concept}</div>
      </div>

      {/* HERO lockup sobre oscuro */}
      <div style={{
        background: LG.bg,
        borderTop:`1px solid ${LG.line}`, borderBottom:`1px solid ${LG.line}`,
        padding:'64px 28px', display:'flex', justifyContent:'center', alignItems:'center', minHeight: 200,
      }}>
        <Lockup Icon={Icon} wordmark={wordmarkKind} color={LG.text} accent={LG.bronze} iconSize={56} />
      </div>

      {/* variantes en grid */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 1, background: LG.line, borderBottom: `1px solid ${LG.line}`}}>
        <div style={{background: LG.light, padding:'32px 20px', display:'flex', justifyContent:'center', alignItems:'center'}}>
          <Lockup Icon={Icon} wordmark={wordmarkKind} color={LG.lightText} accent={LG.bronze} iconSize={36} />
        </div>
        <div style={{background: LG.bg, padding:'32px 20px', display:'flex', justifyContent:'center', alignItems:'center'}}>
          <Lockup Icon={Icon} wordmark={wordmarkKind} color={LG.text} accent={LG.text} iconSize={36} mono />
        </div>
        <div style={{background: LG.light, padding:'32px 20px', display:'flex', justifyContent:'center', alignItems:'center'}}>
          <Lockup Icon={Icon} wordmark={wordmarkKind} color={LG.lightText} accent={LG.lightText} iconSize={36} mono />
        </div>
        <div style={{background: LG.surface, padding:'20px', display:'flex', alignItems:'center', justifyContent:'space-around'}}>
          {/* favicon crops */}
          {wordmarkKind === 'D' ? (
            <>
              <div style={{width: 32, height: 32, background: LG.bronze, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Fraunces', serif", fontSize: 22, fontWeight: 500, color: LG.bg}}>L</div>
              <div style={{width: 16, height: 16, background: LG.bronze, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Fraunces', serif", fontSize: 11, fontWeight: 500, color: LG.bg}}>L</div>
            </>
          ) : (
            <>
              <div style={{width: 32, height: 32, background: LG.bg, display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon size={26} color={LG.text} accent={LG.bronze} />
              </div>
              <div style={{width: 16, height: 16, background: LG.bg, display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon size={14} color={LG.text} accent={LG.bronze} />
              </div>
            </>
          )}
        </div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 0, borderBottom: `1px solid ${LG.line}`}}>
        {['Claro', 'Oscuro mono', 'Claro mono', 'Favicon 32/16'].map((l, i) => (
          <div key={l} style={{padding:'8px 10px', fontSize: 9, fontFamily:"'JetBrains Mono', monospace", color: LG.mute, letterSpacing:'0.14em', textTransform:'uppercase', borderRight: i < 3 ? `1px solid ${LG.line}` : 'none'}}>{l}</div>
        ))}
      </div>

      {/* rationale */}
      <div style={{padding:'22px 28px 26px', display:'grid', gridTemplateColumns:'1fr 1fr', gap: 24}}>
        <div>
          <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 9, letterSpacing:'0.2em', textTransform:'uppercase', color: LG.bronze, marginBottom: 10}}>A favor</div>
          <p style={{margin:0, fontSize: 12, color: LG.dim, lineHeight: 1.6}}>{rationale}</p>
        </div>
        <div>
          <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 9, letterSpacing:'0.2em', textTransform:'uppercase', color: '#d97c7c', marginBottom: 10}}>Tradeoff</div>
          <p style={{margin:0, fontSize: 12, color: LG.dim, lineHeight: 1.6}}>{tradeoff}</p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────── Intro ───────────────────
const LogoIntro = () => (
  <div style={{background: LG.bg, padding:'72px 80px', minHeight:'100%', fontFamily:"'Inter', sans-serif"}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 80}}>
      <LtWM color={LG.text} accent={LG.bronze} size={24} />
      <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.24em', textTransform:'uppercase', color: LG.bronze}}>Tablero · 02 de 03 · Logotipo</div>
    </div>

    <div style={{maxWidth: 820}}>
      <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.24em', textTransform:'uppercase', color: LG.bronze}}>Decisiones fijadas</div>
      <h1 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 88, lineHeight: 1.02, letterSpacing:'-0.03em', margin:'24px 0 0'}}>
        Cuatro caminos<br/>
        <span style={{fontStyle:'italic', color: LG.bronze}}>para nombrar</span><br/>
        la herramienta.
      </h1>
      <p style={{fontSize: 16, lineHeight: 1.7, color: LG.dim, maxWidth: 640, marginTop: 36}}>
        Con la paleta Bronce Calibrado y el sistema tipográfico Fraunces × Inter × JetBrains Mono fijados,
        exploramos cuatro direcciones para el logo. Cada una responde una pregunta distinta: ¿qué tan abstracto?
        ¿qué tan arqueológico? ¿ícono o solo palabra?
      </p>
    </div>

    <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 1, marginTop: 80, border:`1px solid ${LG.line}`, background: LG.line}}>
      {[
        ['A', 'Abstracto', 'Líneas de percusión'],
        ['B', 'Lettermark', 'L con lasca'],
        ['C', 'Figurativo', 'Punta de proyectil'],
        ['D', 'Wordmark', 'Solo palabra'],
      ].map(([k, v, d]) => (
        <div key={k} style={{background: LG.bg, padding:'26px 24px'}}>
          <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10, letterSpacing:'0.24em', color: LG.bronze, textTransform:'uppercase'}}>Opción {k}</div>
          <div style={{fontFamily:"'Fraunces', serif", fontSize: 24, fontWeight: 300, margin:'14px 0 6px', letterSpacing:'-0.01em'}}>{v}</div>
          <div style={{fontSize: 12, color: LG.mute}}>{d}</div>
        </div>
      ))}
    </div>
  </div>
);

// ─────────────────── Grid principal ───────────────────
const LogoGrid = () => (
  <div style={{background: LG.bg, padding:'64px 72px', minHeight:'100%', fontFamily:"'Inter', sans-serif"}}>
    <div style={{marginBottom: 40}}>
      <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.24em', textTransform:'uppercase', color: LG.bronze}}>Las cuatro direcciones</div>
      <h2 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 54, lineHeight: 1.05, letterSpacing:'-0.02em', margin:'16px 0 0'}}>Lockup + variantes + favicon.</h2>
      <p style={{fontSize: 15, lineHeight: 1.6, color: LG.dim, maxWidth: 640, marginTop: 14}}>Cada logo se muestra en fondo oscuro, claro, monocromo oscuro, monocromo claro y crops de favicon (32 y 16 px). Si una variante falla a 16 px no es logo — es ilustración.</p>
    </div>

    <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 28}}>
      <LogoCard
        id="A" name="Núcleo lítico"
        concept="Lasca pentagonal con tres líneas de percusión convergiendo en el talón. Geometría derivada del diagrama tecno-morfológico."
        rationale="Abstracción útil: desde lejos lee como monograma técnico; desde cerca reconoce la silueta de una pieza lítica real. Sobrevive al crop de favicon. Escala bien a 12 px."
        tradeoff="Requiere que el espectador entienda el código arqueológico para ver el guiño. Riesgo: se confunda con un logo genérico 'tech abstract'."
        Icon={LogoA} wordmarkKind="A"
        recommended
      />
      <LogoCard
        id="B" name="Lasca removida"
        concept="Letra L mayúscula con una esquina fracturada en forma triangular — la muesca que deja una percusión. Encerrado en un cuadrado, muy sello institucional."
        rationale="El contenedor cuadrado comunica autoridad (museo, instituto, laboratorio). La muesca es el único detalle que lo separa de un monograma corporativo convencional."
        tradeoff="El cuadrado puede leer 'conservador'. Menos distintivo que A. Fuera de contexto, la muesca puede leerse como error de renderizado."
        Icon={LogoB} wordmarkKind="B"
      />
      <LogoCard
        id="C" name="Punta tipo cola-de-pescado"
        concept="Silueta arqueológica literal. Punta bifacial con pedúnculo y marca de escala horizontal — referencia directa a la lámina de publicación científica."
        rationale="Comunica el dominio instantáneamente. Para arqueólogos es casi un saludo. La marca de escala añade rigor de publicación."
        tradeoff="Demasiado literal. Restringe la marca al imaginario de 'puntas de proyectil' cuando Lithic procesa TODO lo lítico (lascas, núcleos, desechos). Pierde abstracción para futuras extensiones de producto."
        Icon={LogoC} wordmarkKind="C"
      />
      <LogoCard
        id="D" name="Wordmark puro"
        concept="Sin símbolo. 'Lithic' en Fraunces Light; 'ai' en itálica color bronce; un cuadrado bronce como diacrítico — el único gesto gráfico. Cero ilustración."
        rationale="Máxima madurez: deja que el nombre haga el trabajo. Típico de marcas tech respetadas (Linear, Vercel, Arc). El cuadrado como diacrítico es un sello memorable sin caer en ilustración."
        tradeoff="Renuncia al favicon fuerte — queda solo la L como mark. Exige que el nombre 'Lithic AI' se reconozca solo, sin ayuda visual. Requiere disciplina absoluta en aplicación."
        Icon={() => null} wordmarkKind="D"
      />
    </div>

    {/* Escala / construcción */}
    <div style={{marginTop: 56, paddingTop: 40, borderTop: `1px solid ${LG.line}`}}>
      <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.24em', textTransform:'uppercase', color: LG.bronze}}>Prueba de escala · Las 4 juntas</div>
      <h3 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 32, letterSpacing:'-0.02em', margin:'14px 0 28px'}}>De header a favicon.</h3>
      <div style={{border: `1px solid ${LG.line}`}}>
        {[64, 40, 24, 16].map((sz, i) => (
          <div key={sz} style={{
            display:'grid', gridTemplateColumns:'90px repeat(4, 1fr)',
            borderBottom: i < 3 ? `1px solid ${LG.line}` : 'none',
            alignItems:'center',
          }}>
            <div style={{padding:'20px 18px', fontFamily:"'JetBrains Mono', monospace", fontSize: 11, color: LG.bronze, letterSpacing:'0.08em', borderRight: `1px solid ${LG.line}`}}>{sz} px</div>
            {[
              { Icon: LogoA, wm: 'A' },
              { Icon: LogoB, wm: 'B' },
              { Icon: LogoC, wm: 'C' },
              { Icon: LogoDMark, wm: 'D' },
            ].map(({Icon, wm}, j) => (
              <div key={wm} style={{
                padding:'20px 18px',
                borderRight: j < 3 ? `1px solid ${LG.line}` : 'none',
                display:'flex', alignItems:'center', justifyContent: sz <= 24 ? 'center' : 'flex-start',
                minHeight: sz + 28,
              }}>
                {wm === 'D'
                  ? <LogoDMark size={sz * 0.82} color={LG.text} accent={LG.bronze} />
                  : <Lockup Icon={Icon} wordmark={wm} iconSize={sz} color={LG.text} accent={LG.bronze} />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>

    {/* Recomendación */}
    <div style={{marginTop: 56, paddingTop: 40, borderTop: `1px solid ${LG.line}`, display:'grid', gridTemplateColumns:'1fr 1.6fr', gap: 64}}>
      <div>
        <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 11, letterSpacing:'0.24em', textTransform:'uppercase', color: LG.bronze}}>Recomendación</div>
        <h3 style={{fontFamily:"'Fraunces', serif", fontWeight: 300, fontSize: 32, letterSpacing:'-0.02em', margin:'14px 0 18px'}}>Opción A, con D como reserva.</h3>
      </div>
      <div>
        <p style={{fontSize: 15, lineHeight: 1.7, color: LG.text, margin: 0}}>
          <strong style={{color: LG.bronze}}>A · Núcleo lítico</strong> es el mejor equilibrio: abstracto suficiente para no encasillar el producto, pero con un concepto real (líneas de percusión) que un arqueólogo va a leer inmediatamente. Sobrevive a favicon.
        </p>
        <p style={{fontSize: 14, lineHeight: 1.65, color: LG.dim, marginTop: 16}}>
          <strong style={{color: LG.text}}>D · Wordmark puro</strong> sería la segunda opción si preferís máxima madurez y nada de ilustración. C es demasiado literal; B es demasiado genérico. Si querés mezclar, podemos armar un sistema donde A es la marca principal y D su variante tipográfica para firmas de email / footers.
        </p>
      </div>
    </div>
  </div>
);

window.LogoIntro = LogoIntro;
window.LogoGrid = LogoGrid;
