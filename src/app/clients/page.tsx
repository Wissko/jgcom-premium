import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prestataire technique événementiel pour entreprises, collectivités et agences",
  description:
    "JGCOM accompagne entreprises, collectivités et agences avec des prestations techniques événementielles : sonorisation, éclairage, vidéo, structures, scènes, tentes, décoration et mobilier.",
  alternates: { canonical: "/clients" },
};

const segments = [
  {
    title: "Entreprises",
    text: "Conventions, séminaires, lancements, soirées corporate et événements de marque demandent une exécution lisible, fluide et cohérente avec le niveau d’image attendu. JGCOM intervient pour structurer le dispositif technique, sécuriser les prises de parole et donner plus de tenue à l’ensemble de l’événement.",
  },
  {
    title: "Collectivités",
    text: "Les événements publics et institutionnels imposent une organisation rigoureuse, une installation fiable et une bonne coordination entre les différents moyens techniques. JGCOM accompagne les collectivités sur des dispositifs qui doivent rester robustes, compréhensibles et adaptés au contexte du lieu comme du public.",
  },
  {
    title: "Agences",
    text: "Pour une agence, le prestataire technique doit être capable d’absorber la complexité du terrain sans dégrader l’intention de départ. JGCOM intervient comme partenaire d’exécution pour aligner les moyens techniques avec la scénographie, le rythme du projet et les contraintes de production.",
  },
];

export default function ClientsPage() {
  return (
    <main style={{ background: "#F2EFE8", color: "#1F2F3D", padding: "clamp(6rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.58rem", letterSpacing: "0.26em", textTransform: "uppercase", color: "#2E5F95" }}>
          Clients
        </p>
        <h1 style={{ marginTop: "1rem", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.95, letterSpacing: "-0.04em", maxWidth: "12ch" }}>
          Une offre pensée pour les entreprises, les collectivités et les agences.
        </h1>
        <p style={{ marginTop: "1.5rem", maxWidth: "44rem", fontSize: "1rem", lineHeight: 1.9, color: "#31475D" }}>
          JGCOM adapte ses prestations techniques événementielles aux besoins de ses différents clients : exigences d’image pour les entreprises, fiabilité et coordination pour les collectivités, exécution rigoureuse pour les agences et dispositifs complexes.
        </p>

        <div style={{ marginTop: "3rem", display: "grid", gap: "1.5rem" }}>
          {segments.map((segment) => (
            <section key={segment.title} style={{ background: "#FBF8F2", border: "1px solid rgba(31,47,61,0.08)", padding: "clamp(1.5rem, 3vw, 2.5rem)" }}>
              <h2 style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.5rem)", letterSpacing: "-0.03em" }}>{segment.title}</h2>
              <p style={{ marginTop: "1rem", maxWidth: "52rem", fontSize: "1rem", lineHeight: 1.9, color: "#31475D" }}>{segment.text}</p>
            </section>
          ))}
        </div>

        <div style={{ marginTop: "3rem", display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
          <Link href="/services" style={{ padding: "0.9rem 2rem", background: "#203A57", color: "#fff", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>
            Voir les prestations
          </Link>
          <Link href="/faq" style={{ padding: "0.9rem 2rem", border: "1px solid rgba(31,47,61,0.14)", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>
            Lire la FAQ
          </Link>
        </div>
      </div>
    </main>
  );
}
