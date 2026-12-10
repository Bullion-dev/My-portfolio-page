const groups = [
  {
    title: "Interface",
    items: ["React", "Vite", "Tailwind CSS", "JavaScript", "HTML and CSS"],
  },
  {
    title: "Back end",
    items: ["PHP", "SilverStripe", "REST APIs"],
  },
  {
    title: "Workflow",
    items: ["Git and GitHub", "Figma"],
  },
  {
    title: "AppSec Tools",
    items: ["SonarQube", "Snyk", "Burp Suite."],
  },
];

function Stack() {
  return (
    <section id="stack" className="mt-20">
      <h2 className="font-display text-5xl font-black sm:text-7xl">Stack</h2>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-line bg-surface p-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
              {group.title}
            </h3>
            <ul className="mt-4">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-line py-2 font-display text-lg transition-colors last:border-b-0 hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stack;