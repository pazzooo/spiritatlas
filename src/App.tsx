/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  { id: "all", label: "Alles", glyph: "✦" },
  { id: "chakras", label: "Chakras", glyph: "◎" },
  { id: "astrologie", label: "Astrologie", glyph: "☽" },
  { id: "alchemie", label: "Alchemie", glyph: "⚗" },
  { id: "numerologie", label: "Numerologie", glyph: "∞" },
  { id: "geometrie", label: "Heilige Geometrie", glyph: "△" },
  { id: "meditation", label: "Meditation", glyph: "◉" },
  { id: "kabbala", label: "Kabbala", glyph: "✡" },
  { id: "schamanismus", label: "Schamanismus", glyph: "🜃" },
  { id: "tarot", label: "Tarot", glyph: "☽" },
];

const ARTICLES = [
  {
    id: 1,
    category: "chakras",
    title: "Das Wurzelchakra",
    subtitle: "Muladhara — Fundament des Seins",
    glyph: "⬤",
    color: "#c0392b",
    tags: ["Erdung", "Überleben", "Stabilität"],
    readTime: "4 Min",
    preview:
      "Das erste Chakra sitzt am Steißbein und verbindet uns mit der Erde. Es regiert unsere Grundbedürfnisse und das Urvertrauen ins Leben.",
    body: "Das Muladhara-Chakra (Sanskrit: मूलाधार) ist das erste der sieben Hauptchakras. Es sitzt am Perineum und wird mit dem Element Erde assoziiert.\n\n**Symbolik:** Ein vierblättriger Lotus, tief purpurrot, mit einem nach unten zeigenden Dreieck — das Symbol der Erdkraft.\n\n**Funktion:** Muladhara reguliert Überleben, Sicherheit und körperliche Gesundheit. Ein balanciertes Wurzelchakra schenkt Stabilität und Urvertrauen.\n\n**Blockaden:** Angst, Ruhelosigkeit, materielle Obsession oder Gleichgültigkeit gegenüber dem eigenen Körper.\n\n**Aktivierung:** Barfuß gehen, Gartenarbeit, rote Nahrungsmittel, Hematit-Kristalle, der Klang LAM.",
  },
  {
    id: 2,
    category: "chakras",
    title: "Das Kronenchakra",
    subtitle: "Sahasrara — Tor zur Unendlichkeit",
    glyph: "◌",
    color: "#9b59b6",
    tags: ["Erleuchtung", "Göttlichkeit", "Bewusstsein"],
    readTime: "5 Min",
    preview:
      "Das siebte Chakra öffnet die Verbindung zum Universalbewusstsein. Hier endet das individuelle Selbst und das Unendliche beginnt.",
    body: "Sahasrara — der Tausendblättrige Lotus — ist das höchste Chakra im menschlichen Energiesystem. Es liegt am Scheitel des Kopfes.\n\n**Element:** Jenseits aller Elemente — reines Bewusstsein, Licht, Äther.\n\n**Farbe:** Violett bis reines Weiß — die Vereinigung aller Spektralfarben.\n\n**Erfahrung:** In tiefer Meditation berichten Menschen von einem Auflösen der Ich-Grenzen, von Allverbundenheit und zeitlosem Frieden.\n\n**Blockaden:** Dogmatismus, spiritueller Hochmut, Dissoziation.\n\n**Aktivierung:** Stille Kontemplation, Pranayama, Amethyst-Kristalle, der Klang OM.",
  },
  {
    id: 3,
    category: "astrologie",
    title: "Mondphasen & Psyche",
    subtitle: "Der Mond als Spiegel der Seele",
    glyph: "☽",
    color: "#c0a060",
    tags: ["Mond", "Zyklus", "Intuition"],
    readTime: "6 Min",
    preview:
      "Die acht Phasen des Mondes spiegeln den Rhythmus von Werden und Vergehen — und beeinflussen unser emotionales Innenleben tiefer, als wir denken.",
    body: "Seit Jahrtausenden beobachten Menschen den Mond und fühlen seinen Einfluss. Moderne Chronobiologie bestätigt: Mondlicht beeinflusst Schlafmuster.\n\n**Neumond:** Saat der Intention. Ideal für neue Projekte und innere Stille.\n\n**Zunehmender Mond:** Wachstum, Aufbau, Aktivierung. Energie steigt.\n\n**Vollmond:** Kulminationspunkt. Emotionen erreichen ihr Maximum.\n\n**Abnehmender Mond:** Loslassen, Reinigung, Reflexion. Ideal zum Beenden alter Muster.\n\n**Der Mond im Geburtshoroskop** zeigt, wie wir emotional reagieren und was uns nährt.",
  },
  {
    id: 4,
    category: "astrologie",
    title: "Die Zwölf Häuser",
    subtitle: "Schauplätze des Lebens",
    glyph: "⌂",
    color: "#2980b9",
    tags: ["Horoskop", "Lebensbereiche", "Deutung"],
    readTime: "7 Min",
    preview:
      "Die zwölf astrologischen Häuser zeigen die Lebensbühnen — von Identität über Beziehungen bis zu Karma und Transzendenz.",
    body: "Das astrologische Rad ist in zwölf Häuser unterteilt, die verschiedene Lebensbereiche repräsentieren.\n\n**1. Haus — Persönlichkeit:** Das Selbstbild, erster Eindruck, der Körper.\n\n**4. Haus — Wurzeln:** Familie, Herkunft, Heimat.\n\n**7. Haus — Partnerschaften:** Ehe, Verbündete, offene Feinde.\n\n**8. Haus — Transformation:** Tod, Sexualität, das Okkulte.\n\n**10. Haus — Berufung:** Karriere, öffentliches Ansehen.\n\n**12. Haus — Auflösung:** Das Verborgene, Karma, spiritueller Rückzug.",
  },
  {
    id: 5,
    category: "alchemie",
    title: "Die Vier Elemente",
    subtitle: "Feuer, Wasser, Erde, Luft",
    glyph: "⚗",
    color: "#e67e22",
    tags: ["Elemente", "Transformation", "Natur"],
    readTime: "5 Min",
    preview:
      "Die Vier Elemente der klassischen Alchemie sind keine bloßen Substanzen — sie sind Prinzipien des Seins, Qualitäten der Wirklichkeit.",
    body: "In der hermetischen Philosophie sind die vier Elemente die Grundbausteine der Manifestation.\n\n**Feuer (warm & trocken):** Wille, Transformation, Inspiration. Rot.\n\n**Wasser (kalt & feucht):** Gefühl, Intuition, Unbewusstes. Blau.\n\n**Erde (kalt & trocken):** Körper, Materie, Ausdauer, Manifestation. Grün.\n\n**Luft (warm & feucht):** Geist, Kommunikation, Ideen, Freiheit. Gelb.\n\n**Quinta Essentia** — das fünfte Element — ist das, was alle vier durchdringt: reines Bewusstsein, Äther, das Göttliche Selbst.",
  },
  {
    id: 6,
    category: "geometrie",
    title: "Die Blume des Lebens",
    subtitle: "Das Muster hinter der Schöpfung",
    glyph: "✾",
    color: "#16a085",
    tags: ["Geometrie", "Schöpfung", "Muster"],
    readTime: "6 Min",
    preview:
      "In den überlappenden Kreisen der Blume des Lebens verbergen sich alle Formen der Existenz — ein geometrisches Mandala der Schöpfung.",
    body: "Die Blume des Lebens ist eines der ältesten Symbole der Menschheit. Sie findet sich in Tempeln in Ägypten, China, Indien und Griechenland.\n\n**Aufbau:** 19 überlappende Kreise auf hexagonalem Raster. Alle platonischen Körper sind darin enthalten.\n\n**Metatrons Würfel** enthält alle fünf platonischen Körper:\n\n**Tetraeder** (Feuer) · **Hexaeder** (Erde) · **Oktaeder** (Luft) · **Dodekaeder** (Äther) · **Ikosaeder** (Wasser)\n\nDie heilige Geometrie steht an der Schnittstelle von Mystik und Mathematik.",
  },
  {
    id: 7,
    category: "numerologie",
    title: "Die Lebenszahl",
    subtitle: "Deine kosmische Blaupause",
    glyph: "∞",
    color: "#8e44ad",
    tags: ["Lebensweg", "Zahlen", "Persönlichkeit"],
    readTime: "5 Min",
    preview:
      "Die Lebenszahl wird aus deinem Geburtsdatum berechnet und zeigt das Hauptthema deines Lebensweges.",
    body: "In der pythagoreischen Numerologie ist jede Zahl eine Schwingung, eine kosmische Qualität.\n\n**Berechnung:** 15.03.1990 → 1+5+0+3+1+9+9+0 = 28 → 2+8 = 10 → 1+0 = **1**\n\n**1** — Der Pionier: Führung, Unabhängigkeit.\n\n**2** — Der Diplomat: Partnerschaft, Balance.\n\n**3** — Der Kreative: Ausdruck, Freude.\n\n**4** — Der Baumeister: Struktur, Disziplin.\n\n**5** — Der Freigeist: Wandel, Abenteuer.\n\n**6** — Der Heiler: Harmonie, Familie.\n\n**7** — Der Mystiker: Suche, inneres Wissen.\n\n**8** — Der Machtmensch: Manifestation, Karma.\n\n**9** — Der Weise: Abschluss, Mitgefühl.\n\n**Meisterzahlen 11, 22, 33** werden nicht reduziert.",
  },
  {
    id: 8,
    category: "meditation",
    title: "Vipassanā",
    subtitle: "Einsicht in die Natur der Dinge",
    glyph: "◉",
    color: "#27ae60",
    tags: ["Buddhismus", "Achtsamkeit", "Einsicht"],
    readTime: "7 Min",
    preview:
      "Vipassanā ist eine der ältesten Meditationstechniken — eine direkte Methode zur Beobachtung der eigenen Geist-Körper-Prozesse.",
    body: "Vipassanā (Pali: Einsicht) ist eine buddhistische Meditationspraxis, zurückgehend auf die Lehren des historischen Buddha.\n\n**Kernprinzip:** Nicht-wertende Beobachtung der Körperempfindungen im gegenwärtigen Moment. Man erkennt die Vergänglichkeit (Anicca) aller Phänomene.\n\n**Die Technik:**\n\n**1. Anapana:** Aufmerksamkeit auf den natürlichen Atem.\n\n**2. Körper-Scan:** Systematisches Durchgehen aller Körperbereiche mit neutraler Aufmerksamkeit.\n\n**3. Equanimität:** Weder Gier noch Aversion gegenüber Empfindungen.\n\n**Wissenschaft:** Studien zeigen messbare Veränderungen in Amygdala und präfrontalem Kortex durch regelmäßige Praxis.",
  },
  {
    id: 9,
    category: "kabbala",
    title: "Der Baum des Lebens",
    subtitle: "Etz Chaim — Die Karte der Schöpfung",
    glyph: "✡",
    color: "#f39c12",
    tags: ["Sephirot", "Kabbala", "Schöpfung"],
    readTime: "8 Min",
    preview:
      "Der Lebensbaum mit seinen zehn Sephirot und 22 Pfaden ist die zentrale Landkarte der jüdischen Mystik.",
    body: "Der Baum des Lebens besteht aus zehn Sephirot (Lichtsphären) und 22 Verbindungspfaden.\n\n**Kether (Krone):** Reines Sein, das Unaussprechliche.\n\n**Chokhmah (Weisheit):** Erster göttlicher Impuls.\n\n**Binah (Verständnis):** Göttliche Mutter, form-gebende Intelligenz.\n\n**Chesed (Güte):** Liebe, Gnade, Expansion.\n\n**Geburah (Stärke):** Kraft, Urteil, Begrenzung.\n\n**Tiphereth (Schönheit):** Das Herz des Baumes, das Selbst.\n\n**Netzach (Sieg):** Gefühl, Begehren, Natur.\n\n**Hod (Herrlichkeit):** Intellekt, Kommunikation.\n\n**Yesod (Fundament):** Unbewusstes, Äther.\n\n**Malkuth (Königreich):** Die physische Welt.",
  },
  {
    id: 10,
    category: "schamanismus",
    title: "Die Drei Welten",
    subtitle: "Unterwelt, Mittelwelt, Oberwelt",
    glyph: "🜃",
    color: "#795548",
    tags: ["Reise", "Totem", "Heilung"],
    readTime: "7 Min",
    preview:
      "Im schamanischen Weltbild existieren drei Realitätsebenen, die der Schamane im Trancezustand bereist, um Heilung zu empfangen.",
    body: "Schamanismus ist die älteste spirituelle Praxis der Menschheit, mit Wurzeln die mindestens 40.000 Jahre zurückreichen.\n\n**Die Unterwelt:** Welt der Natur, Tiere und Ahnen. Hier werden verlorene Seelenteile geborgen und Krafttiere empfangen.\n\n**Die Mittelwelt:** Die nicht-physische Schicht unserer gewöhnlichen Realität. Hier wohnen Geister von Orten.\n\n**Die Oberwelt:** Welt des Lichts und kosmischer Intelligenz. Hier treffen Schamanen auf Weisheitswesen.\n\n**Werkzeuge:** Die Trommel · Krafttiere · Pflanzenlehrerinnen · Schwitzhütte · Traumarbeit",
  },
  {
    id: 11,
    category: "tarot",
    title: "Der Narr",
    subtitle: "Arcanum 0 — Der Sprung ins Unbekannte",
    glyph: "☽",
    color: "#f1c40f",
    tags: ["Major Arcana", "Anfang", "Vertrauen"],
    readTime: "6 Min",
    preview:
      "Der Narr steht am Abgrund, den Blick zum Himmel — er ist der reine Geist vor der Erfahrung, bereit für das große Abenteuer des Lebens.",
    body: "Der Narr ist die 0. Karte des Großen Arcanas — jenseits der Nummerierung, Alpha und Omega zugleich.\n\n**Symbolik:** Junger Mann am Abgrundrand · Weißer Hund (Instinkt) · Weiße Rose (Reinheit) · Kleines Bündel\n\n**Aufrecht:** Neubeginn, Vertrauen, Spontaneität, spirituelle Reise.\n\n**Umgekehrt:** Leichtsinn, Naivität, Unerledigtes.\n\n**Als Archetypus:** In der Jungschen Psychologie entspricht er dem Trickster — Zerstörer alter Strukturen, der Raum für das Neue schafft.\n\n**Der Weg des Narren** durch alle 21 Arcana ist die Reise der Seele bis zur Welt (XXI).",
  },
  {
    id: 12,
    category: "alchemie",
    title: "Solve et Coagula",
    subtitle: "Das Große Werk der Transformation",
    glyph: "☿",
    color: "#e74c3c",
    tags: ["Transmutation", "Opus Magnum", "Psychologie"],
    readTime: "7 Min",
    preview:
      "Auflösen und Verbinden — das alchemistische Grundprinzip beschreibt die innere Transmutation der Seele auf dem Weg zur Ganzheit.",
    body: "Solve et Coagula ist das zentrale Arbeitsprinzip der Alchemie: Auflösen und Verdichten.\n\n**Das Opus Magnum in vier Stufen:**\n\n**Nigredo (Schwärzung):** Tod des alten Selbst, Konfrontation mit dem Schatten.\n\n**Albedo (Weißung):** Reinigung, das Feminine, das Unbewusste.\n\n**Citrinitas (Vergoldung):** Das Sonnenprinzip, erwachender Geist, inneres Licht.\n\n**Rubedo (Rötung):** Vereinigung der Gegensätze — Coniunctio. Der Stein der Weisen.\n\n**C.G. Jung** erkannte in der Alchemie Projektionen der Individuation: Das Große Werk ist die Reifung der Psyche zur Ganzheit.",
  },
];

