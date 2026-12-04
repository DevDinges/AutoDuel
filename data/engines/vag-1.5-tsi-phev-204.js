// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.5-tsi-phev-204
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.5-tsi-phev-204',
  definition: {
    engines: [
      {
        id: 'vag-1.5-tsi-phev-204',
        fuelType: 'hybrid',
        hp: 204,
        specOverrides: {
          forcedInduction: '@hybridEMotor',
          injection: '@direct',
          timingDrive: '@belt',
          peakTorque: '350 Nm Combined',
          passingPunch: { en: 'Instant · Smooth E-Motor Boost', de: 'Sofortiger E-Boost (350 Nm)', ru: 'Мгновенный электроподхват (350 Н·м)' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['1.5 TSI evo2 + 25.7 kWh', '8-Yr HV Battery Warranty'], de: ['1.5 TSI evo2 + 25,7 kWh', '8 J. Akku-Garantie'], ru: ['1.5 TSI evo2 + 25,7 кВт·ч', 'Гарантия 8 лет на АКБ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5 TSI evo2 + 85 kW E-Motor PHEV (204 HP)', de: '1.5 TSI evo2 + 85 kW E-Motor PHEV (204 PS)', ru: '1.5 TSI evo2 + эл. мотор 85 кВт PHEV (204 л.с.)' } },
                  { k: 'engineCode', v: 'DUCA + 85 kW E-Motor' },
                  { k: 'displacement', v: '1,498 cc · I4 Turbo + PHEV' },
                  { k: 'output', v: { en: '150 kW (204 HP) Combined', de: '150 kW (204 PS) Systemleistung', ru: '150 кВт (204 л.с.) суммарно' } }
                ],
                note: { en: '2nd-gen VAG PHEV pairing the Miller-cycle 1.5 TSI evo2 with a huge 25.7 kWh battery and 50 kW DC charging.', de: 'Neue VAG-PHEV-Generation aus 1.5 TSI evo2, großem 25,7-kWh-Akku und 50-kW-DC-Schnellladung.', ru: 'Новое поколение гибридов VAG: 1.5 TSI evo2, большая батарея 25,7 кВт·ч и быстрая зарядка 50 кВт.' }
              },
              forcedInduction: '@hybridEMotor',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '2nd-Gen 25.7 kWh PHEV — Major EV Range Upgrade, Watch HV Cooling',
                strengths: ['Huge 25.7 kWh pack suffers fewer deep charge cycles than older 13 kWh PHEVs, preserving battery health.', '1.5 TSI evo2 belt-driven engine avoids chain-stretch issues.'],
                watchouts: ['50 kW DC fast charging and liquid battery thermal loop add valves/pumps that can fault out of warranty.', 'Short petrol-only cold starts in winter can condense moisture in engine oil if EV mode dominates.'],
                beforeYouBuy: [
                  'Request a battery State-of-Health (SoH) readout and confirm AC 11 kW + DC 50 kW charging ports work cleanly.',
                  'Verify annual oil changes even on low-mileage EV-commuted cars.',
                  'Inspect rear brake discs for corrosion from heavy regenerative braking.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service (moisture purge) & cabin filter', cost: '€210–€280', ifIgnored: 'Water-in-oil emulsion from short cold runs', damageCost: '€750+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DQ400e DSG fluid (60k km), spark plugs & brake fluid', cost: '€480–€680', ifIgnored: 'K0 clutch wear & brake fluid moisture', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'HV coolant valves, rear discs & thermostat check', cost: '€650–€1,150', ifIgnored: 'HV thermal fault or MOT brake fail', damageCost: '€2,100–€3,200' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '12V auxiliary battery, multi-link bushes & dampers', cost: '€620–€1,100', ifIgnored: 'Boot-lockout / warning faults', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + HV/engine coolant flush', cost: '€740–€1,080', ifIgnored: 'Timing belt failure', damageCost: '€3,400–€5,000' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Onboard charger / HV battery module health check', cost: '€1,200–€2,400', ifIgnored: 'Loss of AC/DC charging capability', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: '2. Generation 25,7-kWh-PHEV — Lange E-Reichweite, HV-Kühlung prüfen',
                strengths: ['Großer 25,7-kWh-Akku durchläuft weniger Vollzyklen als frühe 13-kWh-Hybride und altert langsamer.', 'Zahnriemen-Motor 1.5 TSI evo2 vermeidet Steuerketten-Probleme.'],
                watchouts: ['50-kW-DC-Ladung und flüssiggekühlte HV-Batterie nutzen zusätzliche Ventile und Pumpen.', 'Bei fast reinem E-Betrieb droht im Winter Kondenswasser im Motoröl — jährlicher Ölwechsel Pflicht.'],
                beforeYouBuy: [
                  'Batterie-SoH-Zertifikat prüfen sowie AC- (11 kW) und DC-Laden (50 kW) testen.',
                  'Jährliche Ölwechsel auch bei geringer Verbrenner-Laufleistung im Heft prüfen.',
                  'Hintere Bremsscheiben auf Rostansatz durch Rekuperation kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (Kondenswasser-Schutz) & Filter', cost: '210–280 €', ifIgnored: 'Öl-Wasser-Emulsion', damageCost: '750 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DQ400e-DSG-Öl (60 Tkm), Kerzen & Bremsflüssigkeit', cost: '480–680 €', ifIgnored: 'K0-Kupplungsverschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'HV-Kühlventile, hintere Bremsen & Thermostat', cost: '650–1.150 €', ifIgnored: 'HV-Fehlermeldung oder HU-Mangel', damageCost: '2.100–3.200 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '12V-Hilfsbatterie, Mehrlenker-Lager & Dämpfer', cost: '620–1.100 €', ifIgnored: 'Bordnetz-Störungen', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz & Kühlmittelspülung', cost: '740–1.080 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.400–5.000 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Bordlader- & HV-Akku-Diagnose', cost: '1.200–2.400 €', ifIgnored: 'Ausfall der Ladefunktion', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Гибрид 2-го поколения (25,7 кВт·ч) — большой ход на токе, следите за HV',
                strengths: ['Крупная батарея 25,7 кВт·ч реже разряжается в ноль и служит дольше ранних PHEV.', 'Ременный 1.5 TSI evo2 избавлен от растяжения цепи ГРМ.'],
                watchouts: ['Быстрая зарядка 50 кВт и сложный контур охлаждения батареи добавляют клапаны и насосы.', 'При редком запуске ДВС зимой в масле копится конденсат — меняйте масло раз в год.'],
                beforeYouBuy: [
                  'Запросите тест остаточной ёмкости батареи (SoH) и проверьте зарядку AC 11 кВт / DC 50 кВт.',
                  'Убедитесь в ежегодной замене масла в ДВС независимо от малого бензинового пробега.',
                  'Осмотрите задние тормозные диски на коррозию от рекуперации.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла ДВС (удаление влаги)', cost: '€210–280', ifIgnored: 'Эмульсия в масле', damageCost: '€750+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DQ400e DSG (60 тыс.), свечи и тормозуха', cost: '€480–680', ifIgnored: 'Износ муфты K0', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Клапаны охлаждения HV, задние диски и термостат', cost: '€650–1 150', ifIgnored: 'Ошибка изоляции HV', damageCost: '€2 100–3 200' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'АКБ 12В, сайлентблоки многорычажки и амортизаторы', cost: '€620–1 100', ifIgnored: 'Сбои бортсети', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и замена антифризов', cost: '€740–1 080', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 400–5 000' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Диагностика бортового ЗУ и модулей батареи', cost: '€1 200–2 400', ifIgnored: 'Потеря зарядки', damageCost: '€3 500+' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['350 Nm Instant E-Boost', 'Crisp Passing'], de: ['350 Nm E-Boost', 'Souveräner Durchzug'], ru: ['350 Н·м Электроподхват', 'Уверенный обгон'] } }
        }
      }
    ]
  }
});
