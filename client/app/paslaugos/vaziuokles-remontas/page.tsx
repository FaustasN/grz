import ServicePageLayout from '../../components/services/ServicePageLayout';

export default function SuspensionRepairPage() {
  return (
    <ServicePageLayout
      slug="suspension-repair"
      title="Važiuoklės ir pakabos remontas Vaidotuose"
      trackingId="service_vaziuokles_remontas"
      imageAlt="Važiuoklės remontas"
    >
      <div className="space-y-3">
        <p className="text-base leading-relaxed">Važiuoklės remontas Vaidotuose – tai paslauga, kuri reikalauja patirties ir tikslumo, nes
        važiuoklė tiesiogiai lemia automobilio stabilumą, komfortą ir saugumą. Autovaldika servise
        atliekame visų važiuoklės elementų patikrą ir remontą: amortizatorių keitimą, trauklių,
         šarnyrų, įvorių, stabilizatoriaus traukių, guolių ir kitų dalių keitimą.</p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
        Kada reikėtų tvarkyti važiuoklę?
        </h2>
        <p className="text-base leading-relaxed">
        Dažniausi požymiai, rodantys, kad važiuoklei reikia dėmesio: bildesiai, klaksėjimas, vairas
       traukia į šoną, nelygus padangų nusidėvėjimas, automobilis „plaukioja“ važiuojant.
             Važiuoklė nuolat patiria apkrovas, todėl natūralu, kad dalys dėvisi greičiau, ypač važinėjant
           prastesniais keliais.
        </p>
        <h3 className="text-xl sm:text-2xl font-semibold text-ink">
        Kuo išsiskiriame?
        </h3>
        <p className="text-base leading-relaxed">Mūsų meistrai turi patirties dirbant tiek su ekonomiškais automobiliais, tiek su premium
        klasės modeliais. Diagnozuojame ne tik gedimą, bet ir priežastį, kodėl jis atsirado, kad
        ateityje būtų išvengta pakartotinių remonto darbų.
        Važiuoklės remontas atliekamas operatyviai, naudojant tik patikimų gamintojų detales.
        Galime derinti remonto darbus su 3D ratų suvedimu, kad automobilis būtų saugus ir
        stabilus iškart po remonto.</p>
      </div>
    </ServicePageLayout>
  );
}
