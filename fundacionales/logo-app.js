// Root mount — tablero logo
function LogoApp() {
  const { DesignCanvas, DCSection, DCArtboard } = window;
  return (
    <DesignCanvas>
      <DCSection id="intro" title="00 · Brief del logo">
        <DCArtboard id="intro" label="Decisiones fijadas" width={1400} height={900}>
          <LogoIntro />
        </DCArtboard>
      </DCSection>
      <DCSection id="grid" title="01 · Las cuatro opciones">
        <DCArtboard id="grid" label="Lockup · variantes · favicon · escala" width={1700} height={2600}>
          <LogoGrid />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<LogoApp />);
