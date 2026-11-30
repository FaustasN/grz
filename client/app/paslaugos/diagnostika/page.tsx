import ServicePageLayout from '../../components/services/ServicePageLayout';

export default function DiagnosticsPage() {
  return (
    <ServicePageLayout
      slug="diagnostics"
      title="Kompiuterinė automobilio diagnostika Vaidotuose"
      trackingId="service_diagnostika"
      imageAlt="Kompiuterinė diagnostika"
    >
      <div className="space-y-3">
        <p className="text-base leading-relaxed"> Kompiuterinė automobilio diagnostika Vaidotuose – tai greitas ir tikslus būdas nustatyti automobilio gedimus dar prieš jiems tampant rimtesnėmis problemomis. 
          Mūsų servise atliekame profesionalią variklio, elektronikos ir valdymo blokų diagnostiką, naudodami modernią įrangą, kuri leidžia matyti realius automobilio sistemos parametrus. Diagnostikos metu tikriname variklio darbą, klaidų kodus, kuro tiekimo sistemą, uždegimo modulį, turbinos slėgį, oro srauto matuoklę, DPF būklę, ABS / ESP sistemas, klimato kontrolę ir kitus svarbius parametrus. Reikšminga tai, kad ne tik perskaitome klaidas, bet ir nustatome jų priežastis – tai dažnai padeda išvengti bereikalingų išlaidų arba netinkamų detalių keitimo.</p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
        Kada būtina atlikti diagnostiką?
        </h2>
        <p className="text-base leading-relaxed">
     Jei užsidega „Check Engine“, automobilis trūkčioja, padidėja kuro sąnaudos, atsiranda keistas kvapas, sumažėja trauka arba matote kitus elektronikos sutrikimus – diagnostika leidžia suprasti tikrąją būklę. Pas mus diagnostika trunka vos 20–30 minučių, todėl klientai dažnai ją renkasi net profilaktiškai. Autovaldika servise Vaidotuose gausite aiškų, suprantamą gedimų paaiškinimą ir rekomendaciją, kaip juos pašalinti. Tikslumas, greitis ir ilgametė patirtis leidžia mums diagnozuoti ir sudėtingiausius gedimus tiek naujesniuose, tiek senesniuose automobiliuose.
        </p>
      </div>
    </ServicePageLayout>
  );
}
