import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prestataire événementiel à Paris et en Île-de-France",
  description:
    "JGCOM intervient à Paris et en Île-de-France pour des prestations techniques événementielles : sonorisation, éclairage, vidéo, structures, scènes, tentes, décoration et mobilier.",
  alternates: { canonical: "/zones" },
};

const areas = [
  "Paris",
  "Île-de-France",
  "Petite couronne",
  "Grande couronne",
  "Sites événementiels privés",
  "Espaces institutionnels et publics",
];

export default function ZonesPage() {
  return (
    <main style={{ background: "#F2EFE8", color: "#1F2F3D", padding: "clamp(6rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.58rem", letterSpacing: "0.26em", textTransform: "uppercase", color: "#2E5F95" }}>
          Zones d’intervention
        </p>
        <h1 style={{ marginTop: "1rem", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.95, letterSpacing: "-0.04em", maxWidth: "12ch" }}>
          JGCOM accompagne les événements à Paris et en Île-de-France.
        </h1>
        <p style={{ marginTop: "1.5rem", maxWidth: "44rem", fontSize: "1rem", lineHeight: 1.9, color: "#31475D" }}>
          Le site doit rendre claire la zone d’intervention de JGCOM pour répondre aux recherches locales et aux demandes géolocalisées. L’entreprise intervient à Paris et en Île-de-France sur des dispositifs techniques pour entreprises, collectivités et agences.
        </p>

        <div style={{ marginTop: "2.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
          {areas.map((area) => (
            <div key={area} style={{ background: "#FBF8F2", border: "1px solid rgba(31,47,61,0.08)", padding: "1.25rem 1.5rem", fontFamily: "var(--font-manrope)", fontWeight: 700 }}>
              {area}
            </div>
          ))}
        </div>

        <section style={{ marginTop: "3rem", background: "#FBF8F2", border: "1px solid rgba(31,47,61,0.08)", padding: "clamp(1.5rem, 3vw, 2.5rem)" }}>
          <h2 style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.5rem)", letterSpacing: "-0.03em" }}>
            Pourquoi cette page compte pour le SEO local
          </h2>
          <p style={{ marginTop: "1rem", maxWidth: "52rem", fontSize: "1rem", lineHeight: 1.9, color: "#31475D" }}>
            Les recherches comme “prestataire événementiel Paris”, “prestataire technique événementiel Île-de-France” ou “sonorisation événementielle Paris” ont besoin de repères géographiques explicites. Cette page aide à clarifier les zones couvertes et le type de projets que JGCOM peut accompagner dans ces territoires.
          </p>
        </section>

        <div style={{ marginTop: "3rem", display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
          <Link href="/services" style={{ padding: "0.9rem 2rem", background: "#203A57", color: "#fff", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>
            Voir les prestations
          </Link>
          <Link href="/clients" style={{ padding: "0.9rem 2rem", border: "1px solid rgba(31,47,61,0.14)", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>
            Voir les clients
          </Link>
        </div>
      </div>
    </main>
  );
}
