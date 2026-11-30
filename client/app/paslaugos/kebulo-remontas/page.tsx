import ServicePageLayout from '../../components/services/ServicePageLayout';

export default function BodyRepairPage() {
  return (
    <ServicePageLayout
      slug="body-repair"
      title="Meninis lyginimas ir kėbulo remontas"
      trackingId="service_kebulo_remontas"
      imageAlt="Kėbulų remontas / Meninis lyginimas"
    >
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
        Kada verta rinktis meninį kėbulo lyginimą?
        </h2>
        <p className="text-base leading-relaxed">
        Ne visuomet įlenkimų ar smulkių pažeidimų šalinimui reikia skubėti dažyti kėbulą ar atlikti brangius remontus. 
        Meninis lyginimas leidžia pašalinti įlenkimus be dažymo, išlaikant automobilio originalią išvaizdą ir sutaupant laiką bei pinigus.
        </p>
      </div>
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-ink">
        Kokios naudos galima tikėtis?
       </h3>
        <p className="text-base leading-relaxed">
        Ši procedūra efektyviai atkuria kėbulo paviršių, neprarandant automobilio vertės.
         Tai ypač naudinga, kai pažeidimai nedideli arba atsirado dėl smulkių incidentų, tokių kaip kruša ar durų įlenkimai stovėjimo aikštelėje.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="text-xl sm:text-2xl font-semibold text-ink">
        Kiek kainuoja meninis lyginimas?
       </h4>
        <p className="text-base leading-relaxed">
        Darbų kainos prasideda nuo 15 eurų, todėl tai yra ekonomiškas sprendimas, palyginti su tradiciniu kėbulo remontu ir dažymu.
        </p>
      </div>
    </ServicePageLayout>
  );
}
