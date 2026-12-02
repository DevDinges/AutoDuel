// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tdi-184
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tdi-184',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tdi-184',
        fuelType: 'diesel',
        hp: 184,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '380 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · 380 Nm Diesel Punch', de: 'Kräftige 380 Nm Diesel-Durchzug', ru: 'Мощная тяга 380 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: {
              en: ['Proven EA288 Common-Rail', '210k Belt · Watch Water Pump'],
              de: ['Bewährter EA288 Common-Rail', '210 Tkm Riemen · Wasserpumpe prüfen'],
              ru: ['Надёжный EA288 Common-Rail', 'Ремень 210 тыс. · Контроль помпы']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI (184) I4 Turbo-Diesel', de: '2.0 TDI (184) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI (184) R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CUNA / DGCA (EA288 184 HP)' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '135 kW (184 HP)', de: '135 kW (184 PS)', ru: '135 кВт (184 л.с.)' } }
                ],
                note: {
                  en: 'High-output EA288 diesel with 380 Nm torque and 210,000 km timing belt; check oil consumption on pre-2016 CUNA units past 150,000 km.',
                  de: 'Starker EA288-Diesel mit 380 Nm und 210.000-km-Zahnriemen; bei frühen CUNA-Motoren vor 2016 ab 150.000 km Ölverbrauch prüfen.',
                  ru: 'Форсированный дизель EA288 (380 Н·м) с ремнём на 210 тыс. км; на ранних CUNA до 2016 года проверяйте расход масла после 150 тыс. км.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Refined EA288 2.0 TDI (184) — Built for High-Mileage Highway Cruising',
                strengths: [
                  '210,000 km timing belt interval and strong 300k+ km block.',
                  'Capable of 240,000–280,000+ km with timely 10,000–15,000 km oil changes.'
                ],
                watchouts: [
                  'Switchable water-pump sleeve sticking or weeping around 110–160k km.',
                  'DPF / AdBlue / EGR clogging if driven mostly in short city traffic.'
                ],
                beforeYouBuy: [
                  'Check coolant level and ask if the switchable water pump has been replaced.',
                  'Verify highway use history and a warning-free DPF/AdBlue dashboard.',
                  'Start the engine dead cold and verify smooth idle with no injector knock or blue-grey smoke.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: 'Annual 15,000 km oil & filter service plus brake fluid every 2 yrs', cost: '€160–€240', ifIgnored: 'Long-life 30,000 km intervals carbonize turbo oil feed lines', damageCost: '€1,100–€1,800' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–8 yrs', action: 'Replace coolant thermostat, glow plugs & inspect rubber boost hoses', cost: '€250–€450', ifIgnored: 'Cracked hoses or stuck thermostat block DPF regeneration', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '120,000–170,000 km / 8–10 yrs', action: 'Dual-mass flywheel, clutch & EGR cooler / valve clean or replace', cost: '€950–€1,550', ifIgnored: 'Failing flywheel damages gearbox bearing; clogged EGR stalls car', damageCost: '€2,000–€3,000' },
                  { tier: 'orange', km: '170,000–210,000 km / 7–10 yrs', action: 'Full timing belt, water pump & auxiliary belt kit replacement', cost: '€650–€950', ifIgnored: 'Belt snap bends valves and destroys cylinder head', damageCost: '€3,000–€5,000' },
                  { tier: 'red', km: '190,000–240,000 km / 10+ yrs', action: 'Professional DPF cleaning/replacement & injector / HPFP check', cost: '€600–€1,400', ifIgnored: 'Fuel dilution in oil ruins turbocharger and main bearings', damageCost: '€2,500–€4,500' },
                  { tier: 'red', km: '210,000–250,000+ km / 12+ yrs', action: 'Overhaul front/rear suspension bushings, dampers & engine mounts', cost: '€850–€1,450', ifIgnored: 'Worn bushings ruin tyres and cause inspection failure', damageCost: '€1,500–€2,400' }
                ]
              },
              de: {
                headline: 'Kultivierter EA288 2.0 TDI (184) — Gemacht für entspannte Langstrecken',
                strengths: [
                  '210.000 km Zahnriemenintervall und extrem haltbarer Motorblock.',
                  'Erreicht bei Ölwechseln alle 10.000–15.000 km rund 240.000–280.000+ km.'
                ],
                watchouts: [
                  'Undichte oder klemmende schaltbare Wasserpumpe bei ca. 110–160 Tkm.',
                  'DPF / AdBlue / AGR verrußen bei reiner Kurzstrecken-Nutzung.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand prüfen und nach bereits erfolgtem Wasserpumpen-Tausch fragen.',
                  'Langstrecken-Historie & fehlermeldungsfreies DPF-/AdBlue-System checken.',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder Blaurauch achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Jährlicher Öl- & Filterwechsel (max. 15.000 km) + Bremsflüssigkeit alle 2 J.', cost: '160–240 €', ifIgnored: 'Longlife-30.000-km-Intervalle verkoken Turbo-Ölleitungen', damageCost: '1.100–1.800 €' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–8 J.', action: 'Thermostat, Glühkerzen & alternde Ladedruckschläuche prüfen/tauschen', cost: '250–450 €', ifIgnored: 'Offenes Thermostat verhindert DPF-Regeneration', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '120.000–170.000 km / 8–10 J.', action: 'Zweimassenschwungrad, Kupplung sowie AGR-Ventil/-Kühler erneuern', cost: '950–1.550 €', ifIgnored: 'Defektes ZMS schädigt Getriebelager; verstopftes AGR legt Motor lahm', damageCost: '2.000–3.000 €' },
                  { tier: 'orange', km: '170.000–210.000 km / 7–10 J.', action: 'Zahnriemen-Satz inkl. Wasserpumpe & Keilrippenriemen wechseln', cost: '650–950 €', ifIgnored: 'Riemenriss führt zum kapitalen Motorschaden', damageCost: '3.000–5.000 €' },
                  { tier: 'red', km: '190.000–240.000 km / 10+ J.', action: 'DPF-Reinigung/-Tausch, Injektor-Dichtungen & Hochdruckpumpe prüfen', cost: '600–1.400 €', ifIgnored: 'Ölverdünnung zerstört Turbolader und Kurbelwellenlager', damageCost: '2.500–4.500 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12+ J.', action: 'Fahrwerkslager, Stoßdämpfer & Motorlager überholen', cost: '850–1.450 €', ifIgnored: 'Ausgeschlagene Achsen, ungleicher Reifenabrieb & HU-Mängel', damageCost: '1.500–2.400 €' }
                ]
              },
              ru: {
                headline: 'Ресурсный дизель EA288 2.0 TDI (184) — Создан для уверенной трассы',
                strengths: [
                  'Ресурсный блок цилиндров и регламент ремня ГРМ 210 тыс. км.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–15 000 км.'
                ],
                watchouts: [
                  'Подтекание или клин управляемой помпы на 110–160 тыс. км.',
                  'Загрязнение DPF / AdBlue / EGR при езде только по городу.'
                ],
                beforeYouBuy: [
                  'Проверить уровень антифриза и уточнить, менялась ли водяная помпа.',
                  'Уточнить историю трассовых пробегов и отсутствие ошибок по DPF / AdBlue.',
                  'Запустить дизель на холодную — работа должна быть ровной без стука форсунок и дыма.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Ежегодная замена масла (раз в 10–15 тыс. км) и тормозной жидкости раз в 2 года', cost: '€160–€240', ifIgnored: 'Интервалы 30 тыс. км закоксовывают маслоподачу турбины', damageCost: '€1 100–€1 800' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–8 лет', action: 'Замена термостата, свечей накала и проверка резиновых патрубков наддува', cost: '€250–€450', ifIgnored: 'Недогрев двигателя срывает прожиг сажевого фильтра', damageCost: '€900–€1 600' },
                  { tier: 'orange', km: '120–170 тыс. км / 8–10 лет', action: 'Замена двухмассового маховика, сцепления и чистка/замена клапана EGR', cost: '€950–€1 550', ifIgnored: 'Разбитый маховик губит подшипник КПП; клин EGR душит мотор', damageCost: '€2 000–€3 000' },
                  { tier: 'orange', km: '170–210 тыс. км / 7–10 лет', action: 'Замена комплекта ремня ГРМ, помпы и приводного ремня', cost: '€650–€950', ifIgnored: 'Обрыв ремня загибает клапаны и ломает ГБЦ', damageCost: '€3 000–€5 000' },
                  { tier: 'red', km: '190–240 тыс. км / 10+ лет', action: 'Промывка/замена DPF, проверка форсунок и ТНВД на стружку', cost: '€600–€1 400', ifIgnored: 'Разжижение масла топливом или стружка убивают мотор', damageCost: '€2 500–€4 500' },
                  { tier: 'red', km: '210–250+ тыс. км / 12+ лет', action: 'Переборка сайлентблоков подвески, амортизаторов и опор двигателя', cost: '€850–€1 450', ifIgnored: 'Разбитая ходовая портит шины и не пройдёт ТО', damageCost: '€1 500–€2 400' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.9,
            badges: {
              en: ['380 Nm @ 1,750', 'Strong Highway Overtaking'],
              de: ['380 Nm @ 1.750', 'Souveräner Durchzug'],
              ru: ['380 Н·м @ 1 750', 'Лёгкие обгоны на трассе']
            }
          }
        }
      }
    ]
  }
});
