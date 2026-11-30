import { buildMetadata, breadcrumbJsonLd } from "../lib/seo";

export const metadata = buildMetadata({
  path: "/galerija",
  title: "Darbų galerija – prieš ir po remonto | Autovaldika",
  description:
    "Autovaldika atliktų darbų nuotraukos prieš ir po remonto. Visi darbai atlikti mūsų autoservise Vaidotuose.",
  keywords:
    "automobilių remonto darbai, prieš ir po remonto, meninio lyginimo pavyzdžiai, Autovaldika galerija",
});

export default function GalleryLayout({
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
            breadcrumbJsonLd([
              { name: "Pradžia", path: "/" },
              { name: "Galerija", path: "/galerija" },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
