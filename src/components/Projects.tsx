const projects = [
  { name: "Rent Nest", desc: "A rental property marketplace built with Next.js.", url: "https://rent-nest-front-end-code-next-e1k383p7x.vercel.app/" },
  { name: "Blood Donation App", desc: "A web application connecting blood donors with people in need.", url: "https://roaring-phoenix-1815fc.netlify.app/" },
  { name: "Web Development Project", desc: "A responsive website built with modern frontend technologies.", url: "https://dancing-fenglisu-c8a80d.netlify.app/" },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mb-10 text-3xl font-bold">My <span className="text-accent">Projects</span></h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.name} className="flex flex-col rounded-xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-accent">
            <b className="text-accent">{p.name}</b>
            <p className="mb-5 mt-2 flex-1 text-sm leading-relaxed text-mute">{p.desc}</p>
            <a href={p.url} target="_blank" rel="noreferrer" className="self-start rounded-full border-2 border-accent bg-accent px-5 py-1.5 text-sm font-semibold text-bg transition hover:bg-transparent hover:text-accent">
              Live Demo
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
