import Image from "next/image";
import Typing from "./Typing";

const icon = "h-5 w-5 fill-current";

export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-12 px-6 pb-16 pt-28 text-center md:flex-row md:justify-between md:text-left">
      <div>
        <p className="text-sm font-medium text-accent">Hello, it&apos;s me</p>
        <h1 className="mt-1 text-4xl font-bold sm:text-5xl">Sabbir Hossain</h1>
        <h2 className="mt-1 min-h-[2.2rem] text-xl font-semibold sm:text-3xl">
          I&apos;m a <Typing />
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-mute md:mx-0">
          A passionate Full Stack Developer with strong problem-solving skills. I build responsive, user-friendly websites and
          scalable backend systems, and I love learning new technologies.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
          <a href="#contact" className="rounded-full border-2 border-accent bg-accent px-8 py-2.5 font-semibold text-bg shadow-[0_0_10px_#7cf03d] transition hover:bg-transparent hover:text-accent hover:shadow-none">
            Hire Me
          </a>
          <a href="https://github.com/Sabbir1200" target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent text-accent transition hover:bg-accent hover:text-bg">
            <svg viewBox="0 0 24 24" className={icon}><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg>
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent text-accent transition hover:bg-accent hover:text-bg">
            <svg viewBox="0 0 24 24" className={icon}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.75 9.75h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-4v-4.9c0-1.17 0-2.67-1.63-2.67s-1.88 1.27-1.88 2.58V21h-4z" /></svg>
          </a>
        </div>
      </div>

      <div className="ring h-64 w-64 flex-none sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-bg">
          <Image src="/sabbir.png" alt="Sabbir Hossain" fill priority sizes="(max-width: 1024px) 320px, 416px" className="scale-[1.05] object-cover object-top" />
        </div>
      </div>
    </section>
  );
}
