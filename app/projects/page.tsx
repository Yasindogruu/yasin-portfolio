import Link from "next/link";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-4xl items-center justify-center px-6 py-4">
          <div className="flex items-center gap-10 text-sm">
            <Link
              href="/#about"
              className="text-white/55 transition-colors hover:text-white"
            >
              about
            </Link>

            <span className="border-b-2 border-white pb-2 font-medium text-white">
              projects
            </span>

            <Link
              href="/#contact"
              className="text-white/55 transition-colors hover:text-white"
            >
              contact
            </Link>

            <Link
              href="/cv"
              className="text-white/55 transition-colors hover:text-white"
            >
              cv
            </Link>
          </div>
        </nav>
      </header>

      {/* İçerik */}
      <section className="flex min-h-[80vh] items-center justify-center px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-green/70">
            Projects
          </p>

          <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-4xl">
            Coming Soon
          </h1>
        </div>
      </section>
    </main>
  );
}