// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tsi-evo4-190
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tsi-evo4-190',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tsi-evo4-190',
        fuelType: 'petrol',
        hp: 190,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@dualInj',
          timingDrive: '@chain',
          peakTorque: '320 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · Effortless Mid-Range Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Мощный подхват в середине' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['EA888 evo4 Chain Drive', 'Watch Thermostat Housing'], de: ['EA888 evo4 Steuerkette', 'Thermostatgehäuse prüfen'], ru: ['EA888 evo4 Цепь ГРМ', 'Проверить термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI evo4 (190) I4 Turbo', de: '2.0 TSI evo4 (190) Reihenvierzylinder Turbo', ru: '2.0 TSI evo4 (190) R4 Турбо' } },
                  { k: 'engineCode', v: 'DNNA' },
                  { k: 'displacement', v: '1,984 cc · I4 Turbo' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Latest-gen EA888 evo4 with Miller-cycle efficiency and robust chain drive.', de: 'Moderne EA888-evo4-Generation mit Miller-Zyklus und robuster Steuerkette.', ru: 'Новейший EA888 evo4 с циклом Миллера и крепкой цепью ГРМ.' }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Direct Injection (350 bar)', de: '350-bar-Direkteinspritzung', ru: 'Прямой впрыск 350 бар' } }
                ],
                note: { en: 'High-pressure 350 bar injection reduces soot; short 10–15k km oil changes preserve timing chain longevity.', de: '350-bar-Einspritzung reduziert Ruß; kurze 10–15-Tkm-Ölwechsel schützen Kette und Lader.', ru: 'Впрыск 350 бар снижает нагар; замена масла каждые 10–15 тыс. км бережёт цепь.' }
              }
            },
            dossier: {
              en: {
                headline: 'Punchy EA888 evo4 2.0 TSI — Strong Internals, Check Water Pump Housing',
                strengths: ['4th-gen EA888 chain drive and 350 bar injection avoid the oil-consumption flaws of early 2010s units.', 'Effortless 320 Nm mid-range makes motorway hills disappear.'],
                watchouts: ['Plastic water-pump/thermostat housing still weeps coolant past 80,000–120,000 km.', 'DSG fluid and AWD/differential oil (where fitted) need timely 60,000 km changes.'],
                beforeYouBuy: [
                  'Inspect under the intake manifold and radiator area for dried pink coolant crust.',
                  'Verify 10,000–15,000 km oil history plus stamped DSG fluid services.',
                  'Test cold start for quiet timing-chain tensioning and smooth boost delivery.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Oil service (10–15k km max) & cabin filter', cost: '€220–€310', ifIgnored: 'Chain tensioner wear & varnish', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DSG oil service & spark plugs', cost: '€460–€680', ifIgnored: 'Mechatronic wear & misfires', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Thermostat / water-pump housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant loss & overheating', damageCost: '€2,200–€3,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'PCV oil separator, rear multi-link bushes & dampers', cost: '€580–€950', ifIgnored: 'Oil leaks & uneven tyre wear', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Intake valve carbon clean & timing chain stretch check', cost: '€750–€1,350', ifIgnored: 'Rough idle & chain rattle', damageCost: '€2,400–€3,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbocharger actuator inspection', cost: '€1,200–€1,950', ifIgnored: 'Chain skip or boost loss', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Kräftiger EA888 evo4 — Solider Block, Wasserpumpe im Blick behalten',
                strengths: ['Moderne 4. Generation mit stabiler Steuerkette und ohne das alte Ölverbrauchs-Problem.', '320 Nm sorgen in jeder Lage für souveränen Antritt.'],
                watchouts: ['Kunststoff-Thermostatgehäuse wird zwischen 80–120 Tkm oft leicht undicht.', 'DSG (und Allrad, falls verbaut) verlangen pünktlichen 60-Tkm-Ölservice.'],
                beforeYouBuy: [
                  'Unter der Ansaugbrücke auf rosa Kühlmittelspuren achten.',
                  'Kurze Ölwechsel (10–15 Tkm) sowie DSG-Service im Heft prüfen.',
                  'Kaltstart ohne Kettenrasseln und sauberen Ladedruckaufbau testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölservice (max. 10–15 Tkm)', cost: '220–310 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DSG-Ölwechsel & Zündkerzen', cost: '460–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Thermostat- / Wasserpumpengehäuse erneuern', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Kurbelgehäuseentlüftung & Mehrlenker-Lager', cost: '580–950 €', ifIgnored: 'Ölschwitzen & Fahrwerkspoltern', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Einlassventile reinigen & Steuerkette prüfen', cost: '750–1.350 €', ifIgnored: 'Kettenrasseln & Leistungsverlust', damageCost: '2.400–3.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbolader prüfen', cost: '1.200–1.950 €', ifIgnored: 'Steuerzeiten-Sprung', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Мощный EA888 evo4 — крепкая механика, следите за термостатом',
                strengths: ['Четвёртое поколение EA888 избавлено от масложора прошлых лет и оснащено крепкой цепью.', '320 Н·м уверенно тянут автомобиль с любых оборотов.'],
                watchouts: ['Пластиковый корпус термостата/помпы нередко подтекает к 80–120 тыс. км.', 'Коробка DSG (и муфта 4x4 при наличии) требуют замены масла раз в 60 тыс. км.'],
                beforeYouBuy: [
                  'Осмотрите пространство под впускным коллектором на следы розового антифриза.',
                  'Проверьте замену масла раз в 10–15 тыс. км и чеки по ТО коробки DSG.',
                  'Оцените тишину цепи на холодном пуске и ровный разгон.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–15 тыс. км)', cost: '€220–310', ifIgnored: 'Износ натяжителя цепи', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DSG и свечи зажигания', cost: '€460–680', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса термостата / помпы', cost: '€650–980', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 200–3 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Маслоотделитель ВКГ и сайлентблоки', cost: '€580–950', ifIgnored: 'Течи масла и люфт подвески', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Чистка впуска и проверка растяжения цепи ГРМ', cost: '€750–1 350', ifIgnored: 'Шум цепи и потеря тяги', damageCost: '€2 400–3 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена комплекта цепи ГРМ и ревизия турбины', cost: '€1 200–1 950', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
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
