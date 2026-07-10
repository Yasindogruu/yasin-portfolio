import { SiteNav } from "@/components/SiteNav";
import { portfolio } from "@/data/portfolio";

const experiences = [
  {
    role: "AI Intern",
    company: "TechNarts",
    location: "Remote",
    period: "May 2026 – Present",
    details: [
      "Developing AI and machine learning solutions using Python.",
      "Performing data preprocessing, model training, and evaluation with Pandas, NumPy, and Scikit-learn.",
      "Collaborating remotely with mentors on real-world AI projects.",
    ],
  },
  {
    role: "Volunteer Software Intern",
    company: "Software Persona",
    location: "Remote",
    period: "May 2026 – June 2026",
    details: [
      "Completed a 40-hour software development and mentoring program.",
      "Gained practical experience in SQL, JavaScript, HTML, CSS, web development, UI/UX design with Figma, and Android/iOS mobile development.",
      "Worked on hands-on software development projects and strengthened problem-solving and teamwork skills.",
    ],
  },
];

const education = [
  {
    school: "Vizja University",
    location: "Warsaw, Poland",
    degree: "Bachelor of Science in Artificial Intelligence and Data Science",
    period: "Expected Graduation: 2027",
    extra: "Overall GPA: 4.1 / 5.0",
  },
  {
    school: "Warsaw University of Technology",
    location: "Warsaw, Poland",
    degree: "English Language Preparatory Course",
    period: "2023 – 2024",
    extra: "B2+ Certificate",
  },
];

export default function CvPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <SiteNav />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-4xl px-6 py-10 md:py-12">
          
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Yasin Doğru
          </h1>

          <p className="mt-2 text-sm text-white/55">Warsaw, Poland</p>

          <p className="mt-4 max-w-3xl text-[14px] leading-6 text-white/65 md:text-[15px]">
            Third-year Artificial Intelligence and Data Science student at
            Vizja University in Warsaw. Interested in software development,
            machine learning, data analysis, and data engineering. Experienced
            in Python and SQL, with a strong motivation to build practical
            solutions and contribute to collaborative technology projects.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {portfolio.contact.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.icon === "mail" ? undefined : "_blank"}
                rel={link.icon === "mail" ? undefined : "noreferrer"}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/65 transition hover:border-white/35 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-10 px-6 py-10">
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Work Experience</h2>
            <div className="mt-3 h-px w-40 bg-white/25" />
          </div>

          <div className="space-y-9">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.period}`}
              >
                <div className="grid gap-2 md:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="text-[16px] font-semibold leading-6 text-white md:text-[17px]">
                      {experience.role}, {experience.company}
                    </h3>

                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      {experience.location}
                    </p>
                  </div>

                  <p className="text-sm text-white/55">
                    {experience.period}
                  </p>
                </div>

                <ul className="mt-3 space-y-1.5 text-[14px] leading-6 text-white/70">
                  {experience.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-white/40" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-accent-green/35" />
          <div className="h-2.5 w-2.5 rounded-full bg-accent-green/55" />
          <div className="h-px flex-1 bg-accent-green/35" />
        </div>

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Education</h2>
            <div className="mt-3 h-px w-28 bg-white/25" />
          </div>

          <div className="space-y-8">
            {education.map((item) => (
              <article key={`${item.school}-${item.period}`}>
                <div className="grid gap-2 md:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="text-[16px] font-semibold text-white md:text-[17px]">
                      {item.school}
                    </h3>

                    <p className="mt-1 text-xs text-white/40">
                      {item.location}
                    </p>
                  </div>

                  <p className="text-sm text-white/55">{item.period}</p>
                </div>

                <p className="mt-3 text-[14px] leading-6 text-white/70">
                  {item.degree}
                </p>

                <p className="mt-1 text-xs text-white/40">
                  {item.extra}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-accent-green/35" />
          <div className="h-2.5 w-2.5 rounded-full bg-accent-green/55" />
          <div className="h-px flex-1 bg-accent-green/35" />
        </div>

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Technical Skills</h2>
            <div className="mt-3 h-px w-36 bg-white/25" />
          </div>

          <div className="flex flex-wrap gap-2">
            {portfolio.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/15 bg-white/[0.025] px-3 py-1.5 text-xs text-white/60"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="flex justify-end border-t border-white/10 pt-6">
          <a
            href="/Yasin-Dogru-CV.pdf"
            download="Yasin-Dogru-CV.pdf"
            className="rounded-md border border-white/25 px-5 py-2.5 text-sm text-white/70 transition hover:border-white/50 hover:text-white"
          >
            Download PDF
          </a>
        </section>
      </div>
    </main>
  );
}