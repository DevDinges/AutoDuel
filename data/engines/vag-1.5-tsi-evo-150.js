// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.5-tsi-evo-150
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.5-tsi-evo-150',
  definition: {
    engines: [
      {
        id: 'vag-1.5-tsi-evo-150',
        fuelType: 'petrol',
        hp: 150,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          peakTorque: '250 Nm @ 1,500 rpm',
          passingPunch: { en: 'Crisp · Smooth Turbo Pull', de: 'Spritzig · Gleichmäßiger Schub', ru: 'Бодрый · Ровный турбо-подхват' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['EA211 evo Belt Drive', 'Check 48V BSG & Coolant'], de: ['EA211 evo Zahnriemen', '48V-BSG & Kühlung prüfen'], ru: ['EA211 evo Ремень ГРМ', 'Проверить 48V BSG'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5 TSI evo/evo2 (150) I4 Turbo + 48V', de: '1.5 TSI evo/evo2 (150) R4 Turbo + 48V', ru: '1.5 TSI evo/evo2 (150) R4 Турбо + 48V' } },
                  { k: 'engineCode', v: 'DPCA / DFYA / DXDB' },
                  { k: 'displacement', v: '1,498 cc · I4 Turbo' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Cylinder-on-demand EA211 evo/evo2 with long-life timing belt and 48V mild-hybrid on DSG.', de: 'Zylinderabschaltung (ACT), Zahnriemen und 48V-Mildhybrid beim 7-DSG.', ru: 'Отключение 2 цилиндров (ACT), ремень ГРМ и мягкий гибрид 48V на DSG.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Refined EA211 evo 1.5 TSI — Watch Early Kangarooing & 48V BSG',
                strengths: ['Sturdy toothed timing belt and smooth 2-cylinder coasting deliver diesel-close economy on A-roads.'],
                watchouts: ['2020–2021 cars needed ECU updates for cold-start hesitation; 48V belt starter-generator can fault at high mileage.'],
                beforeYouBuy: [
                  'Drive from cold to verify smooth 1st/2nd-gear response without hesitation.',
                  'Inspect around the plastic thermostat/water-pump housing for pink coolant seepage.',
                  'Test 48V engine-off coasting transitions and check for any 48V battery warning.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 15,000 km oil service & cabin filter', cost: '€180–€250', ifIgnored: 'Intake valve varnish & ring buildup', damageCost: '€550+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs, brake fluid & 48V belt check', cost: '€240–€360', ifIgnored: 'Misfires under boost', damageCost: '€700–€1,200' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat housing & coolant flush', cost: '€480–€780', ifIgnored: 'Coolant loss & overheating', damageCost: '€1,800–€3,000' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'DQ200 dry clutch pack or 48V belt starter-generator', cost: '€950–€1,650', ifIgnored: 'Launch judder or 48V charging fault', damageCost: '€2,100+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & rear dampers', cost: '€640–€960', ifIgnored: 'Timing belt failure', damageCost: '€3,200–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Intake valve walnut blast & turbo wastegate check', cost: '€680–€1,250', ifIgnored: 'Power loss & rough idle', damageCost: '€2,000–€3,400' }
                ]
              },
              de: {
                headline: 'Kultivierter 1.5 TSI evo — Kaltlauf-Software & 48V-Starter prüfen',
                strengths: ['Robuster Zahnriemen und unmerkliche Zylinderabschaltung senken den Verbrauch auf Landstraßen stark.'],
                watchouts: ['Frühe 2020er Modelle brauchten Software-Updates gegen Anfahrruckeln; 48V-Generator im Alter teurer.'],
                beforeYouBuy: [
                  'Kaltstart und Anfahren im 1./2. Gang auf ruckfreie Gasannahme prüfen.',
                  'Thermostat- und Wasserpumpen-Gehäuse auf rosa Kühlmittelspuren kontrollieren.',
                  '48V-Segelfunktion und Start-Stopp-Übergänge ohne Warnmeldung testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (15 Tkm) & Innenraumfilter', cost: '180–250 €', ifIgnored: 'Ölkohleablagerung', damageCost: '550 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & 48V-Riemen prüfen', cost: '240–360 €', ifIgnored: 'Zündaussetzer', damageCost: '700–1.200 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel', cost: '480–780 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '1.800–3.000 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'DQ200-Trockenkupplung oder 48V-Startergenerator', cost: '950–1.650 €', ifIgnored: 'Anfahrruckeln oder 48V-Ausfall', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Spanner & Dämpfer hinten', cost: '640–960 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.200–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Einlassventile reinigen & Turbolader prüfen', cost: '680–1.250 €', ifIgnored: 'Leistungsverlust', damageCost: '2.000–3.400 €' }
                ]
              },
              ru: {
                headline: 'Тихий 1.5 TSI evo — проверьте плавность старта и систему 48V',
                strengths: ['Надёжный ремень ГРМ и отключение цилиндров дают отличный расход на загородных трассах.'],
                watchouts: ['Машины 2020–2021 гг. требовали прошивки от подёргиваний на холодную; узел 48V недёшев после 150 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте разгон на холодную на 1–2 передачах без провалов и толчков.',
                  'Осмотрите пластиковый корпус помпы и термостата на следы розового антифриза.',
                  'Убедитесь в плавности работы режима наката 48V и отсутствии ошибок бортсети.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла (15 тыс. км) и фильтров', cost: '€180–250', ifIgnored: 'Нагар на клапанах и кольцах', damageCost: '€550+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания, тормозная жидкость и ремень 48V', cost: '€240–360', ifIgnored: 'Пропуски зажигания', damageCost: '€700–1 200' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса термостата / помпы и антифриза', cost: '€480–780', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€1 800–3 000' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сухое сцепление DQ200 или стартер-генератор 48V', cost: '€950–1 650', ifIgnored: 'Вибрации на старте или сбой 48V', damageCost: '€2 100+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с роликами и задние амортизаторы', cost: '€640–960', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 200–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка впускных клапанов и ревизия актуатора турбины', cost: '€680–1 250', ifIgnored: 'Падение тяги и неровный ход', damageCost: '€2 000–3 400' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['250 Nm @ 1,500 rpm', 'Crisp Turbo Boost'], de: ['250 Nm ab 1.500 U/min', 'Spritziger Turbo'], ru: ['250 Н·м с 1 500 об.', 'Бодрый наддув'] } }
        }
      }
    ]
  }
});
