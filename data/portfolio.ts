import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  name: "Yasin Doğru",
  title: "AI Intern | AI & Data Science Student",
  location: "Warsaw, Poland",
  education: "Artificial Intelligence and Data Science",

  about:
    "I'm an AI & Data Science student passionate about machine learning, predictive analytics, and software development. I enjoy building projects that transform data into practical and impactful solutions.",

  infoCard: [
    "Warsaw, Poland",
    "Artificial Intelligence and Data Science Student",
    "Data analysis & machine learning",
  ],

  focusAreas: [
    "Python",
    "Machine Learning",
    "Data Analysis",
    "Forecasting",
    "SQL",
    "Flutter",
    "Next.js",
    "UI/UX",
  ],

  skills: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Machine Learning",
    "Data Analysis",
    "Feature Engineering",
    "Model Evaluation",
    "Data Preprocessing",
    "Anomaly Detection",
    "SQL",
    "JavaScript",
    "React",
    "Next.js",
    "HTML",
    "CSS",
    "GitHub",
    "Docker",
  ],

  contact: [
    {
      label: "GitHub",
      href: "https://github.com/Yasindogruu",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yasindogru/",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:ysndogru54@gmail.com",
      icon: "mail",
    },
  ],
};

export const navItems = [
  {
    label: "about",
    href: "/#about",
    path: "/",
  },
  {
    label: "projects",
    href: "/projects",
    path: "/projects",
  },
  {
    label: "contact",
    href: "/#contact",
    path: "/contact",
  },
  {
    label: "cv",
    href: "/cv",
    path: "/cv",
  },
] as const;