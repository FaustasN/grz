export type Service = {
  slug: string;
  title: string;
  href: string;
  image: string;
  summary: string;
  areaNote: string;
};

/** Single source for every place that lists the services. */
export const services: Service[] = [
  {
    slug: 'diagnostics',
    title: 'Kompiuterinė diagnostika',
    href: '/paslaugos/diagnostika',
    image: '/pvz.webp',
    summary: 'Gedimų kodų nuskaitymas ir automobilio sistemų patikra.',
    areaNote: 'Užsidegė variklio lemputė? Diagnostikai patogu atvykti iš Pagirių, Baltosios Vokės, Trakų Vokės, Panerių ir viso Vilniaus.',
  },
  {
    slug: 'oil-change',
    title: 'Tepalų keitimas',
    href: '/paslaugos/tepalu-keitimas',
    image: '/oilchange.webp',
    summary: 'Variklio alyvos ir filtrų keitimas.',
    areaNote: 'Tepalus keičiame Vaidotuose – arti Pagirių, Baltosios Vokės, Trakų Vokės ir Panerių, patogu ir atvykstant iš Vilniaus.',
  },
  {
    slug: 'wheel-alignment',
    title: '3D ratų suvedimas',
    href: '/paslaugos/3d-ratu-suvedimas',
    image: '/caralignment.webp',
    summary: 'Ratų geometrijos matavimas ir reguliavimas 3D stendu.',
    areaNote: '3D ratų suvedimui laukiame vairuotojų iš Vilniaus, Pagirių, Baltosios Vokės, Trakų Vokės ir Panerių.',
  },
  {
    slug: 'suspension-repair',
    title: 'Važiuoklės remontas',
    href: '/paslaugos/vaziuokles-remontas',
    image: '/suspensionrepair.webp',
    summary: 'Važiuoklės patikra ir susidėvėjusių dalių keitimas.',
    areaNote: 'Važiuoklę tvarkome Vaidotuose: pas mus lengva atvažiuoti iš Panerių, Trakų Vokės, Baltosios Vokės, Pagirių ir kitų Vilniaus vietų.',
  },
  {
    slug: 'brake-repair',
    title: 'Stabdžių remontas',
    href: '/paslaugos/stabdziu-remontas',
    image: '/brakerepair.webp',
    summary: 'Kaladėlių, diskų, suportų keitimas ir hidraulinės sistemos patikra.',
    areaNote: 'Stabdžių remonto nereikia ieškoti toli – servisas Vaidotuose yra šalia Pagirių, Baltosios Vokės, Trakų Vokės ir Panerių.',
  },
  {
    slug: 'body-repair',
    title: 'Kėbulų remontas ir meninis lyginimas',
    href: '/paslaugos/kebulo-remontas',
    image: '/carbodyrepair.webp',
    summary: 'Kėbulo remontas po eismo įvykių ir įlenkimų lyginimas.',
    areaNote: 'Kėbulo įlenkimus lyginame Vaidotuose – netoli Trakų Vokės, Panerių, Pagirių ir Baltosios Vokės.',
  },
  {
    slug: 'headlight-repair',
    title: 'Žibintų remontas',
    href: '/paslaugos/zibintu-remontas',
    image: '/headlightsrepair.webp',
    summary: 'Žibintų remontas ir poliravimas.',
    areaNote: 'Žibintų poliravimui ir reguliavimui užsukite į Vaidotus – iš Pagirių, Baltosios Vokės, Trakų Vokės ar Panerių tai visai netoli.',
  },
];

const FALLBACK_IMAGE = '/pvz.webp';

export function getServiceImage(slug: string): string {
  return services.find((service) => service.slug === slug)?.image ?? FALLBACK_IMAGE;
}