const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    let stars: {
      x: number;
      y: number;
      r: number;
      speed: number;
      phase: number;
    }[] = [];
    const makeStars = () => {
      stars = Array.from({ length: 150 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.1 + 0.2,
        speed: Math.random() * 0.007 + 0.002,
        phase: Math.random() * Math.PI * 2,
      }));
    };
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      makeStars();
    };
    resize();
    window.addEventListener("resize", resize);
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        const op = 0.25 + 0.5 * Math.sin(t * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210,195,255,${op})`;
        ctx.fill();
      });
      t++;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

const Logo = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle
      cx="24"
      cy="24"
      r="21"
      stroke="#b8a9e8"
      strokeWidth="0.8"
      opacity="0.5"
    />
    <circle
      cx="24"
      cy="24"
      r="13"
      stroke="#b8a9e8"
      strokeWidth="0.5"
      opacity="0.4"
    />
    {[0, 60, 120, 180, 240, 300].map((d, i) => {
      const r = (d * Math.PI) / 180;
      return (
        <line
          key={i}
          x1={24 + Math.cos(r) * 6}
          y1={24 + Math.sin(r) * 6}
          x2={24 + Math.cos(r) * 21}
          y2={24 + Math.sin(r) * 21}
          stroke="#b8a9e8"
          strokeWidth="0.5"
          opacity="0.35"
        />
      );
    })}
    <circle
      cx="24"
      cy="24"
      r="6"
      stroke="#d4af37"
      strokeWidth="0.9"
      opacity="0.85"
    />
    <circle cx="24" cy="24" r="2.5" fill="#d4af37" opacity="0.95" />
  </svg>
);

const renderBody = (text: string) =>
  text.split("\n\n").map((para, i) => {
    const parts = para.split(/\*\*(.*?)\*\*/g);
    const isSolo = parts.length === 3 && parts[0] === "" && parts[2] === "";
    if (isSolo)
      return (
        <h3
          key={i}
          style={{
            fontFamily: "Cinzel,serif",
            color: "#d4af37",
            fontSize: "0.9rem",
            letterSpacing: "0.04em",
            margin: "1.4rem 0 0.3rem",
          }}
        >
          {parts[1]}
        </h3>
      );
    return (
      <p
        key={i}
        style={{
          color: "#c5bde8",
          lineHeight: 1.85,
          marginBottom: "0.8rem",
          fontSize: "0.9rem",
          fontFamily: "'IM Fell English',serif",
        }}
      >
        {parts.map((p, j) =>
          j % 2 === 1 ? (
            <strong key={j} style={{ color: "#e8d5a0" }}>
              {p}
            </strong>
          ) : (
            p
          )
        )}
      </p>
    );
  });

export default function SpiritAtlas() {
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [article, setArticle] = useState<(typeof ARTICLES)[0] | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      article || (drawer && mobile) ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [article, drawer, mobile]);

  const filtered = ARTICLES.filter((a) => {
    const mc = cat === "all" || a.category === cat;
    const q = search.toLowerCase();
    const ms =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.preview.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q));
    return mc && ms;
  });

  const NavItems = ({ onSelect }: { onSelect?: () => void }) => (
    <>
      {CATEGORIES.map((c) => (
        <button
          key={c.id}
          onClick={() => {
            setCat(c.id);
            onSelect?.();
          }}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            padding: "0.5rem 0.8rem",
            background:
              cat === c.id ? "rgba(212,175,55,0.1)" : "transparent",
            border: `1px solid ${
              cat === c.id ? "rgba(212,175,55,0.35)" : "transparent"
            }`,
            borderRadius: "8px",
            color: cat === c.id ? "#d4af37" : "#7a6da0",
            fontFamily: "'Raleway',sans-serif",
            fontSize: "0.8rem",
            cursor: "pointer",
            textAlign: "left",
            transition: "all 0.2s",
            marginBottom: "1px",
            letterSpacing: "0.02em",
          }}
        >
          <span
            style={{
              width: 18,
              textAlign: "center",
              flexShrink: 0,
              fontSize: "0.82rem",
            }}
          >
            {c.glyph}
          </span>
          {c.label}
        </button>
      ))}
    </>
  );

  const px = mobile ? "1.1rem" : "2.5rem";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#07060f",
        fontFamily: "'IM Fell English',Georgia,serif",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <StarField />
      {/* Ambient glows */}
      <div
        style={{
          position: "fixed",
          top: "-15%",
          left: "-8%",
          width: "50vw",
          height: "50vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(80,50,160,0.11) 0%,transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: "-20%",
          right: "-10%",
          width: "44vw",
          height: "44vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(40,20,90,0.13) 0%,transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── Desktop sidebar ── */}
        {!mobile && (
          <aside
            style={{
              width: 205,
              flexShrink: 0,
              background: "rgba(10,8,22,0.88)",
              backdropFilter: "blur(20px)",
              borderRight: "1px solid rgba(180,160,255,0.09)",
              display: "flex",
              flexDirection: "column",
              position: "sticky",
              top: 0,
              height: "100vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                padding: "1.5rem 1.25rem 1.2rem",
                borderBottom: "1px solid rgba(180,160,255,0.07)",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <Logo size={36} />
              <div>
                <div
                  style={{
                    fontFamily: "Cinzel,serif",
                    fontSize: "1.05rem",
                    color: "#d4af37",
                    letterSpacing: "0.12em",
                    lineHeight: 1,
                  }}
                >
                  SPIRIT
                </div>
                <div
                  style={{
                    fontFamily: "Cinzel,serif",
                    fontSize: "1.05rem",
                    color: "#b8a9e8",
                    letterSpacing: "0.16em",
                  }}
                >
                  ATLAS
                </div>
                <div
                  style={{
                    fontFamily: "'Raleway',sans-serif",
                    fontSize: "0.56rem",
                    color: "#4a4060",
                    letterSpacing: "0.28em",
                    marginTop: "0.2rem",
                    textTransform: "uppercase",
                  }}
                >
                  Kosmisches Wissen
                </div>
              </div>
            </div>
            <nav style={{ padding: "1.1rem 0.6rem", flex: 1, overflowY: "auto" }}>
              <div
                style={{
                  fontFamily: "'Raleway',sans-serif",
                  fontSize: "0.56rem",
                  color: "#3a3058",
                  letterSpacing: "0.38em",
                  textTransform: "uppercase",
                  padding: "0 0.6rem",
                  marginBottom: "0.6rem",
                }}
              >
                Kategorien
              </div>
              <NavItems />
            </nav>
            <div
              style={{
                padding: "0.75rem 1.25rem",
                borderTop: "1px solid rgba(180,160,255,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Raleway',sans-serif",
                  fontSize: "0.6rem",
                  color: "#2e2845",
                  letterSpacing: "0.2em",
                  textAlign: "center",
                }}
              >
                {ARTICLES.length} Einträge
              </div>
            </div>
          </aside>
        )}

        {/* ── Mobile sidebar overlay ── */}
        {mobile && drawer && (
          <>
            <div
              className="ov"
              onClick={() => setDrawer(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(4,2,12,0.78)",
                backdropFilter: "blur(8px)",
                zIndex: 200,
              }}
            />
            <aside
              className="sb"
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                bottom: 0,
                width: 255,
                background: "rgba(10,8,22,0.99)",
                backdropFilter: "blur(20px)",
                borderRight: "1px solid rgba(180,160,255,0.11)",
                display: "flex",
                flexDirection: "column",
                zIndex: 201,
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  padding: "1.25rem",
                  borderBottom: "1px solid rgba(180,160,255,0.07)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <Logo size={32} />
                <div>
                  <div
                    style={{
                      fontFamily: "Cinzel,serif",
                      fontSize: "0.95rem",
                      color: "#d4af37",
                      letterSpacing: "0.12em",
                      lineHeight: 1,
                    }}
                  >
                    SPIRIT
                  </div>
                  <div
                    style={{
                      fontFamily: "Cinzel,serif",
                      fontSize: "0.95rem",
                      color: "#b8a9e8",
                      letterSpacing: "0.16em",
                    }}
                  >
                    ATLAS
                  </div>
                </div>
                <button
                  onClick={() => setDrawer(false)}
                  className="hbtn"
                  style={{
                    marginLeft: "auto",
                    background: "transparent",
                    border: "none",
                    color: "#6a5a90",
                    fontSize: "1.15rem",
                    cursor: "pointer",
                    transition: "color 0.2s",
                  }}
                >
                  ✕
                </button>
              </div>
              <nav style={{ padding: "1rem 0.6rem", flex: 1 }}>
                <div
                  style={{
                    fontFamily: "'Raleway',sans-serif",
                    fontSize: "0.56rem",
                    color: "#3a3058",
                    letterSpacing: "0.38em",
                    textTransform: "uppercase",
                    padding: "0 0.6rem",
                    marginBottom: "0.6rem",
                  }}
                >
                  Kategorien
                </div>
                <NavItems onSelect={() => setDrawer(false)} />
              </nav>
            </aside>
          </>
        )}

        {/* ── Main ── */}
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            overflowX: "hidden",
          }}
        >
          {/* Mobile topbar */}
          {mobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.7rem",
                padding: "0.85rem 1.1rem",
                borderBottom: "1px solid rgba(180,160,255,0.08)",
                background: "rgba(8,6,18,0.75)",
                backdropFilter: "blur(14px)",
                position: "sticky",
                top: 0,
                zIndex: 10,
              }}
            >
              <button
                className="hbtn"
                onClick={() => setDrawer(true)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#6a5a90",
                  fontSize: "1.25rem",
                  cursor: "pointer",
                  lineHeight: 1,
                  transition: "color 0.2s",
                  padding: "0.15rem 0.3rem",
                }}
              >
                ☰
              </button>
              <Logo size={26} />
              <span
                style={{
                  fontFamily: "Cinzel,serif",
                  fontSize: "0.88rem",
                  color: "#d4af37",
                  letterSpacing: "0.1em",
                }}
              >
                SPIRIT
              </span>
              <span
                style={{
                  fontFamily: "Cinzel,serif",
                  fontSize: "0.88rem",
                  color: "#b8a9e8",
                  letterSpacing: "0.14em",
                }}
              >
                ATLAS
              </span>
            </div>
          )}

          {/* Hero */}
          <div
            style={{
              padding: mobile ? "1.5rem 1.1rem 1rem" : "2.5rem 2.5rem 1.25rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: "'IM Fell English',serif",
                    fontStyle: "italic",
                    fontSize: "0.75rem",
                    color: "#5a4a80",
                    letterSpacing: "0.14em",
                    marginBottom: "0.45rem",
                  }}
                >
                  ✦ &nbsp;Bibliothek des Unsichtbaren&nbsp; ✦
                </div>
                <h1
                  style={{
                    fontFamily: "Cinzel,serif",
                    fontSize: mobile ? "1.75rem" : "2.3rem",
                    color: "#e8deff",
                    lineHeight: 1.1,
                    letterSpacing: "0.04em",
                    fontWeight: 400,
                  }}
                >
                  Spirituelles
                  <br />
                  <span style={{ color: "#d4af37" }}>Wissen</span>
                </h1>
                <p
                  style={{
                    fontFamily: "'Raleway',sans-serif",
                    fontSize: "0.82rem",
                    color: "#5a4a80",
                    marginTop: "0.6rem",
                    maxWidth: 360,
                    lineHeight: 1.75,
                  }}
                >
                  Von Chakras bis Alchemie — eine lebendige Karte der inneren
                  Wirklichkeit.
                </p>
              </div>
              {!mobile && (
                <svg
                  className="spin"
                  width="72"
                  height="72"
                  viewBox="0 0 100 100"
                  style={{ flexShrink: 0, marginTop: "0.25rem" }}
                >
                  {[0, 30, 60, 90, 120, 150].map((d, i) => (
                    <ellipse
                      key={i}
                      cx="50"
                      cy="50"
                      rx="36"
                      ry="14"
                      stroke="rgba(180,160,255,0.13)"
                      strokeWidth="0.8"
                      fill="none"
                      transform={`rotate(${d} 50 50)`}
                    />
                  ))}
                  <circle cx="50" cy="50" r="4.5" fill="#d4af37" opacity="0.9" />
                  <circle
                    className="pulse"
                    cx="50"
                    cy="50"
                    r="9"
                    stroke="#d4af37"
                    strokeWidth="0.8"
                    fill="none"
                  />
                </svg>
              )}
            </div>

            {/* Search */}
            <div style={{ marginTop: "1.4rem", position: "relative", maxWidth: 460 }}>
              <span
                style={{
                  position: "absolute",
                  left: "0.9rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#4a3a70",
                  fontSize: "0.8rem",
                }}
              >
                ✦
              </span>
              <input
                className="si"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Suche nach Wissen..."
                style={{
                  width: "100%",
                  background: "rgba(18,12,36,0.65)",
                  border: "1px solid rgba(180,160,255,0.13)",
                  borderRadius: "11px",
                  padding: "0.72rem 1rem 0.72rem 2.3rem",
                  color: "#c5bde8",
                  fontFamily: "'IM Fell English',serif",
                  fontSize: "0.88rem",
                  backdropFilter: "blur(10px)",
                  transition: "border-color 0.3s,box-shadow 0.3s",
                }}
              />
            </div>

            {/* Mobile category chips */}
            {mobile && (
              <div
                style={{
                  marginTop: "1rem",
                  display: "flex",
                  gap: "0.45rem",
                  overflowX: "auto",
                  paddingBottom: "0.4rem",
                  WebkitOverflowScrolling: "touch",
                  scrollbarWidth: "none",
                }}
              >
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    className="catpill"
                    onClick={() => setCat(c.id)}
                    style={{
                      flexShrink: 0,
                      padding: "0.32rem 0.8rem",
                      borderRadius: "20px",
                      border: `1px solid ${
                        cat === c.id
                          ? "rgba(212,175,55,0.45)"
                          : "rgba(180,160,255,0.13)"
                      }`,
                      background:
                        cat === c.id ? "rgba(212,175,55,0.1)" : "transparent",
                      color: cat === c.id ? "#d4af37" : "#7060a0",
                      fontFamily: "'Raleway',sans-serif",
                      fontSize: "0.72rem",
                      cursor: "pointer",
                    }}
                  >
                    {c.glyph} {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Divider */}
          <div
            style={{
              margin: `0 ${px}`,
              height: 1,
              background:
                "linear-gradient(90deg,transparent,rgba(180,160,255,0.13),transparent)",
            }}
          />

          {/* Grid */}
          <div
            style={{
              padding: mobile ? "1.1rem" : "1.75rem 2.5rem 3rem",
              display: "grid",
              gridTemplateColumns: mobile
                ? "1fr"
                : "repeat(auto-fill,minmax(265px,1fr))",
              gap: "0.9rem",
            }}
          >
            {filtered.length === 0 && (
              <div
                style={{
                  gridColumn: "1/-1",
                  textAlign: "center",
                  padding: "4rem 1rem",
                  color: "#3a2e60",
                  fontFamily: "'IM Fell English',serif",
                  fontSize: "1rem",
                }}
              >
                Kein Eintrag gefunden...
              </div>
            )}
            {filtered.map((a) => (
              <div
                key={a.id}
                className="card"
                onClick={() => setArticle(a)}
                style={{
                  background: "rgba(13,9,26,0.72)",
                  border: "1px solid rgba(180,160,255,0.09)",
                  borderRadius: "13px",
                  padding: "1.15rem",
                  backdropFilter: "blur(10px)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* bg glyph */}
                <div
                  style={{
                    position: "absolute",
                    right: "-6px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: "4rem",
                    opacity: 0.055,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  {a.glyph}
                </div>
                {/* color bar */}
                <div
                  style={{
                    width: 3,
                    height: 28,
                    background: a.color,
                    borderRadius: 2,
                    marginBottom: "0.8rem",
                    opacity: 0.8,
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Raleway',sans-serif",
                    fontSize: "0.6rem",
                    color: "#4a3a70",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    marginBottom: "0.35rem",
                  }}
                >
                  {CATEGORIES.find((c) => c.id === a.category)?.label}
                </div>
                <h2
                  style={{
                    fontFamily: "Cinzel,serif",
                    fontSize: "0.97rem",
                    color: "#ddd0ff",
                    fontWeight: 600,
                    lineHeight: 1.3,
                    marginBottom: "0.22rem",
                  }}
                >
                  {a.title}
                </h2>
                <div
                  style={{
                    fontFamily: "'IM Fell English',serif",
                    fontStyle: "italic",
                    fontSize: "0.76rem",
                    color: "#6a5a90",
                    marginBottom: "0.75rem",
                  }}
                >
                  {a.subtitle}
                </div>
                <p
                  style={{
                    fontFamily: "'IM Fell English',serif",
                    fontSize: "0.82rem",
                    color: "#8878ae",
                    lineHeight: 1.72,
                    marginBottom: "0.9rem",
                  }}
                >
                  {a.preview}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: "0.4rem",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {a.tags.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Raleway',sans-serif",
                      fontSize: "0.6rem",
                      color: "#3a2e58",
                      letterSpacing: "0.1em",
                      flexShrink: 0,
                    }}
                  >
                    {a.readTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* ── Article modal ── */}
      {article && (
        <div
          className="ov"
          onClick={() => setArticle(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(3,2,10,0.9)",
            backdropFilter: "blur(16px)",
            zIndex: 300,
            display: "flex",
            alignItems: mobile ? "flex-end" : "flex-start",
            justifyContent: "center",
            padding: mobile ? 0 : "2.5rem 1.25rem",
            overflowY: mobile ? "hidden" : "auto",
          }}
        >
          <div
            className="mb"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "rgba(11,8,23,0.99)",
              border: "1px solid rgba(180,160,255,0.13)",
              borderRadius: mobile ? "18px 18px 0 0" : "17px",
              maxWidth: 650,
              width: "100%",
              padding: mobile ? "1.6rem 1.1rem 2.75rem" : "2.2rem",
              position: "relative",
              maxHeight: mobile ? "88vh" : "calc(100vh - 5rem)",
              overflowY: "auto",
            }}
          >
            {/* drag handle */}
            {mobile && (
              <div
                style={{
                  width: 34,
                  height: 3,
                  background: "rgba(180,160,255,0.18)",
                  borderRadius: 2,
                  margin: "-0.4rem auto 1.25rem",
                }}
              />
            )}
            {/* top color line */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "7%",
                right: "7%",
                height: 2,
                background: `linear-gradient(90deg,transparent,${article.color},transparent)`,
                borderRadius: "0 0 2px 2px",
              }}
            />
            <button
              onClick={() => setArticle(null)}
              className="hbtn"
              style={{
                position: "absolute",
                top: "1.1rem",
                right: "1.2rem",
                background: "transparent",
                border: "none",
                color: "#4a3a68",
                fontSize: "1.1rem",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
            >
              ✕
            </button>
            <div
              style={{
                fontFamily: "'Raleway',sans-serif",
                fontSize: "0.6rem",
                color: "#4a3a70",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                marginBottom: "0.45rem",
              }}
            >
              {CATEGORIES.find((c) => c.id === article.category)?.glyph}&nbsp;{" "}
              {CATEGORIES.find((c) => c.id === article.category)?.label}
            </div>
            <h2
              style={{
                fontFamily: "Cinzel,serif",
                fontSize: mobile ? "1.35rem" : "1.65rem",
                color: "#e8deff",
                fontWeight: 600,
                lineHeight: 1.2,
                marginBottom: "0.3rem",
              }}
            >
              {article.title}
            </h2>
            <div
              style={{
                fontFamily: "'IM Fell English',serif",
                fontStyle: "italic",
                fontSize: "0.88rem",
                color: "#7858a8",
                marginBottom: "1.4rem",
              }}
            >
              {article.subtitle}
            </div>
            <div
              style={{
                height: 1,
                background:
                  "linear-gradient(90deg,rgba(212,175,55,0.28),transparent)",
                marginBottom: "1.4rem",
              }}
            />
            {renderBody(article.body)}
            <div
              style={{
                marginTop: "1.75rem",
                paddingTop: "1.1rem",
                borderTop: "1px solid rgba(180,160,255,0.07)",
                display: "flex",
                gap: "5px",
                flexWrap: "wrap",
              }}
            >
              {article.tags.map((t) => (
                <span key={t} className="pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

