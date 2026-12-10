import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface Props {
  words: readonly string[];
  interval?: number;
}

/** Gold word that changes every few seconds. Keeps its width so the headline never jumps. */
export default function RotatingWord({ words, interval = 3800 }: Props) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className="relative inline-grid align-baseline" aria-hidden="true">
      {/* Invisible copies set the width to the longest word */}
      {words.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1 font-normal">
          {w}.
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          className="col-start-1 row-start-1 font-normal text-gold"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
