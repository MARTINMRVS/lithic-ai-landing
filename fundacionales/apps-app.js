// App root — tablero aplicaciones
function AppsApp() {
  const { DesignCanvas, DCSection, DCArtboard } = window;
  return (
    <DesignCanvas>
      <DCSection id="construction" title="01 · Construcción y clear space">
        <DCArtboard id="construction" label="Grilla, anclas, respeto" width={1500} height={1000}>
          <A01_Construction />
        </DCArtboard>
      </DCSection>
      <DCSection id="webapp" title="02 · Webapp · header + dashboard">
        <DCArtboard id="webapp" label="La identidad aplicada al producto" width={1400} height={1100}>
          <A02_Webapp />
        </DCArtboard>
      </DCSection>
      <DCSection id="social" title="03 · Favicon y avatares">
        <DCArtboard id="social" label="De 16 px a 400 px · tabs, social, LinkedIn" width={1500} height={1000}>
          <A03_Social />
        </DCArtboard>
      </DCSection>
      <DCSection id="stationery" title="04 · Papelería">
        <DCArtboard id="stationery" label="Firma de email y business card" width={1500} height={900}>
          <A04_Stationery />
        </DCArtboard>
      </DCSection>
      <DCSection id="misuse" title="05 · Uso correcto · incorrecto">
        <DCArtboard id="misuse" label="Do's & don'ts" width={1500} height={720}>
          <A05_Misuse />
        </DCArtboard>
      </DCSection>
      <DCSection id="tokens" title="06 · Design tokens">
        <DCArtboard id="tokens" label="CSS variables listas para producción" width={1500} height={1000}>
          <A06_Tokens />
        </DCArtboard>
      </DCSection>
      <DCSection id="summary" title="07 · Resumen y entregables">
        <DCArtboard id="summary" label="Cierre del brand kit" width={1500} height={1000}>
          <A07_Summary />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<AppsApp />);
