import Link from "next/link";
import { projects } from "@/content/projects";
import { Card, Pill, PrimaryButton, SecondaryButton } from "@/components/ui";
import { MotionH1 } from "@/components/motion";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <main>
      <div className="container">
        {/* NAV */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            gap: 16,
          }}
        >
          <Link
            href="/"
            style={{
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: "-0.4px",
              color: "var(--ink)",
              textDecoration: "none",
            }}
          >
            Ekjot Singh
          </Link>

          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <Link href="/projects" style={{ color: "var(--ink-soft)", fontSize: 14 }}>
              Projects
            </Link>

            <a
              href="https://github.com/cerinius"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--ink-soft)", fontSize: 14 }}
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ekjot-singh-62766186"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--ink-soft)", fontSize: 14 }}
            >
              LinkedIn
            </a>

            <a
              href="#contact"
              className="button-primary"
              style={{ display: "inline-block", textDecoration: "none" }}
            >
              Contact
            </a>
          </div>
        </nav>

        {/* HERO */}
        <section style={{ padding: "92px 0 56px" }}>
          <MotionH1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              lineHeight: 1.04,
              margin: 0,
              letterSpacing: "-1.2px",
              fontWeight: 900,
              maxWidth: 980,
            }}
          >
            I build production-ready full-stack systems that scale —{" "}
            <span style={{ color: "var(--olive)" }}>
              from polished UIs to rock-solid APIs.
            </span>
          </MotionH1>

          <p
            style={{
              marginTop: 18,
              maxWidth: 780,
              fontSize: 18,
              lineHeight: 1.75,
              color: "var(--ink-soft)",
            }}
          >
            Full-stack developer specializing in Next.js and Fastify. I care about clean
            architecture, performance, and shipping work that lasts.
          </p>

          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <PrimaryButton href="/projects">View Projects</PrimaryButton>
            <SecondaryButton href="#contact">Contact Me</SecondaryButton>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
            <Pill>Next.js</Pill>
            <Pill>Fastify</Pill>
            <Pill>API Design</Pill>
            <Pill>Auth</Pill>
            <Pill>Postgres</Pill>
            <Pill>CI/CD</Pill>
          </div>
        </section>

        {/* FEATURED */}
        <section style={{ padding: "14px 0 10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18, letterSpacing: "-0.2px" }}>
              Featured work
            </h2>
            <Link href="/projects" style={{ color: "var(--ink-soft)", fontSize: 14 }}>
              See all →
            </Link>
          </div>

          <div
            style={{
              marginTop: 14,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 14,
            }}
          >
            {featured.map((p, index) => (
              <Card key={p.slug} href={`/projects/${p.slug}`}>
                {index === 0 && (
                  <div
                    style={{
                      display: "inline-block",
                      marginBottom: 10,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: 0.6,
                      color: "var(--olive)",
                      textTransform: "uppercase",
                    }}
                  >
                    Featured
                  </div>
                )}

                <div style={{ fontWeight: 900, fontSize: 18, color: "var(--ink)" }}>
                  {p.title}
                </div>

                <div style={{ marginTop: 8, color: "var(--ink-soft)", lineHeight: 1.6 }}>
                  {p.tagline}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                  {p.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>

                <ul style={{ margin: "14px 0 0", paddingLeft: 18, color: "var(--ink-soft)", lineHeight: 1.6 }}>
                  {p.highlights.slice(0, 3).map((h) => (
                    <li key={h} style={{ marginBottom: 6 }}>
                      {h}
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: 14, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 14 }}>
                  <a href={p.liveUrl} target="_blank" rel="noreferrer">
                    Live ↗
                  </a>
                  <a href={p.repoUrl} target="_blank" rel="noreferrer">
                    Code ↗
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "86px 0 70px" }}>
          <h2 style={{ margin: 0, fontSize: 18, letterSpacing: "-0.2px" }}>
            Contact
          </h2>

          <p style={{ marginTop: 8, color: "var(--ink-soft)", maxWidth: 780, lineHeight: 1.75 }}>
            Hiring or want to collaborate? Send a message — I reply fast.
          </p>

          <div style={{ marginTop: 12 }}>
            <Card>
              <form style={{ display: "grid", gap: 10, maxWidth: 720 }}>
                <input placeholder="Name" style={inputStyle} />
                <input placeholder="Email" type="email" style={inputStyle} />
                <textarea placeholder="Message" rows={5} style={inputStyle} />
                <button type="button" className="button-primary" style={{ width: "fit-content" }}>
                  Send (wired next)
                </button>
              </form>

              <div style={{ marginTop: 14, color: "var(--ink-soft)", fontSize: 13 }}>
                Or message me on{" "}
                <a
                  href="https://www.linkedin.com/in/ekjot-singh-62766186"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                .
              </div>
            </Card>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ paddingBottom: 40, color: "var(--ink-soft)", fontSize: 13 }}>
          © {new Date().getFullYear()} Ekjot Singh · Built with Next.js
        </footer>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 12px",
  borderRadius: 12,
  border: "1px solid var(--beige-muted)",
  background: "rgba(245, 241, 232, 0.85)",
  color: "var(--ink)",
  outline: "none",
};
