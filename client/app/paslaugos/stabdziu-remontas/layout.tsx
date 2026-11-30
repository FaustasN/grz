import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/stabdziu-remontas";
const TITLE = "Stabdžių remontas Vaidotuose – kaladėlės, diskai";
const DESCRIPTION =
  "Stabdžių remontas Vaidotuose: kaladėlių ir diskų keitimas, stabdžių sistemos patikra. Vairas vibruoja stabdant? Atvykite. Tel. +370 618 81791.";
const IMAGE = "/brakerepair.webp";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "stabdžių remontas Vaidotuose, stabdžių kaladėlių keitimas, stabdžių diskų keitimas, stabdžių remontas Vilnius, stabdžių kaladėlių ir diskų keitimas",
  image: IMAGE,
});

export default function BrakeRepairLayout({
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
              { name: "Stabdžių remontas", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
