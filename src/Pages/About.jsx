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
          I enjoy solving problems,{" "}
          <span className="text-accent">building interfaces and figuring out how things work</span>.
          I am experienced in building beautiful and functional web and mobile applications as well as backend systems. 
          I am interested in software, hardware and most things in between. <br />
          <br />outside of software and computers I enjoy writing and designing.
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