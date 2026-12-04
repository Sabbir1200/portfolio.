const stats = [
  ["Education", "B.Sc. in CSE, Khulna Khan Bahadur Ahsanullah University"],
  ["Location", "Khulna, Bangladesh"],
  ["Focus", "Full Stack Web Development"],
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mb-8 text-3xl font-bold">About <span className="text-accent">Me</span></h2>
      <div className="max-w-3xl space-y-4 leading-relaxed text-mute">
        <p>
          I&apos;m a Computer Science and Engineering student with a strong foundation in full-stack web development: building
          responsive web apps, developing RESTful APIs, implementing authentication systems and managing databases.
        </p>
        <p>
          I&apos;m passionate about solving problems and writing clean, scalable code. I&apos;m looking for a Junior Full Stack
          Developer role where I can contribute to real-world projects and keep growing.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map(([t, d]) => (
          <div key={t} className="rounded-xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-accent">
            <b className="text-accent">{t}</b>
            <p className="mt-1 text-sm text-mute">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
