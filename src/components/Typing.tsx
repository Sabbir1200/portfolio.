"use client";

import { useEffect, useState } from "react";

const words = ["Full Stack Developer", "Frontend Developer", "Backend Developer", "Problem Solver", "Competitive Programmer"];

export default function Typing() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const w = words[i];
    const t = setTimeout(
      () => {
        if (!del && text === w) return setDel(true);
        if (del && text === "") { setDel(false); return setI((i + 1) % words.length); }
        setText(w.slice(0, text.length + (del ? -1 : 1)));
      },
      !del && text === w ? 1400 : del ? 45 : 90
    );
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="text-accent">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
}
