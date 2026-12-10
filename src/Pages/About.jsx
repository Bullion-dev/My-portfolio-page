const facts = [
  { label: "Role", value: "Front-end developer / AppSec Engineer / UI/UX Designer" },
  { label: "Focus", value: "React / Tailwind CSS / Figma / PHP / SilverStripe /  SonarQube / Snyk / Burp Suite." },
  
  { label: "Open to", value: "Working on high profile Projects" },
];

function About() {
  return (
    <section id="about" className="mt-20">
      <h2 className="font-display text-5xl font-black sm:text-7xl">About</h2>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <p className="text-2xl leading-snug sm:text-3xl">
          I turn rough wireframes into{" "}
          <span className="text-accent">working, considered interfaces</span>.
          I build with React, and I'm learning the back end so my work can talk
          to real data.
        </p>

        <dl className="border-t border-line">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr] sm:gap-4"
            >
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                {fact.label}
              </dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;