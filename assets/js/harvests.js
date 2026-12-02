/**
 * Strukturierte Labor- & Erntedaten pro Jahrgang (neuester Jahrgang zuerst).
 *
 * Hinweis: Die Original-Zertifikate (Bilder/PDFs) liegen ausschließlich im privaten Ordner
 * `Zertifikate/` und werden hier NICHT verlinkt oder veröffentlicht – die Website zeigt nur
 * die geprüften Qualitätswerte und erklärt sie verständlich.
 *
 * Für ein neues Erntejahr einfach ein weiteres Objekt am Anfang dieses Arrays ergänzen.
 */
export const HARVESTS = [
  {
    year: 2026,
    label: 'Ernte 2026',
    isFirstHarvest: true,
    analysisDate: '03.11.2026',
    location: 'Castelfranco di Sopra (AR), Toskana',
    mill: 'Frantoio Borgo Ricasoli · Sette Ponti Soc. Coop. Agricola',
    method: 'FOSS Laboranalyse',
    batchRef: '261024',
    productClass: 'Olio Extravergine di Oliva (EVO)',
    yieldKg: 95,
    yieldLitersApprox: 110,
    summaryNote:
      'Unsere allererste Ernte aus dem Herbst 2026 übertrifft alle EU-Grenzwerte für Extra-Vergine-Olivenöl deutlich: extrem niedrige Säure, außergewöhnlich frische Peroxidwerte und ein hoher Gehalt an natürlichen Polyphenolen und Vitamin E.',

    highlights: [
      {
        key: 'Acidità',
        title: 'Freie Fettsäuren (Säuregehalt)',
        italianName: 'Acidità (% Ölsäure)',
        value: 0.10,
        displayValue: '0,10 %',
        unit: '% Ölsäure',
        benchmarkLabel: 'EU-Grenzwert für Extra Vergine: max. 0,80 %',
        barPercent: 12.5,
        barMode: 'lower-is-better',
        badge: '8× unter EU-Limit',
        explanation:
          'Der wichtigste Indikator für gesunde Früchte und schnelle Pressung. Je niedriger die Säure, desto schonender wurden die Oliven geerntet und direkt verarbeitet. 0,10 % ist Spitzenklasse.'
      },
      {
        key: 'Perossidi',
        title: 'Frische & Oxidationsschutz',
        italianName: 'Perossidi (Peroxidzahl)',
        value: 5.65,
        displayValue: '5,65',
        unit: 'meq O₂/kg',
        benchmarkLabel: 'EU-Grenzwert für Extra Vergine: max. 20,00',
        barPercent: 28.25,
        barMode: 'lower-is-better',
        badge: 'Extrem frisch',
        explanation:
          'Zeigt, wie wenig das Öl mit Sauerstoff reagiert hat. Ein niedriger Wert unter 10 beweist frische, unbeschädigte Oliven und eine saubere Kaltpressung unter Ausschluss von Hitze.'
      },
      {
        key: 'PolifenoliTOT',
        title: 'Polyphenole (Antioxidantien)',
        italianName: 'Polifenoli TOT',
        value: 385.93,
        displayValue: '385,93',
        unit: 'mg/kg',
        benchmarkLabel: 'EU-Health-Claim ab 250 mg/kg · Premium-Bereich > 300',
        barPercent: 77,
        barMode: 'higher-is-better',
        badge: 'Reich an Antioxidantien',
        explanation:
          'Natürliche Pflanzenstoffe, die das Öl haltbar machen und ihm die typisch toskanische Pfeffrigkeit und feine Bitternote verleihen. Sie schützen Blutfette nachweislich vor oxidativem Stress.'
      },
      {
        key: 'Alfatocoferolo',
        title: 'Vitamin E (Alpha-Tocopherol)',
        italianName: 'Alfatocoferolo',
        value: 461.03,
        displayValue: '461,03',
        unit: 'mg/kg',
        benchmarkLabel: 'Gesamt-Tocopherole (FOSS): 401,02 mg/kg',
        barPercent: 84,
        barMode: 'higher-is-better',
        badge: 'Hohes Vitamin E',
        explanation:
          'Tocopherole sind fettlösliches Vitamin E – ein natürlicher Zellschutz für unseren Körper und gleichzeitig ein eingebauter Frische-Schutz für das Olivenöl selbst.'
      },
      {
        key: 'AcOleico',
        title: 'Ölsäure (Omega-9)',
        italianName: 'Acido Oleico',
        value: 75.94,
        displayValue: '75,94 %',
        unit: '% der Fettsäuren',
        benchmarkLabel: 'Zulässiger Referenzbereich: 55,00 – 83,00 %',
        barPercent: 74.8,
        barMode: 'in-range',
        badge: 'Herzgesund & stabil',
        explanation:
          'Eine einfach ungesättigte Fettsäure, die das Öl besonders hitzestabil und bekömmlich macht. Mit fast 76 % liegt unsere Ernte ideal im oberen toskanischen Qualitätsbereich.'
      },
      {
        key: 'EsteriEtilici',
        title: 'Reinheit & Kaltextraktion',
        italianName: 'Esteri Etilici & UV-Werte',
        value: 9.23,
        displayValue: '9,23',
        unit: 'mg/kg Ethylester',
        benchmarkLabel: 'EU-EVO-Limit: ≤ 35 mg/kg · K232: 1,45 (≤ 2,50) · K270: 0,13 (≤ 0,22) · ΔK: 0,00',
        barPercent: 26.4,
        barMode: 'lower-is-better',
        badge: 'Kaltgepresst & rein',
        explanation:
          'Niedrige Ethylester und makellose UV-Absorptionswerte (K232, K270, ΔK = 0,00) schließen Gärung der Oliven oder jede industrielle Nachbehandlung zuverlässig aus.'
      }
    ],

    allParameters: [
      {
        category: 'Qualität, Frische & UV-Reinheit',
        name: 'Acidità',
        germanName: 'Freie Fettsäuren (Säuregehalt)',
        value: '0,10',
        unit: '% Ac. Oleico',
        min: '0,00',
        max: '0,80',
        note: 'Spitzenwert (weit unter 0,80 %)'
      },
      {
        category: 'Qualität, Frische & UV-Reinheit',
        name: 'Perossidi',
        germanName: 'Peroxidzahl (Primäroxidation)',
        value: '5,65',
        unit: 'meq O₂/kg',
        min: '0,00',
        max: '20,00',
        note: 'Sehr frische, unbeschädigte Oliven'
      },
      {
        category: 'Qualität, Frische & UV-Reinheit',
        name: 'K232',
        germanName: 'UV-Absorption 232 nm',
        value: '1,45',
        unit: '–',
        min: '0,00',
        max: '2,50',
        note: 'Geringe Primäroxidation'
      },
      {
        category: 'Qualität, Frische & UV-Reinheit',
        name: 'K270',
        germanName: 'UV-Absorption 270 nm',
        value: '0,13',
        unit: '–',
        min: '0,00',
        max: '0,22',
        note: 'Keine Raffination oder Alterung'
      },
      {
        category: 'Qualität, Frische & UV-Reinheit',
        name: 'DeltaK',
        germanName: 'UV-Spektraldifferenz (ΔK)',
        value: '0,00',
        unit: '–',
        min: '0,00',
        max: '0,01',
        note: 'Reines, unvermischtes Extra Vergine'
      },
      {
        category: 'Antioxidantien & Reinheitsester',
        name: 'PolifenoliTOT',
        germanName: 'Polyphenole gesamt',
        value: '385,93',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: 'EU Health Claim ab 250 mg/kg'
      },
      {
        category: 'Antioxidantien & Reinheitsester',
        name: 'Alfatocoferolo',
        germanName: 'Alpha-Tocopherol (Vitamin E)',
        value: '461,03',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: 'Natürliches Antioxidans'
      },
      {
        category: 'Antioxidantien & Reinheitsester',
        name: 'TocoferoliTOT',
        germanName: 'Tocopherole gesamt',
        value: '401,02',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: 'FOSS-Einzelkalibrierung'
      },
      {
        category: 'Antioxidantien & Reinheitsester',
        name: 'EsteriMetilici',
        germanName: 'Fettsäuremethylester',
        value: '3,37',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: 'Sehr niedrig'
      },
      {
        category: 'Antioxidantien & Reinheitsester',
        name: 'EsteriEtilici',
        germanName: 'Fettsäureethylester',
        value: '9,23',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: 'EU-EVO-Grenzwert ≤ 35 mg/kg'
      },
      {
        category: 'Antioxidantien & Reinheitsester',
        name: 'EsteriMetilEtilici',
        germanName: 'Methyl- & Ethylester gesamt',
        value: '13,89',
        unit: 'mg/kg',
        min: '0,00',
        max: '75,00',
        note: 'Saubere, nicht gegorene Ernte'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcPalmitico',
        germanName: 'Palmitinsäure (C16:0)',
        value: '13,20',
        unit: '%',
        min: '7,50',
        max: '20,00',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcPalmitoleico',
        germanName: 'Palmitoleinsäure (C16:1)',
        value: '1,02',
        unit: '%',
        min: '0,30',
        max: '3,50',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcEptadecanoico',
        germanName: 'Margarinsäure (C17:0)',
        value: '0,10',
        unit: '%',
        min: '0,00',
        max: '0,30',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcEpadecenoico',
        germanName: 'Heptadecensäure (C17:1)',
        value: '0,11',
        unit: '%',
        min: '0,00',
        max: '0,30',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcStearico',
        germanName: 'Stearinsäure (C18:0)',
        value: '1,87',
        unit: '%',
        min: '0,50',
        max: '5,00',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcOleico',
        germanName: 'Ölsäure / Omega-9 (C18:1)',
        value: '75,94',
        unit: '%',
        min: '55,00',
        max: '83,00',
        note: 'Hauptfettsäure, sehr stabil'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcLinoleico',
        germanName: 'Linolsäure / Omega-6 (C18:2)',
        value: '6,20',
        unit: '%',
        min: '3,50',
        max: '21,00',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcLinolenico',
        germanName: 'Alpha-Linolensäure / Omega-3 (C18:3)',
        value: '0,71',
        unit: '%',
        min: '0,00',
        max: '1,00',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcArachico',
        germanName: 'Arachinsäure (C20:0)',
        value: '0,32',
        unit: '%',
        min: '0,00',
        max: '0,60',
        note: 'Im Normbereich'
      },
      {
        category: 'Fettsäureprofil',
        name: 'AcEicosenoico',
        germanName: 'Gadoleinsäure (C20:1)',
        value: '0,27',
        unit: '%',
        min: '0,00',
        max: '0,40',
        note: 'Im Normbereich'
      }
    ]
  }
];
