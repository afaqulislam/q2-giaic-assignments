export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  tagline: string;
  summary: string;
  services: string[];
  metric: string;
  metricLabel: string;
  challenge: string;
  approach: { title: string; body: string }[];
  results: { value: string; label: string }[];
  quote: { text: string; name: string; role: string };
};

export const projects: Project[] = [
  {
    slug: "meridian",
    title: "Meridian",
    client: "Meridian Financial",
    category: "Product design & build",
    year: "2025",
    tagline: "A calmer way to manage money.",
    summary:
      "A complete rethink of Meridian’s personal finance app — from a dense dashboard to a focused daily tool that helps people make one good decision at a time.",
    services: [
      "Product strategy",
      "UX & UI design",
      "Design system",
      "Next.js build",
    ],
    metric: "+38%",
    metricLabel: "activation in 90 days",
    challenge:
      "Meridian’s app had grown feature by feature, and it showed. New users were greeted by twelve widgets, four navigation patterns and a dashboard that answered questions nobody was asking. Retention was slipping and support tickets were climbing.",
    approach: [
      {
        title: "Find the real job",
        body: "We interviewed fourteen customers and shadowed support calls. The pattern was clear: people did not want more data, they wanted a confident next step.",
      },
      {
        title: "Design the calm",
        body: "We reduced the home screen to one weekly focus, rebuilt navigation around intent, and created a design system that could flex without adding noise.",
      },
      {
        title: "Build it properly",
        body: "We shipped a new front end in Next.js with accessible components, measurable performance budgets and a rollout plan that protected existing users.",
      },
    ],
    results: [
      { value: "+38%", label: "Activation in 90 days" },
      { value: "−42%", label: "Support tickets" },
      { value: "4.8", label: "App Store rating" },
    ],
    quote: {
      text: "AFAQ took a complicated product and made it feel obvious. The work was sharp, the process was calm, and the result moved the numbers.",
      name: "Sara Ahmed",
      role: "VP Product, Meridian",
    },
  },
  {
    slug: "lumen",
    title: "Lumen",
    client: "Lumen Energy",
    category: "Brand & website",
    year: "2025",
    tagline: "A brand built for the next decade.",
    summary:
      "A new identity and marketing site for a renewable energy company moving from pilot projects to national scale.",
    services: [
      "Brand strategy",
      "Visual identity",
      "Website design",
      "Next.js build",
    ],
    metric: "2.4×",
    metricLabel: "qualified inbound",
    challenge:
      "Lumen had a serious mission and a visual identity that looked like a side project. As the company moved into larger contracts, it needed to feel credible to procurement teams without losing the warmth that made it different.",
    approach: [
      {
        title: "Start with language",
        body: "We ran stakeholder and customer interviews to find a positioning that was ambitious, specific and easy for the whole team to repeat.",
      },
      {
        title: "Build a system, not a logo",
        body: "A flexible identity built around light, clarity and momentum — with type, colour and motion rules the team could actually use.",
      },
      {
        title: "Make the site prove it",
        body: "A fast, accessible marketing site with real project stories, clear service pages and a conversion path built around a site survey.",
      },
    ],
    results: [
      { value: "2.4×", label: "Qualified inbound" },
      { value: "−31%", label: "Cost per lead" },
      { value: "98", label: "Lighthouse performance" },
    ],
    quote: {
      text: "We finally look like the company we are becoming. The new site has changed the conversations we get to have.",
      name: "Jon Bell",
      role: "Marketing Director, Lumen",
    },
  },
  {
    slug: "fieldnote",
    title: "Fieldnote",
    client: "Fieldnote Research",
    category: "Product design & systems",
    year: "2024",
    tagline: "Field research, finally in focus.",
    summary:
      "A research workspace that helps product teams turn messy interviews into decisions they can act on.",
    services: [
      "Product strategy",
      "UX & UI design",
      "Design system",
      "Front-end build",
    ],
    metric: "6 weeks",
    metricLabel: "from kickoff to launch",
    challenge:
      "Fieldnote’s founders had built a powerful research tool for power users. New teams loved the idea and bounced off the product. Onboarding was a wall of empty states, and the interface assumed a research process most teams did not have.",
    approach: [
      {
        title: "Design for the first hour",
        body: "We rebuilt onboarding around one real interview, with templates and guided prompts that produced a useful artefact immediately.",
      },
      {
        title: "Make synthesis visible",
        body: "A new board view connected notes, themes and decisions in one place, so the whole team could see how evidence became a choice.",
      },
      {
        title: "Ship a system",
        body: "We delivered a compact design system and a production-ready front end, allowing the founders to keep shipping without another agency.",
      },
    ],
    results: [
      { value: "6 weeks", label: "Kickoff to launch" },
      { value: "+61%", label: "Week-one activation" },
      { value: "12", label: "Reusable components" },
    ],
    quote: {
      text: "The team understood our users faster than we did. Six weeks later we had a product that finally explained itself.",
      name: "Priya Nair",
      role: "Co-founder, Fieldnote",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
