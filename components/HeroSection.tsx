"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const tags = [
  "Python",
  "Machine Learning",
  "Data Analysis",
  "Forecasting",
  "SQL",
  "Flutter",
  "Next.js",
  "UI/UX",
];

export function HeroSection() {
  const [scrollDark, setScrollDark] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const value = Math.min(window.scrollY / 450, 1);
      setScrollDark(value);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-x-clip bg-background text-white"
    >
      <div className="relative h-[82vh] w-full overflow-hidden bg-background">
        <Image
          src="/images/arka.jpg"
          alt="Portfolio background"
          fill
          priority
          quality={100}
          className="object-cover brightness-110 contrast-105"
          style={{
            objectPosition: "50% 68%",
          }}
          sizes="100vw"
        />

        <div
          className="absolute inset-0 bg-black transition-opacity duration-200"
          style={{
            opacity: 0.05 + scrollDark * 0.23,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
      </div>

      <div className="relative z-10 -mt-44 bg-background/95">
        <div className="absolute left-0 right-0 top-0 h-px bg-white/10" />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 pb-24 pt-0 md:grid-cols-[250px_1fr] md:gap-16">
          <aside className="relative -mt-20 md:self-stretch">
            <div className="flex flex-col items-center md:sticky md:top-24 md:items-start">
              <div className="relative h-36 w-36 overflow-hidden rounded-full border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.70)] md:h-40 md:w-40">
                <Image
                  src="/images/IMG_7771.jpeg"
                  alt={portfolio.name}
                  fill
                  priority
                  quality={100}
                  className="object-cover"
                  sizes="160px"
                />
              </div>

              <div className="mt-6 border-l border-white/15 pl-4 text-sm leading-6 text-white/55">
                <p>Warsaw, Poland</p>
                <p>AI & Data Science Student</p>
                <p>Data analysis & machine learning</p>
              </div>

              <div className="mt-6 border-l border-white/15 pl-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent-green/70">
                  Last Update
                </p>

                <p className="mt-2 text-sm text-white/55">
                  30 June 2026
                </p>
              </div>
            </div>
          </aside>

          <div className="pt-8 text-center md:text-left">
            <h1 className="text-4xl font-bold leading-none tracking-tight text-white md:text-5xl">
              {portfolio.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-white/95 md:text-xl">
              {portfolio.title}
            </p>

            <p className="mt-6 max-w-2xl text-[15px] leading-8 text-white/80 md:text-base">
              {portfolio.about}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.035] px-3 py-1 text-xs text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 border-t border-white/10 pt-7">
              <div className="grid gap-5 md:grid-cols-[120px_1fr]">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-green/75">
                  Experience
                </p>

                <div className="space-y-8">
                  <article className="border-b border-white/10 pb-8">
                    <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-2 md:justify-start">
                      <h2 className="text-lg font-semibold text-white">
                        AI Intern, TechNarts
                      </h2>

                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
                        Remote
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-white/45">
                      May 2026 – Present
                    </p>

                    <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/65">
                      Working on real-world AI and machine learning projects
                      using Python, including data preprocessing, feature
                      engineering, model training, and model evaluation.
                    </p>
                  </article>

                  <article>
                    <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-2 md:justify-start">
                      <h2 className="text-lg font-semibold text-white">
                        Volunteer Software Intern, Software Persona
                      </h2>

                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
                        Software Development
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-white/45">
                      May 2026 – June 2026
                    </p>

                    <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/65">
                      Completed a 40-hour software development and mentoring
                      program covering JavaScript, HTML, SQL, web development,
                      UI/UX design, Flutter, and mobile application development.
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}