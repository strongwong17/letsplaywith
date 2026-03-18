"use client";

import { useState } from "react";

/* ═══════════════════════════════════════════════════════════════
   DIRECTION COMPARISON PAGE
   Live preview of all 3 visual directions side by side.
   Visit /directions to see them.
   ═══════════════════════════════════════════════════════════════ */

// ── Direction 1: Controlled Play ──────────────────────────────

const d1 = {
  name: "Controlled Play",
  subtitle: "Balanced, modern, warm + playful accents",
  ratio: "Parent 65 / Child 35",
  fonts: { display: "'Quicksand', sans-serif", body: "'Plus Jakarta Sans', sans-serif" },
  bg: "#FDFBF7",
  bgAlt: "#F6F1EA",
  ink: "#2A2724",
  inkSoft: "#7A756E",
  border: "#E2DCD4",
  borderLight: "#EDE8E2",
  accent: "#E07B5B",
  accentLight: "#F0B5A0",
  accentPale: "#FBE8E0",
  secondary: "#4BA3A3",
  secondaryPale: "#DFF0F0",
  tertiary: "#F0C75E",
  tertiaryPale: "#FDF6E0",
  extra1: "#7DAE7D",
  extra2: "#9B8EC4",
  shadow: "0 8px 28px -6px rgba(42,39,36,0.12)",
  shadowAccent: "0 4px 20px -4px rgba(224,123,91,0.30)",
  radius: "1rem",
  radiusBtn: "9999px",
};

// ── Direction 2: Play System ──────────────────────────────────

const d2 = {
  name: "Play System",
  subtitle: "Bold, modular, color-coded system",
  ratio: "Parent 55 / Child 45",
  fonts: { display: "'Space Grotesk', sans-serif", body: "'DM Sans', sans-serif" },
  bg: "#F8F6F3",
  bgAlt: "#FFFFFF",
  ink: "#1E1E24",
  inkSoft: "#6B6E78",
  border: "#E0DDD8",
  borderLight: "#EDEBE8",
  accent: "#E8735A",     // build
  accentLight: "#F4A898",
  accentPale: "#FDE8E2",
  secondary: "#4DAA6E",  // explore
  secondaryPale: "#E0F2E6",
  tertiary: "#E5A84B",   // imagine
  tertiaryPale: "#FDF3DE",
  extra1: "#5B8BC4",     // think
  extra2: "#8B6DB5",     // express
  shadow: "0 8px 28px -4px rgba(30,30,36,0.11)",
  shadowAccent: "0 4px 20px -4px rgba(232,115,90,0.35)",
  radius: "0.75rem",
  radiusBtn: "0.75rem",
};

// ── Direction 3: Soft Imagination ─────────────────────────────

const d3 = {
  name: "Soft Imagination",
  subtitle: "Muted, emotional, dreamy tones",
  ratio: "Parent 60 / Child 40",
  fonts: { display: "'Fraunces', serif", body: "'Nunito', sans-serif" },
  bg: "#FDF6F2",
  bgAlt: "#F4F0F8",
  ink: "#3D3530",
  inkSoft: "#8A7F74",
  border: "#E4DDD6",
  borderLight: "#F0EBE5",
  accent: "#D4896E",     // coral
  accentLight: "#E8B5A0",
  accentPale: "#F8E4DA",
  secondary: "#9B8EC4",  // violet
  secondaryPale: "#ECE8F4",
  tertiary: "#DEB86A",   // golden
  tertiaryPale: "#FAF2DE",
  extra1: "#8CAE8A",     // sage
  extra2: "#88BBD6",     // sky
  shadow: "0 8px 32px -8px rgba(61,53,48,0.10)",
  shadowAccent: "0 4px 24px -6px rgba(200,139,151,0.25)",
  radius: "1.5rem",
  radiusBtn: "1rem",
};

type Direction = typeof d1;

// ── Swatch Row ────────────────────────────────────────────────

