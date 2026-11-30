import ServicePageLayout from '../../components/services/ServicePageLayout';

export default function HeadlightRepairPage() {
  return (
    <ServicePageLayout
      slug="headlight-repair"
      title="Žibintų poliravimas, reguliavimas ir remontas"
      trackingId="service_zibintu_remontas"
      imageAlt="Žibintų remontas"
    >
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
        Kodėl žibintų reguliavimas yra svarbus?
        </h2>
        <p className="text-base leading-relaxed">
        Tikslus žibintų reguliavimas užtikrina, kad matomumas kelyje būtų optimalus, o Jūs nevaržytumėte kitų eismo dalyvių akies.
         Netinkamai sureguliuoti žibintai gali kelti pavojų tiek Jums, tiek priešpriešiniams vairuotojams.
        </p>
      </div>
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-ink">
        Kaip atliekamas žibintų reguliavimas?
       </h3>
        <p className="text-base leading-relaxed">
       Autovaldika servise žibintai reguliuojami naudojant specializuotą įrangą, turinčią visus reikiamus sertifikatus. 
        Procedūra reikalauja ypatingo tikslumo, kad spindulys nukryptų tiksliai pagal gamintojo nustatytus parametrus.
        </p>
      </div>
    </ServicePageLayout>
  );
}
