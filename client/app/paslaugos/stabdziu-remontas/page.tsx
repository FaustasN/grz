import ServicePageLayout from '../../components/services/ServicePageLayout';

export default function BrakeRepairPage() {
  return (
    <ServicePageLayout
      slug="brake-repair"
      title="Stabdžių remontas Vaidotuose"
      trackingId="service_stabdziu_remontas"
      imageAlt="Stabdžių remontas"
    >
      <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
        Kodėl stabdžių priežiūra yra tokia svarbi?
        </h2>
        <p className="text-base leading-relaxed">
        Stabdžių sistema yra viena svarbiausių automobilio saugumo dalių, todėl stabdžių
        remontas Vaidotuose atliekamas itin kruopščiai ir profesionaliai. Keičiame stabdžių
        kaladėles, diskus, būgnus, suportus, rankinio stabdžio trosus, stabdžių žarneles ir
        atliekame visos hidraulinės sistemos patikrą.
        </p>
      </div>
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-ink">
        Kada reikia keisti stabdžių kaladėles?
       </h3>
        <p className="text-base leading-relaxed">
        Dažniausi simptomai, rodantys stabdžių problemas: cypimas, vibracija stabdant, ilgėjantis
        stabdymo kelias, nuspaudus pedalą jis „krenta“, vairas vibruoja arba užsidega stabdžių
        lemputės skydelyje. Tai rimti požymiai, kurių ignoruoti nevalia.
        </p>
        <p className="text-base leading-relaxed">
        Stabdžių remontas Autovaldika servise padeda užtikrinti, kad automobilis būtų saugus
        tiek mieste, tiek važiuojant didesniu greičiu. Nesvarbu, ar reikia pakeisti tik kaladėles, ar
        atlikti pilną sistemos tvarkymą – viskuo pasirūpinsime.
        </p>
      </div>
    </ServicePageLayout>
  );
}
