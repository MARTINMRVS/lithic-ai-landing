// Root mount. Wraps everything in a DCCanvas with DCSections + DCArtboards.

function App() {
  const { DesignCanvas, DCSection, DCArtboard } = window;
  return (
    <DesignCanvas>
      <DCSection id="intro" title="00 · Brief">
        <DCArtboard id="intro" label="Brief del director creativo" width={1400} height={900}>
          <LtIntro />
        </DCArtboard>
      </DCSection>

      <DCSection id="personality" title="01 · Personalidad de marca">
        <DCArtboard id="personality" label="Arquetipos, tono, valores, do's & don'ts" width={1600} height={1100}>
          <LtPersonality />
        </DCArtboard>
      </DCSection>

      <DCSection id="palettes" title="02 · Paleta de color">
        <DCArtboard id="palettes" label="Cuatro paletas, cada una con mini-mockup" width={1700} height={2600}>
          <LtPalettes />
        </DCArtboard>
      </DCSection>

      <DCSection id="typography" title="03 · Tipografía">
        <DCArtboard id="typography" label="Tres combinaciones + escala propuesta" width={1500} height={3200}>
          <LtTypography />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
