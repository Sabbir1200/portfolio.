const dev = (n: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-original.svg`;

const groups: { title: string; items: [string, string][] }[] = [
  { title: "Frontend", items: [["HTML5", dev("html5")], ["CSS3", dev("css3")], ["JavaScript", dev("javascript")], ["React", dev("react")], ["Next.js", dev("nextjs")], ["Tailwind CSS", dev("tailwindcss")]] },
  { title: "Backend", items: [["Node.js", dev("nodejs")], ["Express.js", dev("express")], ["TypeScript", dev("typescript")], ["Redis", dev("redis")]] },
  { title: "Database & ORM", items: [["PostgreSQL", dev("postgresql")], ["MySQL", dev("mysql")], ["MongoDB", dev("mongodb")], ["Prisma", dev("prisma")]] },
  { title: "Languages", items: [["C", dev("c")], ["C++", dev("cplusplus")], ["Java", dev("java")], ["Dart", dev("dart")]] },
  { title: "Tools", items: [["Git", dev("git")], ["GitHub", dev("github")], ["Docker", dev("docker")], ["Postman", dev("postman")], ["VS Code", dev("vscode")], ["Cloudinary", "https://cdn.simpleicons.org/cloudinary/3448C5"]] },
];

export default function TechStack() {
  return (
    <section id="skills" className="border-y border-line bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">My <span className="text-accent">Skills</span></h2>
        <div className="space-y-8">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-mute">{g.title}</h3>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {g.items.map(([name, logo]) => (
                  <div key={name} className="flex flex-col items-center gap-2 rounded-xl bg-white px-2 py-4 shadow transition hover:-translate-y-1 hover:shadow-[0_0_12px_#7cf03d88]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logo} alt={name} width={36} height={36} className="h-9 w-9 object-contain" loading="lazy" />
                    <span className="text-xs font-medium text-slate-700">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
