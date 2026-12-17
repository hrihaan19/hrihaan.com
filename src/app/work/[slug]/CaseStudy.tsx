import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { ArrowLeft, ArrowUpRight } from "@/components/Arrows";

export default function CaseStudy({ project }: { project: Project }) {
  const docs = [...(project.documentation ?? [])];
  if (project.github && !docs.some((d) => d.href === project.github)) {
    docs.push({ label: "GitHub repository", href: project.github });
  }

  return (
    <article className="section longform">
      <Link href="/#work" className="backlink">
        <ArrowLeft />
        all work
      </Link>

      <header className="case-head">
        <h1>{project.title}</h1>
        <p className="case-facts lowercase">
          {project.statusLabel} · {project.role} · {project.year}
        </p>
        <p className="lead">{project.subtitle}</p>
      </header>

      {project.image && (
        <div className="figure">
          <Image
            src={project.image}
            alt={`${project.title} project visualization`}
            width={1200}
            height={560}
            loading="eager"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      )}

      <dl className="meta">
        {project.course && (
          <>
            <dt>course</dt>
            <dd>{project.course}</dd>
          </>
        )}
        <dt>year</dt>
        <dd>{project.year}</dd>
        <dt>role</dt>
        <dd>{project.role}</dd>
        <dt>skills</dt>
        <dd>{project.stack.join(", ")}</dd>
        {docs.length > 0 && (
          <>
            <dt>documentation</dt>
            <dd>
              {docs.map((doc) =>
                doc.href ? (
                  <a
                    key={doc.label}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                    style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
                  >
                    {doc.label}
                    <ArrowUpRight />
                  </a>
                ) : (
                  <span key={doc.label}>{doc.label}</span>
                ),
              )}
            </dd>
          </>
        )}
      </dl>

      <h2>overview</h2>
      <p>{project.description}</p>

      {project.objective && (
        <>
          <h2>objective</h2>
          <p>{project.objective}</p>
        </>
      )}

      {project.responsibilities && project.responsibilities.length > 0 && (
        <>
          <h2>my responsibilities</h2>
          <ul className="dots">
            {project.responsibilities.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </>
      )}

      {project.whatILearned && project.whatILearned.length > 0 && (
        <>
          <h2>what i learned</h2>
          <ul className="dots">
            {project.whatILearned.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </>
      )}

      {project.sections?.map((sec) => (
        <section key={sec.heading}>
          <h2>{sec.heading}</h2>
          <p>{sec.body}</p>
        </section>
      ))}

      {!project.objective && !project.sections && (
        <>
          <h2>status</h2>
          <p>
            I&apos;m still writing up the full case study for this one. Check back soon, or take a
            look at the project on GitHub if there&apos;s a link.
          </p>
        </>
      )}
    </article>
  );
}
