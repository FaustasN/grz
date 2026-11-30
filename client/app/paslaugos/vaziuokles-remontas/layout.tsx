import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/vaziuokles-remontas";
const TITLE = "Važiuoklės ir pakabos remontas Vaidotuose";
const DESCRIPTION =
  "Važiuoklės ir pakabos remontas Vaidotuose: amortizatorių, šarnyrų, traukių keitimas. Saugesnis ir patogesnis važiavimas. Tel. +370 618 81791.";
const IMAGE = "/suspensionrepair.webp";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "važiuoklės remontas Vaidotuose, pakabos remontas, amortizatorių keitimas, šarnyrų keitimas, traukių keitimas, važiuoklės remontas Vilnius, pakabos remontas Vilnius, važiuoklės diagnostika",
  image: IMAGE,
});

export default function SuspensionRepairLayout({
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
              { name: "Važiuoklės remontas", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
