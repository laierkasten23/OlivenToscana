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
    label: {
      de: 'Ernte 2026',
      it: 'Raccolta 2026',
      en: '2026 Harvest'
    },
    isFirstHarvest: true,
    analysisDate: '03.11.2026',
    location: {
      de: 'Castelfranco di Sopra (AR), Toskana',
      it: 'Castelfranco di Sopra (AR), Toscana',
      en: 'Castelfranco di Sopra (AR), Tuscany'
    },
    mill: 'Frantoio Borgo Ricasoli · Sette Ponti Soc. Coop. Agricola',
    method: {
      de: 'FOSS Laboranalyse',
      it: 'Analisi di laboratorio FOSS',
      en: 'FOSS Lab Analysis'
    },
    batchRef: '261024',
    productClass: 'Olio Extravergine di Oliva (EVO)',
    yieldKg: 95,
    yieldLitersApprox: 110,
    summaryNote: {
      de: 'Unsere allererste Ernte aus dem Herbst 2026 übertrifft alle EU-Grenzwerte für Extra-Vergine-Olivenöl deutlich: extrem niedrige Säure, außergewöhnlich frische Peroxidwerte und ein hoher Gehalt an natürlichen Polyphenolen und Vitamin E.',
      it: 'La nostra primissima raccolta dell’autunno 2026 supera nettamente tutti i limiti UE per l’Olio Extravergine: acidità bassissima, perossidi eccezionalmente freschi e un elevato contenuto di polifenoli naturali e vitamina E.',
      en: 'Our very first harvest from autumn 2026 comfortably beats every EU threshold for Extra Virgin Olive Oil: ultra-low acidity, remarkably fresh peroxide values, and high levels of natural polyphenols and vitamin E.'
    },

    highlights: [
      {
        key: 'Acidità',
        title: {
          de: 'Freie Fettsäuren (Säuregehalt)',
          it: 'Acidità libera',
          en: 'Free Fatty Acids (Acidity)'
        },
        labName: 'Acidità (% Acido Oleico)',
        value: 0.10,
        displayValue: { de: '0,10 %', it: '0,10 %', en: '0.10%' },
        unit: { de: '% Ölsäure', it: '% acido oleico', en: '% oleic acid' },
        benchmarkLabel: {
          de: 'EU-Grenzwert für Extra Vergine: max. 0,80 %',
          it: 'Limite UE Extravergine: max. 0,80 %',
          en: 'EU Extra Virgin limit: max. 0.80%'
        },
        barPercent: 12.5,
        barMode: 'lower-is-better',
        badge: {
          de: '8× unter EU-Limit',
          it: '8× sotto il limite UE',
          en: '8× below EU limit'
        },
        explanation: {
          de: 'Der wichtigste Indikator für gesunde Früchte und schnelle Pressung. Je niedriger die Säure, desto schonender wurden die Oliven geerntet und direkt verarbeitet. 0,10 % ist Spitzenklasse.',
          it: 'L’indicatore principale di olive sane e molitura rapida. Più bassa è l’acidità, più delicata è stata la raccolta e immediata la lavorazione. Lo 0,10 % è un livello eccellente.',
          en: 'The primary indicator of healthy olives and prompt pressing. The lower the acidity, the more carefully the fruit was picked and milled. 0.10% is top-tier.'
        }
      },
      {
        key: 'Perossidi',
        title: {
          de: 'Frische & Oxidationsschutz',
          it: 'Numero di perossidi (Freschezza)',
          en: 'Freshness & Oxidation'
        },
        labName: 'Perossidi',
        value: 5.65,
        displayValue: { de: '5,65', it: '5,65', en: '5.65' },
        unit: 'meq O₂/kg',
        benchmarkLabel: {
          de: 'EU-Grenzwert für Extra Vergine: max. 20,00',
          it: 'Limite UE Extravergine: max. 20,00',
          en: 'EU Extra Virgin limit: max. 20.00'
        },
        barPercent: 28.25,
        barMode: 'lower-is-better',
        badge: {
          de: 'Extrem frisch',
          it: 'Estremamente fresco',
          en: 'Exceptionally fresh'
        },
        explanation: {
          de: 'Zeigt, wie wenig das Öl mit Sauerstoff reagiert hat. Ein niedriger Wert unter 10 beweist frische, unbeschädigte Oliven und eine saubere Kaltpressung unter Ausschluss von Hitze.',
          it: 'Indica quanto poco l’olio abbia reagito con l’ossigeno. Un valore sotto 10 dimostra olive integre e fresche ed una spremitura a freddo pulita.',
          en: 'Measures how little the oil has oxidized. A low score well below 10 proves fresh, undamaged olives and clean cold extraction without excess heat.'
        }
      },
      {
        key: 'PolifenoliTOT',
        title: {
          de: 'Polyphenole (Antioxidantien)',
          it: 'Polifenoli totali (Antiossidanti)',
          en: 'Polyphenols (Antioxidants)'
        },
        labName: 'Polifenoli TOT',
        value: 385.93,
        displayValue: { de: '385,93', it: '385,93', en: '385.93' },
        unit: 'mg/kg',
        benchmarkLabel: {
          de: 'EU-Health-Claim ab 250 mg/kg · Premium-Bereich > 300',
          it: 'Claim salutistico UE da 250 mg/kg · Fascia premium > 300',
          en: 'EU health claim from 250 mg/kg · Premium tier > 300'
        },
        barPercent: 77,
        barMode: 'higher-is-better',
        badge: {
          de: 'Reich an Antioxidantien',
          it: 'Ricco di antiossidanti',
          en: 'Rich in antioxidants'
        },
        explanation: {
          de: 'Natürliche Pflanzenstoffe, die das Öl haltbar machen und ihm die typisch toskanische Pfeffrigkeit und feine Bitternote verleihen. Sie schützen Blutfette nachweislich vor oxidativem Stress.',
          it: 'Composti vegetali naturali che conservano l’olio nel tempo e gli donano il tipico piccante toscano e una nota amara equilibrata. Proteggono i lipidi ematici dallo stress ossidativo.',
          en: 'Natural plant compounds that preserve the oil and create the signature Tuscan peppery finish and gentle bitterness while protecting blood lipids from oxidative stress.'
        }
      },
      {
        key: 'Alfatocoferolo',
        title: {
          de: 'Vitamin E (Alpha-Tocopherol)',
          it: 'Vitamina E (Alfa-tocoferolo)',
          en: 'Vitamin E (Alpha-Tocopherol)'
        },
        labName: 'Alfatocoferolo',
        value: 461.03,
        displayValue: { de: '461,03', it: '461,03', en: '461.03' },
        unit: 'mg/kg',
        benchmarkLabel: {
          de: 'Gesamt-Tocopherole (FOSS): 401,02 mg/kg',
          it: 'Tocoferoli totali (FOSS): 401,02 mg/kg',
          en: 'Total tocopherols (FOSS): 401.02 mg/kg'
        },
        barPercent: 84,
        barMode: 'higher-is-better',
        badge: {
          de: 'Hohes Vitamin E',
          it: 'Alta Vitamina E',
          en: 'High Vitamin E'
        },
        explanation: {
          de: 'Tocopherole sind fettlösliches Vitamin E – ein natürlicher Zellschutz für unseren Körper und gleichzeitig ein eingebauter Frische-Schutz für das Olivenöl selbst.',
          it: 'I tocoferoli rappresentano la vitamina E liposolubile: una protezione cellulare naturale per l’organismo e al tempo stesso una difesa naturale per la freschezza dell’olio.',
          en: 'Tocopherols are fat-soluble vitamin E — natural cellular protection for our bodies and a built-in shelf-life shield for the olive oil itself.'
        }
      },
      {
        key: 'AcOleico',
        title: {
          de: 'Ölsäure (Omega-9)',
          it: 'Acido oleico (Omega-9)',
          en: 'Oleic Acid (Omega-9)'
        },
        labName: 'Acido Oleico',
        value: 75.94,
        displayValue: { de: '75,94 %', it: '75,94 %', en: '75.94%' },
        unit: { de: '% der Fettsäuren', it: '% degli acidi grassi', en: '% of fatty acids' },
        benchmarkLabel: {
          de: 'Zulässiger Referenzbereich: 55,00 – 83,00 %',
          it: 'Intervallo di riferimento: 55,00 – 83,00 %',
          en: 'Official reference range: 55.00 – 83.00%'
        },
        barPercent: 74.8,
        barMode: 'in-range',
        badge: {
          de: 'Herzgesund & stabil',
          it: 'Stabile & salutare',
          en: 'Heart-healthy & stable'
        },
        explanation: {
          de: 'Eine einfach ungesättigte Fettsäure, die das Öl besonders hitzestabil und bekömmlich macht. Mit fast 76 % liegt unsere Ernte ideal im oberen toskanischen Qualitätsbereich.',
          it: 'Un acido grasso monoinsaturo che rende l’olio particolarmente digeribile e stabile al calore. Con quasi il 76 % la nostra raccolta si colloca nella fascia alta toscana.',
          en: 'A monounsaturated fatty acid that makes the oil highly digestible and heat-stable. At nearly 76%, our harvest sits right in the upper Tuscan quality range.'
        }
      },
      {
        key: 'EsteriEtilici',
        title: {
          de: 'Reinheit & Kaltextraktion',
          it: 'Purezza & Estrazione a freddo',
          en: 'Purity & Cold Extraction'
        },
        labName: 'Esteri Etilici & Spettrofotometria UV',
        value: 9.23,
        displayValue: { de: '9,23', it: '9,23', en: '9.23' },
        unit: { de: 'mg/kg Ethylester', it: 'mg/kg esteri etilici', en: 'mg/kg ethyl esters' },
        benchmarkLabel: {
          de: 'EU-EVO-Limit: ≤ 35 mg/kg · K232: 1,45 (≤ 2,50) · K270: 0,13 (≤ 0,22) · ΔK: 0,00',
          it: 'Limite UE EVO: ≤ 35 mg/kg · K232: 1,45 (≤ 2,50) · K270: 0,13 (≤ 0,22) · ΔK: 0,00',
          en: 'EU EVO limit: ≤ 35 mg/kg · K232: 1.45 (≤ 2.50) · K270: 0.13 (≤ 0.22) · ΔK: 0.00'
        },
        barPercent: 26.4,
        barMode: 'lower-is-better',
        badge: {
          de: 'Kaltgepresst & rein',
          it: 'Spremuto a freddo & puro',
          en: 'Cold-pressed & pure'
        },
        explanation: {
          de: 'Niedrige Ethylester und makellose UV-Absorptionswerte (K232, K270, ΔK = 0,00) schließen Gärung der Oliven oder jede industrielle Nachbehandlung zuverlässig aus.',
          it: 'Bassi esteri etilici e valori UV impeccabili (K232, K270, ΔK = 0,00) escludono fermentazioni delle olive o qualsiasi trattamento industriale.',
          en: 'Low ethyl esters and spotless UV spectrophotometry (K232, K270, ΔK = 0.00) reliably rule out fruit fermentation or any industrial refining.'
        }
      }
    ],

    allParameters: [
      {
        category: {
          de: 'Qualität, Frische & UV-Reinheit',
          it: 'Qualità, Freschezza & Purezza UV',
          en: 'Quality, Freshness & UV Purity'
        },
        name: 'Acidità',
        displayName: {
          de: 'Freie Fettsäuren (Säuregehalt)',
          it: 'Acidità libera',
          en: 'Free fatty acids (Acidity)'
        },
        value: '0,10',
        unit: '% Ac. Oleico',
        min: '0,00',
        max: '0,80',
        note: {
          de: 'Spitzenwert (weit unter 0,80 %)',
          it: 'Valore eccellente (ben sotto 0,80 %)',
          en: 'Top-tier value (far below 0.80%)'
        }
      },
      {
        category: {
          de: 'Qualität, Frische & UV-Reinheit',
          it: 'Qualità, Freschezza & Purezza UV',
          en: 'Quality, Freshness & UV Purity'
        },
        name: 'Perossidi',
        displayName: {
          de: 'Peroxidzahl (Primäroxidation)',
          it: 'Numero di perossidi',
          en: 'Peroxide value (Primary oxidation)'
        },
        value: '5,65',
        unit: 'meq O₂/kg',
        min: '0,00',
        max: '20,00',
        note: {
          de: 'Sehr frische, unbeschädigte Oliven',
          it: 'Olive freschissime e integre',
          en: 'Very fresh, undamaged olives'
        }
      },
      {
        category: {
          de: 'Qualität, Frische & UV-Reinheit',
          it: 'Qualità, Freschezza & Purezza UV',
          en: 'Quality, Freshness & UV Purity'
        },
        name: 'K232',
        displayName: {
          de: 'UV-Absorption 232 nm',
          it: 'Assorbimento UV K232',
          en: 'UV absorbance at 232 nm'
        },
        value: '1,45',
        unit: '–',
        min: '0,00',
        max: '2,50',
        note: {
          de: 'Geringe Primäroxidation',
          it: 'Bassa ossidazione primaria',
          en: 'Low primary oxidation'
        }
      },
      {
        category: {
          de: 'Qualität, Frische & UV-Reinheit',
          it: 'Qualità, Freschezza & Purezza UV',
          en: 'Quality, Freshness & UV Purity'
        },
        name: 'K270',
        displayName: {
          de: 'UV-Absorption 270 nm',
          it: 'Assorbimento UV K270',
          en: 'UV absorbance at 270 nm'
        },
        value: '0,13',
        unit: '–',
        min: '0,00',
        max: '0,22',
        note: {
          de: 'Keine Raffination oder Alterung',
          it: 'Nessuna raffinazione o invecchiamento',
          en: 'No refining or aging'
        }
      },
      {
        category: {
          de: 'Qualität, Frische & UV-Reinheit',
          it: 'Qualità, Freschezza & Purezza UV',
          en: 'Quality, Freshness & UV Purity'
        },
        name: 'DeltaK',
        displayName: {
          de: 'UV-Spektraldifferenz (ΔK)',
          it: 'Delta K (ΔK)',
          en: 'UV spectral difference (ΔK)'
        },
        value: '0,00',
        unit: '–',
        min: '0,00',
        max: '0,01',
        note: {
          de: 'Reines, unvermischtes Extra Vergine',
          it: 'Extravergine puro e non miscelato',
          en: 'Pure, unblended Extra Virgin'
        }
      },
      {
        category: {
          de: 'Antioxidantien & Reinheitsester',
          it: 'Antiossidanti & Esteri di purezza',
          en: 'Antioxidants & Purity Esters'
        },
        name: 'PolifenoliTOT',
        displayName: {
          de: 'Polyphenole gesamt',
          it: 'Polifenoli totali',
          en: 'Total polyphenols'
        },
        value: '385,93',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: {
          de: 'EU Health Claim ab 250 mg/kg',
          it: 'Claim salutistico UE da 250 mg/kg',
          en: 'EU Health Claim from 250 mg/kg'
        }
      },
      {
        category: {
          de: 'Antioxidantien & Reinheitsester',
          it: 'Antiossidanti & Esteri di purezza',
          en: 'Antioxidants & Purity Esters'
        },
        name: 'Alfatocoferolo',
        displayName: {
          de: 'Alpha-Tocopherol (Vitamin E)',
          it: 'Alfa-tocoferolo (Vitamina E)',
          en: 'Alpha-tocopherol (Vitamin E)'
        },
        value: '461,03',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: {
          de: 'Natürliches Antioxidans',
          it: 'Antiossidante naturale',
          en: 'Natural antioxidant'
        }
      },
      {
        category: {
          de: 'Antioxidantien & Reinheitsester',
          it: 'Antiossidanti & Esteri di purezza',
          en: 'Antioxidants & Purity Esters'
        },
        name: 'TocoferoliTOT',
        displayName: {
          de: 'Tocopherole gesamt',
          it: 'Tocoferoli totali',
          en: 'Total tocopherols'
        },
        value: '401,02',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: {
          de: 'FOSS-Einzelkalibrierung',
          it: 'Calibrazione singola FOSS',
          en: 'FOSS individual calibration'
        }
      },
      {
        category: {
          de: 'Antioxidantien & Reinheitsester',
          it: 'Antiossidanti & Esteri di purezza',
          en: 'Antioxidants & Purity Esters'
        },
        name: 'EsteriMetilici',
        displayName: {
          de: 'Fettsäuremethylester',
          it: 'Esteri metilici degli acidi grassi',
          en: 'Fatty acid methyl esters'
        },
        value: '3,37',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: {
          de: 'Sehr niedrig',
          it: 'Molto basso',
          en: 'Very low'
        }
      },
      {
        category: {
          de: 'Antioxidantien & Reinheitsester',
          it: 'Antiossidanti & Esteri di purezza',
          en: 'Antioxidants & Purity Esters'
        },
        name: 'EsteriEtilici',
        displayName: {
          de: 'Fettsäureethylester',
          it: 'Esteri etilici degli acidi grassi',
          en: 'Fatty acid ethyl esters'
        },
        value: '9,23',
        unit: 'mg/kg',
        min: '–',
        max: '–',
        note: {
          de: 'EU-EVO-Grenzwert ≤ 35 mg/kg',
          it: 'Limite UE EVO ≤ 35 mg/kg',
          en: 'EU EVO limit ≤ 35 mg/kg'
        }
      },
      {
        category: {
          de: 'Antioxidantien & Reinheitsester',
          it: 'Antiossidanti & Esteri di purezza',
          en: 'Antioxidants & Purity Esters'
        },
        name: 'EsteriMetilEtilici',
        displayName: {
          de: 'Methyl- & Ethylester gesamt',
          it: 'Esteri metilici ed etilici totali',
          en: 'Total methyl & ethyl esters'
        },
        value: '13,89',
        unit: 'mg/kg',
        min: '0,00',
        max: '75,00',
        note: {
          de: 'Saubere, nicht gegorene Ernte',
          it: 'Raccolta sana, senza fermentazione',
          en: 'Clean, unfermented harvest'
        }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcPalmitico',
        displayName: { de: 'Palmitinsäure (C16:0)', it: 'Acido palmitico (C16:0)', en: 'Palmitic acid (C16:0)' },
        value: '13,20',
        unit: '%',
        min: '7,50',
        max: '20,00',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcPalmitoleico',
        displayName: { de: 'Palmitoleinsäure (C16:1)', it: 'Acido palmitoleico (C16:1)', en: 'Palmitoleic acid (C16:1)' },
        value: '1,02',
        unit: '%',
        min: '0,30',
        max: '3,50',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcEptadecanoico',
        displayName: { de: 'Margarinsäure (C17:0)', it: 'Acido eptadecanoico (C17:0)', en: 'Heptadecanoic acid (C17:0)' },
        value: '0,10',
        unit: '%',
        min: '0,00',
        max: '0,30',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcEpadecenoico',
        displayName: { de: 'Heptadecensäure (C17:1)', it: 'Acido eptadecenoico (C17:1)', en: 'Heptadecenoic acid (C17:1)' },
        value: '0,11',
        unit: '%',
        min: '0,00',
        max: '0,30',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcStearico',
        displayName: { de: 'Stearinsäure (C18:0)', it: 'Acido stearico (C18:0)', en: 'Stearic acid (C18:0)' },
        value: '1,87',
        unit: '%',
        min: '0,50',
        max: '5,00',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcOleico',
        displayName: { de: 'Ölsäure / Omega-9 (C18:1)', it: 'Acido oleico / Omega-9 (C18:1)', en: 'Oleic acid / Omega-9 (C18:1)' },
        value: '75,94',
        unit: '%',
        min: '55,00',
        max: '83,00',
        note: {
          de: 'Hauptfettsäure, sehr stabil',
          it: 'Acido grasso principale, molto stabile',
          en: 'Primary fatty acid, very stable'
        }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcLinoleico',
        displayName: { de: 'Linolsäure / Omega-6 (C18:2)', it: 'Acido linoleico / Omega-6 (C18:2)', en: 'Linoleic acid / Omega-6 (C18:2)' },
        value: '6,20',
        unit: '%',
        min: '3,50',
        max: '21,00',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcLinolenico',
        displayName: { de: 'Alpha-Linolensäure / Omega-3 (C18:3)', it: 'Acido alfa-linolenico / Omega-3 (C18:3)', en: 'Alpha-linolenic acid / Omega-3 (C18:3)' },
        value: '0,71',
        unit: '%',
        min: '0,00',
        max: '1,00',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcArachico',
        displayName: { de: 'Arachinsäure (C20:0)', it: 'Acido arachico (C20:0)', en: 'Arachidic acid (C20:0)' },
        value: '0,32',
        unit: '%',
        min: '0,00',
        max: '0,60',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      },
      {
        category: {
          de: 'Fettsäureprofil',
          it: 'Profilo degli acidi grassi',
          en: 'Fatty Acid Profile'
        },
        name: 'AcEicosenoico',
        displayName: { de: 'Gadoleinsäure (C20:1)', it: 'Acido eicosenoico (C20:1)', en: 'Eicosenoic acid (C20:1)' },
        value: '0,27',
        unit: '%',
        min: '0,00',
        max: '0,40',
        note: { de: 'Im Normbereich', it: 'Nella norma', en: 'Within normal range' }
      }
    ]
  }
];
