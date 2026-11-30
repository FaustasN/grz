import { buildMetadata, serviceJsonLd, breadcrumbJsonLd } from "../../lib/seo";

const PATH = "/paslaugos/diagnostika";
const TITLE = "Kompiuterinė automobilio diagnostika Vaidotuose";
const DESCRIPTION =
  "Kompiuterinė automobilio diagnostika Vaidotuose: nuskaitome klaidų kodus ir randame gedimo priežastį. Registruokitės tel. +370 618 81791.";
const IMAGE = "/og-default.jpg";

export const metadata = buildMetadata({
  path: PATH,
  title: `${TITLE} | Autovaldika`,
  description: DESCRIPTION,
  keywords:
    "kompiuterinė diagnostika, automobilio diagnostika Vaidotuose, variklio diagnostika, klaidų nuskaitymas, automobilio kompiuterinė diagnostika Vilnius, check engine lemputė, variklio klaidų nuskaitymas, autodiagnostika",
});

export default function DiagnosticsLayout({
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
              { name: "Diagnostika", path: PATH },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
