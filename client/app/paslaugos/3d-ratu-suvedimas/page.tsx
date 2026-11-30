import ServicePageLayout from '../../components/services/ServicePageLayout';

export default function WheelAlignmentPage() {
  return (
    <ServicePageLayout
      slug="wheel-alignment"
      title="3D ratų suvedimas Vaidotuose"
      trackingId="service_3d_ratu_suvedimas"
      imageAlt="3D ratų suvedimas"
    >
      <div className="space-y-3">
        <p className="text-base leading-relaxed"> 3D ratų suvedimas Vaidotuose atliekamas su modernia įranga,
           kuri leidžia tiksliai sureguliuoti ratų geometriją pagal gamintojo parametrus.
            Taisyklingi ratų kampai užtikrina saugų vairavimą, mažesnį padangų dėvėjimąsi 
            ir stabilų automobilio valdymą bet kokiu greičiu.</p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
        Kada reikėtų atlikti ratų suvedimą?
        </h2>
        <p className="text-base leading-relaxed">
        Netaisyklinga geometrija dažnai pasireiškia trauka į vieną pusę, vibruojančiu vairu, greitu
        padangų nusidėvėjimu arba nestabilumu važiuojant nelygiu keliu. Daugelis vairuotojų
         nesupranta, kad net menkas smūgis į duobę ar bordiūrą gali pakeisti ratų kampus ir
       pabloginti valdymą.
        </p>
      </div>
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-ink">
        Ką atliekame suvedimo metu?
        </h3>
        <p className="text-base leading-relaxed">
        Patikriname priekinių ir galinių ratų kampus, sureguliuojame suvedimą, išvirtimą, caster
        kampą, vairo centravimą. Po procedūros pateikiame aiškią ataskaitą, kurioje matosi
        sustatyti parametrai „prieš ir po“. 
        Mūsų servise 3D ratų suvedimas yra greitas, tikslus ir atliekamas naudojant patikimą,
        sertifikuotą įrangą. Tai viena svarbiausių paslaugų norint užtikrinti saugų ir komfortišką
        vairavimą Vaidotuose ir Vilniaus rajone.
        </p>
      </div>
    </ServicePageLayout>
  );
}
