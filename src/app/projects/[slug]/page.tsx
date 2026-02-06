import Link from "next/link";
import { projects } from "@/content/projects";
import { Card, Pill, PrimaryButton, SecondaryButton } from "@/components/ui";

export default function ProjectDetail(props: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === props.params.slug);

  if (!p) {
    return (
      <main>
        <div className="container">
          <Link href="/projects" style={{ color: "var(--ink-soft)", fontSize: 14 }}>
            ← Projects
          </Link>
          <h1 style={{ marginTop: 16 }}>Not found</h1>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="container">
        {/* Top nav */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <Link href="/projects" style={{ color: "var(--ink-soft)", fontSize: 14 }}>
            ← Projects
          </Link>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <SecondaryButton href={p.repoUrl}>Source</SecondaryButton>
            <PrimaryButton href={p.liveUrl}>Live Demo</PrimaryButton>
          </div>
        </div>

        {/* Header */}
        <section style={{ padding: "54px 0 18px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(34px, 4.6vw, 56px)",
              letterSpacing: "-1.1px",
              fontWeight: 900,
              lineHeight: 1.06,
              maxWidth: 980,
            }}
          >
            {p.title}
          </h1>

          <p
            style={{
              marginTop: 12,
              color: "var(--ink-soft)",
              maxWidth: 900,
              fontSize: 16,
              lineHeight: 1.8,
            }}
          >
            {p.tagline}
          </p>

          <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {p.stack.map((s) => (
              <Pill key={s}>{s}</Pill>
            ))}
          </div>
        </section>

        {/* Content grid */}
        <section
          style={{
            padding: "10px 0 60px",
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: 14,
          }}
        >
          {/* Left column */}
          <div style={{ display: "grid", gap: 14 }}>
            <Card>
              <h2 style={h2}>Highlights</h2>
              <ul style={ul}>
                {p.highlights.map((h) => (
                  <li key={h} style={{ marginBottom: 8 }}>
                    {h}
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 style={h2}>Case Study</h2>
              <p style={pText}>
                This is where we’ll make your portfolio feel like a real senior engineer’s work:
                <strong> Problem → Approach → Architecture → Key decisions → Outcomes</strong>.
              </p>

              <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
                <div style={callout}>
                  <div style={calloutTitle}>Problem</div>
                  <div style={calloutBody}>
                    What pain existed before this project? (we’ll write this in 2–3 lines)
                  </div>
                </div>

                <div style={callout}>
                  <div style={calloutTitle}>Architecture</div>
                  <div style={calloutBody}>
                    Next.js UI + Fastify API + Database. We’ll add a clean diagram and data model.
                  </div>
                </div>

                <div style={callout}>
                  <div style={calloutTitle}>Outcomes</div>
                  <div style={calloutBody}>
                    What improved because of this? (speed, clarity, usability, scale, automation)
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right column */}
          <div style={{ display: "grid", gap: 14 }}>
            <Card>
              <h2 style={h2}>Links</h2>

              <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                <a href={p.liveUrl} target="_blank" rel="noreferrer" style={linkRow}>
                  <span style={{ fontWeight: 800, color: "var(--ink)" }}>Live demo</span>
                  <span style={{ color: "var(--ink-soft)" }}>↗</span>
                </a>

                <a href={p.repoUrl} target="_blank" rel="noreferrer" style={linkRow}>
                  <span style={{ fontWeight: 800, color: "var(--ink)" }}>Source code</span>
                  <span style={{ color: "var(--ink-soft)" }}>↗</span>
                </a>
              </div>
            </Card>

            <Card>
              <h2 style={h2}>What this shows</h2>
              <ul style={ul}>
                <li style={{ marginBottom: 8 }}>
                  Strong product thinking and execution
                </li>
                <li style={{ marginBottom: 8 }}>
                  Clean UI structure with consistent styling
                </li>
                <li style={{ marginBottom: 8 }}>
                  Full-stack delivery mindset (frontend + backend)
                </li>
              </ul>
            </Card>
          </div>
        </section>

        <footer style={{ paddingBottom: 40, color: "var(--ink-soft)", fontSize: 13 }}>
          © {new Date().getFullYear()} Ekjot Singh
        </footer>
      </div>

      {/* Make the grid responsive without Tailwind */}
      <style>{`
        @media (max-width: 900px) {
          section[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}

const h2: React.CSSProperties = {
  margin: 0,
  fontSize: 16,
  letterSpacing: "-0.2px",
  fontWeight: 900,
  color: "var(--ink)",
};

const pText: React.CSSProperties = {
  marginTop: 10,
  color: "var(--ink-soft)",
  lineHeight: 1.8,
  maxWidth: 900,
};

const ul: React.CSSProperties = {
  marginTop: 12,
  paddingLeft: 18,
  color: "var(--ink-soft)",
  lineHeight: 1.7,
};

const linkRow: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: 10,
  padding: "12px 12px",
  borderRadius: 14,
  border: "1px solid var(--beige-muted)",
  background: "rgba(245,241,232,0.75)",
  textDecoration: "none",
};

const callout: React.CSSProperties = {
  border: "1px solid var(--beige-muted)",
  borderRadius: 14,
  padding: "12px 12px",
  background: "rgba(231,225,212,0.55)",
};

const calloutTitle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 900,
  color: "var(--ink)",
};

const calloutBody: React.CSSProperties = {
  marginTop: 6,
  fontSize: 14,
  color: "var(--ink-soft)",
  lineHeight: 1.65,
};
