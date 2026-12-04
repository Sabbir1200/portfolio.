const profiles = [
  { name: "Codeforces", handle: "Sabbir12009", url: "https://codeforces.com/profile/Sabbir12009", logo: "https://cdn.simpleicons.org/codeforces/1F8ACB" },
  { name: "CodeChef", handle: "sabbir1200", url: "https://www.codechef.com/users/sabbir1200", logo: "https://cdn.simpleicons.org/codechef/5B4638" },
  { name: "LeetCode", handle: "Sabbir1200", url: "https://leetcode.com/u/Sabbir1200/", logo: "https://cdn.simpleicons.org/leetcode/FFA116" },
];

export default function CodingProfiles() {
  return (
    <section id="coding" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mb-3 text-3xl font-bold">Competitive <span className="text-accent">Programming</span></h2>
      <p className="mb-10 max-w-2xl text-mute">I practice problem solving and algorithms on these platforms. Check out my profiles.</p>
      <div className="grid gap-5 sm:grid-cols-3">
        {profiles.map((p) => (
          <a key={p.name} href={p.url} target="_blank" rel="noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-accent">
            <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo} alt={p.name} width={32} height={32} className="h-8 w-8 object-contain" loading="lazy" />
            </span>
            <span>
              <b className="block transition group-hover:text-accent">{p.name}</b>
              <span className="text-sm text-mute">@{p.handle}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
