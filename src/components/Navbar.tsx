const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Coding", "#coding"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold">Portfolio<span className="text-accent">.</span></a>
        <ul className="flex gap-5 text-sm font-medium sm:gap-8">
          {links.map(([l, h], idx) => (
            <li key={h} className={idx === 3 || idx === 4 ? "hidden sm:block" : ""}>
              <a href={h} className="transition hover:text-accent">{l}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
