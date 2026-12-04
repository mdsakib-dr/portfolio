import { research } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function Research() {
  return (
    <section className="mx-auto max-w-content px-5 py-20">
      <SectionHead
        id="research"
        index="01"
        eyebrow="Research & study goals"
        title="Making retrieval-augmented generation more truthful."
        description="Production RAG systems are my testbed: I build them, measure where grounding breaks, and design verification that catches it."
      />

      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <div className="mb-5 flex items-center gap-4" data-reveal>
            <p className="eyebrow" style={{ color: "var(--text)" }}>
              Research interests
            </p>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <ul className="space-y-3" data-reveal>
            {research.interests.map((interest) => (
              <li key={interest} className="body-copy--tight flex gap-3">
                <span style={{ color: "var(--accent)" }} aria-hidden="true">
                  ▹
                </span>
                <span>{interest}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <div className="mb-4 flex items-center gap-4" data-reveal>
              <p className="eyebrow" style={{ color: "var(--text)" }}>
                Questions I want to work on
              </p>
              <span className="section-rule" aria-hidden="true" />
            </div>
            <ol className="space-y-3" data-reveal>
              {research.questions.map((question, index) => (
                <li key={question} className="body-copy--tight flex gap-3">
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{question}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-6" data-reveal>
            <p className="eyebrow" style={{ color: "var(--accent)" }}>
              Study goals
            </p>
            <p className="body-copy mt-3">{research.studyGoals}</p>
            <span className="status-pill mt-5">
              <span className="status-dot" aria-hidden="true" />
              Seeking graduate research opportunities
            </span>
          </div>

          <div className="card p-6" data-reveal style={{ "--reveal-delay": "80ms" }}>
            <p className="eyebrow" style={{ color: "var(--accent)" }}>
              Research-relevant work
            </p>
            <div className="mt-4 space-y-4">
              {research.projects.map((project) => (
                <div key={project.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    {project.href ? (
                      <a
                        href={project.href}
                        className="link-underline text-sm font-semibold"
                        {...(project.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        {project.name}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold">{project.name}</span>
                    )}
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Project
                    </span>
                  </div>
                  <p className="body-copy--tight mt-1 text-[0.875rem]">{project.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
