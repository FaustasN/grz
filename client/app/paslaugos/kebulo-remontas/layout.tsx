import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/kebulo-remontas";
const TITLE = "Meninis lyginimas be dažymo Vilniuje";
const DESCRIPTION =
  "Meninis įlenkimų lyginimas be dažymo ir kėbulo remontas Vaidotuose, Vilniuje. Išsaugomi gamykliniai dažai ir automobilio vertė. Tel. +370 618 81791.";
const IMAGE = "/carbodyrepair.webp";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "meninis lyginimas Vilnius, įlenkimų lyginimas be dažymo, kėbulo remontas Vaidotuose, meninis lyginimas Vaidotuose, įlenkimų šalinimas be dažymo, kėbulo įlenkimų lyginimas",
  image: IMAGE,
});

export default function BodyRepairLayout({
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
              { name: "Kėbulo remontas", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
