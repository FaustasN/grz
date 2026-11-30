import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/tepalu-keitimas";
const TITLE = "Tepalų keitimas Vaidotuose – alyva ir filtrai";
const DESCRIPTION =
  "Tepalų (alyvos) ir filtrų keitimas Vaidotuose. Reguliarus alyvos keitimas saugo variklį nuo dėvėjimosi. Registruokitės tel. +370 618 81791.";
const IMAGE = "/oilchange.webp";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "tepalų keitimas Vaidotuose, alyvos keitimas, variklio alyvos keitimas, filtrų keitimas, tepalų keitimas Vilnius, alyvos ir filtrų keitimas, variklio tepalų keitimas",
  image: IMAGE,
});

export default function OilChangeLayout({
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
              { name: "Tepalų keitimas", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
