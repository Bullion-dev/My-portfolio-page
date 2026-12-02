import { useEffect, useState } from "react";

const EMAIL = "tsigbeysamuel2@gmail.com";

const socials = [
  { label: "GitHub", href: "https://github.com/Bullion-dev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samuel-tsigbey" },
];

function Contact() {
  const [status, setStatus] = useState("idle");

  // After a result shows, go back to normal after 2 seconds.
  useEffect(() => {
    if (status === "idle") return;
    const id = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(id);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="contact" className="mt-20">
      <div className="rounded-3xl border border-line bg-surface p-8 sm:p-12">
        <h2 className="font-display text-4xl font-black sm:text-6xl">
          Have Something to build?
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="break-all font-mono text-lg transition-colors hover:text-accent sm:text-2xl"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="rounded-2xl bg-accent px-5 py-3 font-semibold text-bg transition-colors hover:bg-fg"
          >
            {status === "copied" ? "Copied" : "Copy email"}
          </button>
        </div>

        <p role="status" className="mt-3 min-h-6 text-sm text-muted">
          {status === "failed" && "Couldn't copy. Select the address and copy it yourself."}
        </p>

        <ul className="mt-6 flex flex-wrap gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-2xl border border-line bg-surface-2 px-5 py-3 font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Contact;