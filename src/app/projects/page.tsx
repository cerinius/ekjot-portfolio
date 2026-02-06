import Link from "next/link";
import { projects } from "@/content/projects";
import { Card, Pill, PrimaryButton, SecondaryButton } from "@/components/ui";

export default function ProjectsPage() {
  return (
    <main>
      <div className="container">
        {/* Top nav / back */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <Link href="/" style={{ color: "var(--ink-soft)", fontSize: 14 }}>
            ← Home
          </Link>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <SecondaryButton href="https://github.com/cerinius">GitHub</SecondaryButton>
            <PrimaryButton href="https://www.linkedin.com/in/ekjot-singh-62766186">
              LinkedIn
            </PrimaryButton>
          </div>
        </div>

        {/* Header */}
        <section style={{ padding: "54px 0 18px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(34px, 4.6vw, 52px)",
              letterSpacing: "-1px",
              fontWeight: 900,
              lineHeight: 1.08,
              maxWidth: 900,
            }}
          >
            Projects
          </h1>

          <p
            style={{
              marginTop: 12,
              color: "var(--ink-soft)",
              maxWidth: 850,
              fontSize: 16,
              lineHeight: 1.75,
            }}
          >
            A curated set of work that highlights frontend polish, backend architecture, and
            product-minded execution.
          </p>
        </section>

        {/* Grid */}
        <section style={{ padding: "8px 0 60px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 14,
            }}
          >
            {projects.map((p) => (
              <Card key={p.slug} href={`/projects/${p.slug}`}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
                  <div style={{ fontWeight: 900, fontSize: 18, color: "var(--ink)" }}>
                    {p.title}
                  </div>

                  <div style={{ display: "flex", gap: 12, fontSize: 13 }}>
                    <a href={p.liveUrl} target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                    <a href={p.repoUrl} target="_blank" rel="noreferrer">
                      Code ↗
                    </a>
                  </div>
                </div>

                <div style={{ marginTop: 10, color: "var(--ink-soft)", lineHeight: 1.65 }}>
                  {p.tagline}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                  {p.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>

                <div style={{ marginTop: 14, borderTop: "1px solid var(--beige-muted)", paddingTop: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "var(--ink)" }}>
                    What I built
                  </div>

                  <ul style={{ margin: "10px 0 0", paddingLeft: 18, color: "var(--ink-soft)", lineHeight: 1.6 }}>
                    {p.highlights.slice(0, 3).map((h) => (
                      <li key={h} style={{ marginBottom: 6 }}>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{ paddingBottom: 40, color: "var(--ink-soft)", fontSize: 13 }}>
          © {new Date().getFullYear()} Ekjot Singh
        </footer>
      </div>
    </main>
  );
}
