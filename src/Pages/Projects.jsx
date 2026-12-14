import ProjectItem from "./ProjectItem";
import { useState } from "react";


function Projects() {
  const projects = [
    {
      id: "seamstress",
      title: "Seamstress Management frontend",
      summary:
        "A booking system with two sides. Guests browse rooms and reserve, while staff manage rooms and reservations from an admin area. The React front end connects to a PHP API and its database.",
        tags: ['React', 'PHP', 'REST API'],
    },
    {
      id: "hotel",
      title: "Hotel Booking System (full stack project)",
      summary:
        "A booking system with two sides. Guests browse rooms and reserve, while staff manage rooms and reservations from an admin area. The React front end connects to a PHP API and its database.",
        tags: ['React', 'PHP', 'REST API'],
    },
    {
      id: "nyamba",
      title: "Nyamba Center Website",
      summary:
        "A website for a non-profit, taken from wireframe to a written design direction before any code, so the build had clear type, colour and layout decisions to follow.",
        tags: ['PHP', 'Silverstripe'],
    },
    {
      id: "food",
      title: "Food Website design(Figma)",
      summary:
        "A website design for a food business, created in Figma. It covers the menu, item pages and ordering flow, with a clean layout that works on both desktop and mobile. I designed the screens and the user flow before any code was written.",
        tags: [ 'Figma'],
    },
  ];


    const [activeTag, setActiveTag] = useState('All');
   // flatMap gathers every project's tags into one flat list,
// like emptying every folder's tag cards onto one table.
// new Set removes duplicates, so three React projects give one React chip.
    const allTags = ['All', ...new Set(projects.flatMap((p) => p.tags ?? []))];
    const visibleProjects =
  activeTag === 'All'
    ? projects
    : projects.filter((p) => (p.tags ?? []).includes(activeTag))

    return (
    <section id="projects" className="mt-20">
      <h2 className="font-display text-5xl font-black sm:text-7xl">
        Projects
        <sup className="ml-2 align-super font-body text-sm font-normal text-accent">
          ({projects.length})
        </sup>
      </h2>

      <div
        className="my-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            aria-pressed={activeTag === tag}
            className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
              activeTag === tag
                ? "border-fg bg-fg text-bg"
                : "border-line text-muted hover:text-fg"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="border-t border-line">
        {visibleProjects.map((project) => (
          <ProjectItem
            key={project.id}
            title={project.title}
            summary={project.summary}
            tags={project.tags}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
