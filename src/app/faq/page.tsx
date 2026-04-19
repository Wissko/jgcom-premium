import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | Prestataire technique événementiel",
  description:
    "Questions fréquentes sur les prestations techniques événementielles JGCOM : sonorisation, éclairage, vidéo, structures, scènes, tentes, logistique et accompagnement de projet.",
  alternates: { canonical: "/faq" },
};

const questions = [
  {
    q: "Quelles prestations propose JGCOM ?",
    a: "JGCOM propose des prestations techniques événementielles comprenant la sonorisation, l’éclairage, la vidéo, les structures, les scènes, les tentes, la décoration et le mobilier selon la nature du projet.",
  },
  {
    q: "Pour quels types de clients JGCOM intervient-il ?",
    a: "JGCOM accompagne les entreprises, les collectivités et les agences sur des événements professionnels, institutionnels, culturels ou corporate nécessitant une exécution technique fiable.",
  },
  {
    q: "JGCOM intervient-il à Paris et en Île-de-France ?",
    a: "Oui. L’entreprise intervient à Paris et en Île-de-France sur des dispositifs techniques événementiels adaptés au lieu, au format de l’événement et au niveau d’image attendu.",
  },
  {
    q: "Pourquoi faire appel à un prestataire technique événementiel ?",
    a: "Un prestataire technique événementiel permet de structurer les moyens son, lumière, vidéo et installation pour rendre l’événement plus lisible, plus fluide et plus cohérent pour le public comme pour les organisateurs.",
  },
  {
    q: "JGCOM peut-il coordonner plusieurs lots techniques sur un même événement ?",
    a: "Oui. JGCOM peut réunir plusieurs prestations sur un même projet pour mieux coordonner le dispositif global et simplifier le pilotage technique de l’événement.",
  },
];

export default function FaqPage() {
  return (
    <main style={{ background: "#F2EFE8", color: "#1F2F3D", padding: "clamp(6rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "0.58rem", letterSpacing: "0.26em", textTransform: "uppercase", color: "#2E5F95" }}>
          FAQ
        </p>
        <h1 style={{ marginTop: "1rem", fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.95, letterSpacing: "-0.04em", maxWidth: "12ch" }}>
          Les questions fréquentes autour des prestations JGCOM.
        </h1>
        <div style={{ marginTop: "3rem", display: "grid", gap: "1rem" }}>
          {questions.map((item) => (
            <section key={item.q} style={{ background: "#FBF8F2", border: "1px solid rgba(31,47,61,0.08)", padding: "clamp(1.5rem, 3vw, 2.5rem)" }}>
              <h2 style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: "clamp(1.2rem, 2.2vw, 1.8rem)", letterSpacing: "-0.02em" }}>{item.q}</h2>
              <p style={{ marginTop: "0.9rem", maxWidth: "54rem", fontSize: "1rem", lineHeight: 1.85, color: "#31475D" }}>{item.a}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