function SwatchRow({ colors, labels }: { colors: string[]; labels: string[] }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {colors.map((c, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <div
            className="w-10 h-10 rounded-lg border border-black/5"
            style={{ background: c }}
          />
          <span style={{ fontSize: 9, opacity: 0.5 }}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

// ── Render one direction ──────────────────────────────────────

function DirectionPreview({ d, active }: { d: Direction; active: boolean }) {
  return (
    <div
      className="transition-all duration-500"
      style={{
        background: d.bg,
        borderRadius: "1.25rem",
        border: active ? `2px solid ${d.accent}` : "2px solid transparent",
        overflow: "hidden",
      }}
    >
      {/* ── Direction Header ── */}
      <div style={{ padding: "2rem 2rem 1.5rem" }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
            color: d.accent,
            marginBottom: 8,
            fontFamily: d.fonts.body,
          }}
        >
          {d.ratio}
        </div>
        <h2
          style={{
            fontFamily: d.fonts.display,
            fontSize: "1.75rem",
            fontWeight: 700,
            color: d.ink,
            marginBottom: 4,
            lineHeight: 1.15,
          }}
        >
          {d.name}
        </h2>
        <p
          style={{
            fontFamily: d.fonts.body,
            fontSize: 14,
            color: d.inkSoft,
          }}
        >
          {d.subtitle}
        </p>
      </div>

      {/* ── Palette ── */}
      <div style={{ padding: "0 2rem 1.5rem" }}>
        <div
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
            color: d.inkSoft,
            marginBottom: 8,
            fontFamily: d.fonts.body,
          }}
        >
          Palette
        </div>
        <SwatchRow
          colors={[d.bg, d.bgAlt, d.ink, d.inkSoft, d.border]}
          labels={["bg", "bg-alt", "ink", "gray", "border"]}
        />
        <div className="h-3" />
        <SwatchRow
          colors={[d.accent, d.accentLight, d.accentPale, d.secondary, d.secondaryPale, d.tertiary, d.extra1, d.extra2]}
          labels={["accent", "acc-lt", "acc-pale", "2nd", "2nd-pale", "3rd", "extra1", "extra2"]}
        />
      </div>

      {/* ── Mini Hero Preview ── */}
      <div
        style={{
          margin: "0 1.5rem",
          padding: "2rem",
          background: d.bgAlt,
          borderRadius: d.radius,
          marginBottom: "1rem",
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase" as const,
            color: d.inkSoft,
            marginBottom: 12,
            fontFamily: d.fonts.body,
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 16,
              height: 2,
              background: d.accent,
              borderRadius: 4,
              marginRight: 8,
              verticalAlign: "middle",
            }}
          />
          A New Category
        </div>
        <h3
          style={{
            fontFamily: d.fonts.display,
            fontSize: "1.5rem",
            fontWeight: d.fonts.display.includes("Fraunces") ? 600 : 700,
            lineHeight: 1.15,
            color: d.ink,
            marginBottom: 8,
          }}
        >
          Play is not a product.
          <br />
          <span style={{ color: d.accent, fontStyle: d.fonts.display.includes("Fraunces") ? "italic" : "normal" }}>
            It is a system.
          </span>
        </h3>
        <p
          style={{
            fontFamily: d.fonts.body,
            fontSize: 13,
            lineHeight: 1.6,
            color: d.inkSoft,
            marginBottom: 16,
            maxWidth: 280,
          }}
        >
          Modular play furniture that transforms, adapts, and grows with your child.
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            style={{
              padding: "10px 20px",
              background: d.accent,
              color: "#fff",
              borderRadius: d.radiusBtn,
              border: "none",
              fontFamily: d.fonts.body,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.04em",
              cursor: "pointer",
            }}
          >
            Explore
          </button>
          <button
            style={{
              padding: "10px 20px",
              background: "transparent",
              color: d.ink,
              borderRadius: d.radiusBtn,
              border: `1px solid ${d.border}`,
              fontFamily: d.fonts.body,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.04em",
              cursor: "pointer",
            }}
          >
            How It Works
          </button>
        </div>
      </div>

      {/* ── Sample Cards ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
          margin: "0 1.5rem",
          marginBottom: "1rem",
        }}
      >
        {[
          { title: "Build a Fort", color: d.accent, pale: d.accentPale },
          { title: "Explore Nature", color: d.secondary, pale: d.secondaryPale },
        ].map((card) => (
          <div
            key={card.title}
            style={{
              background: d.bgAlt,
              borderRadius: d.radius,
              border: `1px solid ${d.borderLight}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: 64,
                background: card.pale,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Abstract shape */}
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="4" y="10" width="16" height="16" rx={d.name === "Soft Imagination" ? 6 : 4} fill={card.color} opacity={0.6} />
                <circle cx="28" cy="18" r="8" fill={card.color} opacity={0.3} />
              </svg>
            </div>
            <div style={{ padding: "10px 12px" }}>
              <div
                style={{
                  fontFamily: d.fonts.display,
                  fontSize: 13,
                  fontWeight: 600,
                  color: d.ink,
                  marginBottom: 2,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: d.fonts.body,
                  fontSize: 10,
                  color: d.inkSoft,
                }}
              >
                Ages 2-4
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filter Chips ── */}
      <div
        style={{
          display: "flex",
          gap: 6,
          padding: "0 1.5rem 1rem",
          flexWrap: "wrap",
        }}
      >
        {[
          { label: "All", active: true, color: d.accent },
          { label: "Build", active: false, color: d.accent },
          { label: "Explore", active: false, color: d.secondary },
          { label: "Imagine", active: false, color: d.tertiary },
        ].map((chip) => (
          <span
            key={chip.label}
            style={{
              padding: "5px 12px",
              fontSize: 11,
              fontWeight: 600,
              fontFamily: d.fonts.body,
              borderRadius: d.radiusBtn,
              border: chip.active ? "none" : `1px solid ${d.border}`,
              background: chip.active ? chip.color : "transparent",
              color: chip.active ? "#fff" : d.inkSoft,
            }}
          >
            {chip.label}
          </span>
        ))}
      </div>

      {/* ── Color-coded category indicator ── */}
      <div
        style={{
          display: "flex",
          gap: 12,
          padding: "0 1.5rem",
          marginBottom: "1rem",
        }}
      >
        {[
          { color: d.accent, label: d.name === "Play System" ? "Build" : "Primary" },
          { color: d.secondary, label: d.name === "Play System" ? "Explore" : "Secondary" },
          { color: d.tertiary, label: d.name === "Play System" ? "Imagine" : "Tertiary" },
          { color: d.extra1, label: d.name === "Play System" ? "Think" : "Extra 1" },
          { color: d.extra2, label: d.name === "Play System" ? "Express" : "Extra 2" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: item.color,
              }}
            />
            <span
              style={{
                fontSize: 9,
                fontWeight: 500,
                color: d.inkSoft,
                fontFamily: d.fonts.body,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Testimonial Block ── */}
      <div
        style={{
          margin: "0 1.5rem 1.5rem",
          padding: "1.25rem 1.5rem",
          background: d.bgAlt,
          borderRadius: d.radius,
          borderLeft: `3px solid ${d.accent}`,
        }}
      >
        <p
          style={{
            fontFamily: d.fonts.display,
            fontSize: 14,
            lineHeight: 1.5,
            color: d.ink,
            fontStyle: d.fonts.display.includes("Fraunces") ? "italic" : "normal",
            marginBottom: 8,
          }}
        >
          &ldquo;She builds a fort every morning before breakfast. It&apos;s become her ritual.&rdquo;
        </p>
        <span
          style={{
            fontFamily: d.fonts.body,
            fontSize: 11,
            color: d.inkSoft,
          }}
        >
          &mdash; Parent review
        </span>
      </div>

      {/* ── CTA / Signup ── */}
      <div
        style={{
          margin: "0 1.5rem 2rem",
          padding: "1.5rem",
          background: d.accentPale,
          borderRadius: d.radius,
          textAlign: "center" as const,
        }}
      >
        <h4
          style={{
            fontFamily: d.fonts.display,
            fontSize: 16,
            fontWeight: d.fonts.display.includes("Fraunces") ? 600 : 700,
            color: d.ink,
            marginBottom: 4,
          }}
        >
          Join the waitlist
        </h4>
        <p
          style={{
            fontFamily: d.fonts.body,
            fontSize: 12,
            color: d.inkSoft,
            marginBottom: 12,
          }}
        >
          Be the first to play.
        </p>
        <div style={{ display: "flex", gap: 8, maxWidth: 300, margin: "0 auto" }}>
          <input
            placeholder="your@email.com"
            style={{
              flex: 1,
              padding: "8px 14px",
              fontSize: 12,
              border: `1px solid ${d.border}`,
              borderRadius: d.radiusBtn,
              background: d.bg,
              fontFamily: d.fonts.body,
              color: d.ink,
              outline: "none",
            }}
          />
          <button
            style={{
              padding: "8px 16px",
              background: d.accent,
              color: "#fff",
              borderRadius: d.radiusBtn,
              border: "none",
              fontFamily: d.fonts.body,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap" as const,
            }}
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────

export default function DirectionsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const directions = [d1, d2, d3];

  return (
    <>
      {/* Load Google Fonts */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500;1,9..144,600&family=DM+Sans:wght@400;500;600&family=Nunito:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          minHeight: "100vh",
          background: "#F0EDEA",
          padding: "2rem 1rem",
        }}
      >
        {/* Page Header */}
        <div style={{ maxWidth: 1400, margin: "0 auto", marginBottom: "2rem" }}>
          <div style={{ marginBottom: 8 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#9B9590",
                fontFamily: "system-ui",
              }}
            >
              Let&apos;s Play With — Visual Directions
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 700,
              color: "#2A2724",
              fontFamily: "system-ui",
              lineHeight: 1.2,
              marginBottom: 8,
            }}
          >
            Three ways to say &ldquo;play&rdquo;
          </h1>
          <p
            style={{
              fontSize: 15,
              color: "#7A756E",
              fontFamily: "system-ui",
              maxWidth: 600,
              lineHeight: 1.5,
            }}
          >
            Each direction balances kids and parents differently. Click to highlight.
            All three maintain premium quality — they differ in <em>how</em> playfulness is expressed.
          </p>
        </div>

        {/* Directions Grid */}
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "1.25rem",
            alignItems: "start",
          }}
        >
          {directions.map((d, i) => (
            <div
              key={d.name}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{ cursor: "pointer" }}
            >
              <DirectionPreview d={d} active={selected === i} />
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div
          style={{
            maxWidth: 1400,
            margin: "3rem auto 0",
            background: "#fff",
            borderRadius: "1rem",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: "system-ui" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #E2DCD4" }}>
                <th style={{ padding: "1rem 1.5rem", textAlign: "left", fontWeight: 600, color: "#7A756E", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase" }}>Aspect</th>
                <th style={{ padding: "1rem 1.5rem", textAlign: "left", fontWeight: 600, color: d1.accent }}>Controlled Play</th>
                <th style={{ padding: "1rem 1.5rem", textAlign: "left", fontWeight: 600, color: d2.accent }}>Play System</th>
                <th style={{ padding: "1rem 1.5rem", textAlign: "left", fontWeight: 600, color: d3.accent }}>Soft Imagination</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Balance", "65% parent / 35% child", "55% parent / 45% child", "60% parent / 40% child"],
                ["Display font", "Quicksand (rounded sans)", "Space Grotesk (geometric)", "Fraunces (warm serif)"],
                ["Body font", "Plus Jakarta Sans", "DM Sans", "Nunito"],
                ["Background", "Warm cream — neutral frame", "Near-white — clean canvas", "Colored mists — atmospheric"],
                ["Color strategy", "Neutral base + confident accents", "Color = information system", "Color = emotion & mood"],
                ["Accent style", "Full-sat in key moments only", "5 semantic system colors", "Soft, desaturated, warm"],
                ["Button radius", "Pill (rounded-full)", "Block (rounded-xl)", "Cushion (rounded-2xl)"],
                ["Card radius", "rounded-2xl (16px)", "rounded-xl (12px)", "rounded-3xl (24px)"],
                ["Shadow feel", "Warm, medium spread", "Crisp, structured", "Soft, wide spread"],
                ["Interaction", "Lift + shadow", "Color border + shadow", "Scale + soft glow"],
                ["Best for", "Safe evolution from current", "Most distinct from current", "Most emotionally resonant"],
                ["Risk", "Might still feel too restrained", "Could feel too systematic/cold", "Could feel too soft/passive"],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F0EDEA" }}>
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      style={{
                        padding: "0.75rem 1.5rem",
                        color: j === 0 ? "#7A756E" : "#2A2724",
                        fontWeight: j === 0 ? 500 : 400,
                        fontSize: j === 0 ? 12 : 13,
                        lineHeight: 1.5,
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer note */}
        <div style={{ maxWidth: 1400, margin: "2rem auto 0", textAlign: "center" }}>
          <p style={{ fontSize: 12, color: "#9B9590", fontFamily: "system-ui" }}>
            These are live-rendered previews. Choose a direction to implement across the full site.
          </p>
        </div>
      </div>
    </>
  );
}
