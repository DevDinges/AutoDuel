// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tdi-evo-150
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tdi-evo-150',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tdi-evo-150',
        fuelType: 'diesel',
        hp: 150,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '360 Nm @ 1,600 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Мощный подхват на трассе' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['EA288 evo Belt Drive', 'Check Twin-Dosing AdBlue'], de: ['EA288 evo Zahnriemen', 'Twin-Dosing AdBlue prüfen'], ru: ['EA288 evo Ремень ГРМ', 'Проверить AdBlue'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI evo (150) I4 Turbo-Diesel', de: '2.0 TDI evo (150) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI evo (150) R4 Турбодизель' } },
                  { k: 'engineCode', v: 'DTSA / DTSB / DTTC / DXPA' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Updated EA288 evo aluminum-block diesel with 210,000 km timing belt and dual SCR AdBlue injection.', de: 'Weiterentwickelter EA288-evo-Aludiesel mit 210.000-km-Zahnriemen und Twin-Dosing-SCR.', ru: 'Обновлённый алюминиевый дизель EA288 evo с ремнём на 210 тыс. км и двойным впрыском AdBlue.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Proven EA288 evo Diesel — Watch Twin-Dosing AdBlue & Water Pump',
                strengths: ['210,000 km timing belt interval and low motorway wear make 300,000+ km routine for commuters.', '360 Nm torque delivers relaxed 2,000 rpm autobahn cruising.'],
                watchouts: ['Dual-SCR AdBlue injectors and NOx sensors can trigger warnings past 90,000–130,000 km.', 'Switchable coolant pump sleeve seepage around 110,000–150,000 km.'],
                beforeYouBuy: [
                  'Confirm no AdBlue countdown warning or engine check light appears on the digital cluster.',
                  'Inspect around the water-pump and thermostat housing for dried pink coolant crust.',
                  'Verify annual 15,000–20,000 km oil services rather than stretched 30,000 km fleet gaps.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Oil & filter service (15–20k km max) + AdBlue top-up', cost: '€210–€290', ifIgnored: 'Oil dilution from DPF regens', damageCost: '€700+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DSG oil & filter (60–80k km) + fuel filter', cost: '€380–€520', ifIgnored: 'Mechatronic wear & injector strain', damageCost: '€1,400+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'NOx / AdBlue injector & switchable water pump check', cost: '€480–€880', ifIgnored: 'AdBlue no-start lockout or overheat', damageCost: '€1,800–€3,000' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Front wishbone bushes, rear discs & glow plugs', cost: '€580–€920', ifIgnored: 'Uneven tyre wear & MOT brake fail', damageCost: '€1,300+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + water pump & tensioner', cost: '€720–€1,050', ifIgnored: 'Timing belt failure', damageCost: '€3,500–€5,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash clean, EGR cooler & dual-mass flywheel', cost: '€1,100–€1,950', ifIgnored: 'Limp mode or driveline chatter', damageCost: '€2,800–€4,200' }
                ]
              },
              de: {
                headline: 'Ausgereifter EA288 evo — AdBlue-Sensorik & Wasserpumpe prüfen',
                strengths: ['210.000 km Zahnriemenintervall und geringe Autobahndrehzahlen sichern hohe Laufleistungen.', '360 Nm Drehmoment sorgen für entspanntes Reisetempo bei niedrigem Verbrauch.'],
                watchouts: ['Twin-Dosing-AdBlue-Dosierventile und NOx-Sensoren melden sich teils ab 90–130 Tkm.', 'Schaltbare Wasserpumpe kann zwischen 110–150 Tkm undicht werden.'],
                beforeYouBuy: [
                  'Im Kombiinstrument prüfen, ob keine AdBlue-Restreichweiten-Warnung ansteht.',
                  'Rund um Wasserpumpe und Thermostatgehäuse auf rosa Kühlmittelspuren achten.',
                  'Kurze Ölwechsel-Intervalle (15–20 Tkm) statt überzogener 30.000-km-Flottenintervalle bevorzugen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölservice (max. 15–20 Tkm) & AdBlue nachfüllen', cost: '210–290 €', ifIgnored: 'Ölverdünnung durch DPF-Regeneration', damageCost: '700 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DSG-Öl & Filter (60–80 Tkm) + Kraftstofffilter', cost: '380–520 €', ifIgnored: 'Mechatronik-Verschleiß & Injektor-Last', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'NOx-/AdBlue-Ventil & Wasserpumpe prüfen', cost: '480–880 €', ifIgnored: 'AdBlue-Startverbot oder Überhitzung', damageCost: '1.800–3.000 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Querlenkerlager, hintere Scheiben & Glühkerzen', cost: '580–920 €', ifIgnored: 'Reifenverschleiß & HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Wasserpumpe erneuern', cost: '720–1.050 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.500–5.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung, AGR-Kühler & ZMS prüfen', cost: '1.100–1.950 €', ifIgnored: 'Notlauf oder Kupplungsklappern', damageCost: '2.800–4.200 €' }
                ]
              },
              ru: {
                headline: 'Надёжный дизель EA288 evo — проверьте AdBlue и помпу',
                strengths: ['Ремень ГРМ ходит 210 тыс. км, а низкие обороты на трассе легко дают ресурс за 300 тыс. км.', 'Тяга 360 Н·м обеспечивает лёгкие обгоны при скромном расходе.'],
                watchouts: ['Датчики NOx и форсунки AdBlue Twin-Dosing могут потребовать внимания к 90–130 тыс. км.', 'Управляемая помпа охлаждения иногда подтекает к 110–150 тыс. км.'],
                beforeYouBuy: [
                  'Убедитесь, что на приборной панели нет предупреждений об остатке хода AdBlue или Check Engine.',
                  'Осмотрите корпус термостата и помпы на следы розового антифриза.',
                  'Выбирайте машины с заменой масла раз в 15–20 тыс. км, а не раз в 30 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (15–20 тыс. км) и долив AdBlue', cost: '€210–290', ifIgnored: 'Разжижение масла соляркой при прожигах', damageCost: '€700+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DSG (60–80 тыс.) + топливный фильтр', cost: '€380–520', ifIgnored: 'Износ мехатроника и ТНВД', damageCost: '€1 400+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Проверка форсунки AdBlue / датчика NOx и помпы', cost: '€480–880', ifIgnored: 'Блокировка запуска AdBlue или перегрев', damageCost: '€1 800–3 000' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сайлентблоки рычагов, задние диски и свечи накала', cost: '€580–920', ifIgnored: 'Износ шин и провал техосмотра', damageCost: '€1 300+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой и роликами', cost: '€720–1 050', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 500–5 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Промывка DPF, охладитель EGR и маховик', cost: '€1 100–1 950', ifIgnored: 'Аварийный режим или стук маховика', damageCost: '€2 800–4 200' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 8.6, badges: { en: ['360 Nm @ 1,600 rpm', 'Strong Autobahn Pull'], de: ['360 Nm ab 1.600 U/min', 'Starker Durchzug'], ru: ['360 Н·м с 1 600 об.', 'Уверенный обгон'] } }
        }
      }
    ]
  }
});
