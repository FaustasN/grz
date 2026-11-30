import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/3d-ratu-suvedimas";
const TITLE = "3D ratų suvedimas Vilniuje, Vaidotuose";
const DESCRIPTION =
  "3D ratų suvedimas Vaidotuose, Vilniuje: ratų geometrija reguliuojama modernia įranga pagal gamintojo parametrus. Tel. +370 618 81791.";
const IMAGE = "/caralignment.webp";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "3D ratų suvedimas Vilnius, ratų suvedimas Vaidotuose, ratų geometrija, ratų geometrijos reguliavimas, ratų suvedimas Vilnius, 3D ratų geometrija, ratų geometrijos reguliavimas Vilnius",
  image: IMAGE,
});

export default function WheelAlignmentLayout({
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
              { name: "3D ratų suvedimas", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
