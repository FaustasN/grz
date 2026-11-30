import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/zibintu-remontas";
const TITLE = "Žibintų poliravimas ir reguliavimas Vilniuje";
const DESCRIPTION =
  "Žibintų poliravimas, reguliavimas ir remontas Vaidotuose, Vilniuje. Geresnis matomumas tamsoje ir saugesnė kelionė. Tel. +370 618 81791.";
const IMAGE = "/headlightsrepair.webp";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "žibintų poliravimas Vilnius, žibintų reguliavimas, žibintų remontas Vaidotuose, žibintų poliravimas Vaidotuose, žibintų atnaujinimas, priekinių žibintų poliravimas",
  image: IMAGE,
});

export default function HeadlightRepairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH, image: IMAGE })
          ).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Pradžia", path: "/" },
              { name: "Paslaugos", path: "/paslaugos" },
              { name: "Žibintų remontas", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
