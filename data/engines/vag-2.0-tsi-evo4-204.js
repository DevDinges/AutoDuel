// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tsi-evo4-204
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tsi-evo4-204',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tsi-evo4-204',
        fuelType: 'petrol',
        hp: 204,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '320 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Мощный подхват на трассе' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['EA888 evo4 Chain Drive', 'Watch Thermostat Housing'], de: ['EA888 evo4 Steuerkette', 'Thermostatgehäuse prüfen'], ru: ['EA888 evo4 Цепь ГРМ', 'Проверить термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI evo4 (204) I4 Turbo', de: '2.0 TSI evo4 (204) Reihenvierzylinder Turbo', ru: '2.0 TSI evo4 (204) R4 Турбо' } },
                  { k: 'engineCode', v: 'DNPA' },
                  { k: 'displacement', v: '1,984 cc · I4 Turbo' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Latest Miller-cycle EA888 evo4 with 350 bar direct injection, strong chain drive, and wet DQ381 DSG.', de: 'Moderne Miller-Cycle-Generation des EA888 evo4 mit robuster Kette und nassem DQ381-DSG.', ru: 'Современный EA888 evo4 с циклом Миллера, крепкой цепью и мокрым DSG DQ381.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Refined EA888 evo4 2.0 TSI (204 HP) — Strong Internals, Watch Coolant Housing',
                strengths: ['Pairs 4th-gen EA888 chain reliability with the tough wet-clutch DQ381 DSG.'],
                watchouts: ['Plastic water-pump/thermostat housing still tends to seep coolant around 80,000–120,000 km.'],
                beforeYouBuy: [
                  'Inspect under the intake manifold for dried pink coolant crust.',
                  'Verify 10,000–15,000 km oil changes and 60,000–80,000 km DSG oil service.',
                  'Listen at dead-cold start for quiet timing-chain tensioning.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service (10–15k km max) & cabin filter', cost: '€210–€290', ifIgnored: 'Chain tensioner varnish', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DQ381 DSG oil (60–80k km) & spark plugs', cost: '€460–€640', ifIgnored: 'Mechatronic wear & misfires', damageCost: '€1,500+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Thermostat / water-pump housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant loss & overheating', damageCost: '€2,200–€3,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'PCV oil separator, multi-link bushes & dampers', cost: '€580–€950', ifIgnored: 'Oil leaks & uneven tyre wear', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Intake valve walnut blast & chain stretch check', cost: '€750–€1,350', ifIgnored: 'Rough idle & chain rattle', damageCost: '€2,400–€3,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbocharger actuator inspection', cost: '€1,200–€1,950', ifIgnored: 'Chain skip or boost loss', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Ausgewogener 2.0 TSI (204 PS) — Solider EA888, Wasserpumpe prüfen',
                strengths: ['Kombiniert robuste EA888-evo4-Technik mit nassem DQ381-DSG.'],
                watchouts: ['Kunststoff-Thermostatgehäuse neigt zwischen 80–120 Tkm zu leichtem Kühlmittelverlust.'],
                beforeYouBuy: [
                  'Unter der Ansaugbrücke nach rosa Kühlmittelspuren suchen.',
                  'Kurze Ölwechsel (10–15 Tkm) und DSG-Service (60–80 Tkm) im Heft prüfen.',
                  'Kaltstart auf ruhigen Kettenlauf abhören.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölservice (max. 10–15 Tkm)', cost: '210–290 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DQ381-DSG-Öl & Zündkerzen', cost: '460–640 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Thermostat- / Wasserpumpengehäuse erneuern', cost: '650–980 €', ifIgnored: 'Überhitzung', damageCost: '2.200–3.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Kurbelgehäuseentlüftung & Mehrlenker-Lager', cost: '580–950 €', ifIgnored: 'Ölschwitzen', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Einlassventile reinigen & Steuerkette prüfen', cost: '750–1.350 €', ifIgnored: 'Leistungsverlust', damageCost: '2.400–3.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbolader prüfen', cost: '1.200–1.950 €', ifIgnored: 'Steuerzeiten-Sprung', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Сбалансированный 2.0 TSI (204 л.с.) — крепкий EA888, следите за помпой',
                strengths: ['Сочетает надёжность нового EA888 evo4 с мокрым DSG DQ381.'],
                watchouts: ['Пластиковый корпус термостата и помпы может подтекать к 80–120 тыс. км.'],
                beforeYouBuy: [
                  'Осмотрите пространство под впуском на следы розового антифриза.',
                  'Проверьте замену масла каждые 10–15 тыс. км и ТО коробки DSG каждые 60–80 тыс. км.',
                  'Послушайте холодный запуск на отсутствие звона цепи ГРМ.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–15 тыс. км)', cost: '€210–290', ifIgnored: 'Износ натяжителя цепи', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DSG DQ381 и свечи зажигания', cost: '€460–640', ifIgnored: 'Износ мехатроника', damageCost: '€1 500+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса термостата / помпы', cost: '€650–980', ifIgnored: 'Перегрев мотора', damageCost: '€2 200–3 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Маслоотделитель ВКГ и сайлентблоки', cost: '€580–950', ifIgnored: 'Течи масла', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Чистка впуска и проверка цепи ГРМ', cost: '€750–1 350', ifIgnored: 'Потеря тяги', damageCost: '€2 400–3 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена цепи ГРМ и ревизия турбины', cost: '€1 200–1 950', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,500 rpm', 'Effortless Passing'], de: ['320 Nm ab 1.500 U/min', 'Müheloses Überholen'], ru: ['320 Н·м с 1 500 об.', 'Мощный обгон'] } }
        }
      }
    ]
  }
});
