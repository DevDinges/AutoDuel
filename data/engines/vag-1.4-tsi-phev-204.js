// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.4-tsi-phev-204
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.4-tsi-phev-204',
  definition: {
    engines: [
      {
        id: 'vag-1.4-tsi-phev-204',
        fuelType: 'hybrid',
        hp: 204,
        specOverrides: {
          forcedInduction: '@hybridEMotor',
          injection: '@direct',
          timingDrive: '@belt',
          peakTorque: '350 Nm Combined',
          passingPunch: { en: 'Instant Electric Launch', de: 'Sofortiger E-Boost (350 Nm)', ru: 'Мгновенный электроподхват' }
        },
        subStats: {
          powertrainDurability: {
            score: 7.6,
            badges: {
              en: ['Solid 1.4 EA211 + Electric', 'Watch HV Coolant Valve & Seals'],
              de: ['Solider 1.4 EA211 + E-Antrieb', 'HV-Kühlventil & Dichtungen prüfen'],
              ru: ['Надёжный 1.4 EA211 + электромотор', 'Проверить клапаны охлаждения HV']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4 TSI / TFSI + 75 kW E-Motor PHEV (204 HP)', de: '1.4 TSI / TFSI + 75 kW E-Motor PHEV (204 PS)', ru: '1.4 TSI / TFSI + эл. мотор 75 кВт PHEV (204 л.с.)' } },
                  { k: 'engineCode', v: 'CUKB / DGEA + 75 kW E-Motor' },
                  { k: 'displacement', v: '1,395 cc · I4 Turbo + PHEV' },
                  { k: 'output', v: { en: '150 kW (204 HP) Combined', de: '150 kW (204 PS) Systemleistung', ru: '150 кВт (204 л.с.) суммарно' } }
                ],
                note: {
                  en: '350 Nm instant punch and silent 30–40 km electric commuting if you charge at home; without home charging, the smaller boot and extra weight make less sense.',
                  de: '350 Nm Sofortschub und 30–40 km rein elektrisch mit Heim-Lademöglichkeit; ohne Wallbox schmälert das Gewicht den Vorteil.',
                  ru: 'Мгновенные 350 Н·м и 30–40 км на электротяге при наличии домашней розетки; без зарядки лишний вес и меньший багажник теряют смысл.'
                }
              },
              forcedInduction: '@hybridEMotor',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Clever 204 hp Plug-In Hybrid — Shines If You Charge Daily, Check HV Battery Health',
                strengths: [
                  'Silent EV commuting paired with 350 Nm combined highway punch.',
                  'Reaches 200,000–250,000 km when oil, cooling, and timing care stay strictly on schedule.'
                ],
                watchouts: [
                  '8.8 kWh HV battery degradation on early 2014–2016 examples.',
                  'HV coolant 3-way valve and charging flap actuator faults.'
                ],
                beforeYouBuy: [
                  'Test full EV range from 100% charge (should display ~35–42 km).',
                  'Verify AC charging starts and completes without dashboard fault lights.',
                  'Inspect rear brake discs for surface rust caused by regenerative braking.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–4 yrs', action: 'Annual oil/filter service (15,000 km max) & cabin/air filters', cost: '€130–€200', ifIgnored: 'Sludge buildup and premature cam lobe wear', damageCost: '€800–€1,400' },
                  { tier: 'yellow', km: '50,000–90,000 km / 4–7 yrs', action: 'Replace spark plugs, ignition coils & age-hardened coolant hoses', cost: '€220–€380', ifIgnored: 'Misfires damage catalytic converter; old hoses split', damageCost: '€900–€1,500' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–8 yrs', action: 'DQ400E wet 6-DSG fluid & filter service (strict 60,000 km intervals)', cost: '€280–€420', ifIgnored: 'Mechatronic wear and rough electric-to-petrol engagement', damageCost: '€1,600–€2,800' },
                  { tier: 'orange', km: '130,000–180,000 km / 8–10 yrs', action: 'Timing belt, water pump & thermostat housing replacement', cost: '€520–€820', ifIgnored: 'Aged rubber belt snaps and bends valves', damageCost: '€2,500–€4,000' },
                  { tier: 'red', km: '160,000–210,000 km / 10+ yrs', action: 'HV battery capacity test, coolant 3-way valve & charging port seal check', cost: '€500–€1,400', ifIgnored: 'Moisture ingress or stuck valve disables EV drive', damageCost: '€2,800–€6,000' },
                  { tier: 'red', km: '210,000–250,000+ km / 12+ yrs', action: 'Overhaul front wishbone bushings, dampers & engine mounts', cost: '€750–€1,300', ifIgnored: 'Vague steering and uneven tyre wear', damageCost: '€1,300–€2,000' }
                ]
              },
              de: {
                headline: 'Starker 204-PS-Plug-in — Ideal für Heim-Lader, HV-Akku-Zustand prüfen',
                strengths: [
                  'Leises E-Pendeln kombiniert mit 350 Nm Systemleistung.',
                  'Hält 200.000–250.000 km bei strikter Öl-, Kühlungs- und Steuerzeiten-Pflege.'
                ],
                watchouts: [
                  'HV-Akku-Alterung (8,8 kWh) bei frühen 2014–2016 Modellen.',
                  '3-Wege-Kühlventil & Ladeklappen-Stellmotor neigen zu Defekten.'
                ],
                beforeYouBuy: [
                  'Volle E-Reichweite bei 100 % Ladung testen (sollte ca. 35–42 km anzeigen).',
                  'AC-Ladevorgang ohne Fehlermeldung im Kombiinstrument prüfen.',
                  'Bremsscheiben hinten auf Rostansatz durch Rekuperation prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–4 J.', action: 'Jährlicher Öl- & Filterservice (max. 15.000 km)', cost: '130–200 €', ifIgnored: 'Ölschlamm und erhöhter Nockenwellen-Verschleiß', damageCost: '800–1.400 €' },
                  { tier: 'yellow', km: '50.000–90.000 km / 4–7 J.', action: 'Zündkerzen, Zündspulen & gealterte Kühlerschläuche ersetzen', cost: '220–380 €', ifIgnored: 'Zündaussetzer schädigen Katalysator; spröde Schläuche platzen', damageCost: '900–1.500 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–8 J.', action: 'DQ400E Nass-6-DSG Öl- & Filterservice (streng alle 60.000 km)', cost: '280–420 €', ifIgnored: 'Mechatronik-Verschleiß und ruckeliger Übergang E/Benzin', damageCost: '1.600–2.800 €' },
                  { tier: 'orange', km: '130.000–180.000 km / 8–10 J.', action: 'Zahnriemen-Wechsel inkl. Wasserpumpe & Thermostatgehäuse', cost: '520–820 €', ifIgnored: 'Alternder Zahnriemen reißt und verursacht Motorschaden', damageCost: '2.500–4.000 €' },
                  { tier: 'red', km: '160.000–210.000 km / 10+ J.', action: 'HV-Akku-Diagnose, 3-Wege-Kühlventil & Ladebuchsen-Dichtung prüfen', cost: '500–1.400 €', ifIgnored: 'Feuchtigkeit oder defektes Ventil legt E-Antrieb lahm', damageCost: '2.800–6.000 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12+ J.', action: 'Querlenkerbuchsen, Stoßdämpfer & Motorlager überholen', cost: '750–1.300 €', ifIgnored: 'Schwammiges Fahrverhalten & Reifenverschleiß', damageCost: '1.300–2.000 €' }
                ]
              },
              ru: {
                headline: 'Быстрый гибрид 204 л.с. — Идеален при ежедневной зарядке, проверяйте батарею',
                strengths: [
                  'Тихие поездки на токе + 350 Н·м суммарной тяги на трассе.',
                  'Проходит 200 000–250 000 км при строгом контроле масла, охлаждения и ГРМ.'
                ],
                watchouts: [
                  'Деградация батареи 8,8 кВт·ч на ранних экземплярах 2014–2016 гг.',
                  'Клапан охлаждения HV и привод лючка зарядки.'
                ],
                beforeYouBuy: [
                  'Проверить запас хода на 100% заряде (должен показывать ~35–42 км).',
                  'Проверить зарядку от сети переменного тока без ошибок на приборке.',
                  'Осмотреть задние тормозные диски на коррозию от рекуперации.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–4 г.', action: 'Ежегодная замена масла (раз в 10–15 тыс. км) и фильтров', cost: '€130–€200', ifIgnored: 'Нагар и ускоренный износ распредвалов', damageCost: '€800–€1 400' },
                  { tier: 'yellow', km: '50–90 тыс. км / 4–7 лет', action: 'Замена свечей, катушек зажигания и стареющих патрубков охлаждения', cost: '€220–€380', ifIgnored: 'Пропуски сжигают катализатор; старые шланги лопаются', damageCost: '€900–€1 500' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–8 лет', action: 'Обслуживание мокрой 6-DSG DQ400E (строго каждые 60 000 км)', cost: '€280–€420', ifIgnored: 'Износ мехатроника и толчки при переходе с электротяги на ДВС', damageCost: '€1 600–€2 800' },
                  { tier: 'orange', km: '130–180 тыс. км / 8–10 лет', action: 'Замена ремня ГРМ, водяной помпы и корпуса термостата', cost: '€520–€820', ifIgnored: 'Обрыв ремня от возраста или пробега гнёт клапаны', damageCost: '€2 500–€4 000' },
                  { tier: 'red', km: '160–210 тыс. км / 10+ лет', action: 'Диагностика тяговой батареи, клапана контура и уплотнителей зарядки', cost: '€500–€1 400', ifIgnored: 'Попадание влаги или клин клапана отключает гибрид', damageCost: '€2 800–€6 000' },
                  { tier: 'red', km: '210–250+ тыс. км / 12+ лет', action: 'Замена сайлентблоков рычагов, амортизаторов и опор двигателя', cost: '€750–€1 300', ifIgnored: 'Размытое управление и износ шин', damageCost: '€1 300–€2 000' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.7,
            badges: {
              en: ['350 Nm Combined Torque', 'Effortless Passing Punch'],
              de: ['350 Nm Systemdrehmoment', 'Kräftiger Zwischenspurt'],
              ru: ['350 Н·м суммарной тяги', 'Мощный подхват']
            }
          }
        }
      }
    ]
  }
});
