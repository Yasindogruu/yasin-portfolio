import { portfolio } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: MailIcon,
} as const;

export function ConnectSection() {
  return (
    <section
      id="contact"
      className="relative z-[1] mx-auto max-w-4xl scroll-mt-24 select-none px-4 pb-24 pt-10 text-center sm:px-6"
    >
      <h2 className="text-sm font-medium uppercase tracking-widest text-white/40">
        Contact
      </h2>

      <div className="mt-6 flex flex-wrap justify-center gap-4">
        {portfolio.contact.map((link) => {
          const Icon = iconMap[link.icon];

          return (
            <a
              key={link.label}
              href={link.href}
              target={link.icon === "mail" ? undefined : "_blank"}
              rel={link.icon === "mail" ? undefined : "noopener noreferrer"}
              className="group flex items-center gap-2.5 rounded-full border border-white/10 px-5 py-2.5 text-white/50 transition-all duration-200 hover:border-white/25 hover:text-white"
            >
              <span className="transition-transform duration-200 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </span>

              <span className="text-sm font-medium">{link.label}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}