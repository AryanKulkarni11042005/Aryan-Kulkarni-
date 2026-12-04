import { useEffect, useState } from "react";
import { useAnimationGate } from "./useAnimationGate";

const PROMPT = "tinygpt generate --max-tokens 200";
const STORY =
  "Ben and Lily are twins. They like to play outside. They have a big wagon. They load the wagon with toys. But soon they start to argue. They both want the toys. They hug each other. They decide to share the toys.";

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** TinyGPT: a terminal that streams a model sample out in 1-4 character "tokens". */
export default function TokenStream() {
  const { ref, active, reduced, started } = useAnimationGate<HTMLDivElement>();
  const [state, setState] = useState({ chars: 0, tokens: 0 });

  useEffect(() => {
    if (!active) return;
    const done = state.chars >= STORY.length;
    const id = window.setTimeout(
      () =>
        setState((s) =>
          s.chars >= STORY.length
            ? { chars: 0, tokens: 0 }
            : {
                chars: Math.min(STORY.length, s.chars + 1 + Math.floor(Math.random() * 4)),
                tokens: s.tokens + 1,
              }
        ),
      done ? 2000 : rand(30, 80)
    );
    return () => window.clearTimeout(id);
  }, [active, state]);

  const finished = reduced || state.chars >= STORY.length;
  const shown = reduced ? STORY : started ? STORY.slice(0, state.chars) : "";

  return (
    <div ref={ref} className="flex h-full flex-col px-5 py-4 font-mono text-[11.5px] leading-[1.6] md:text-[12.5px] md:leading-[1.7]">
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 truncate text-ink">
          <span className="mr-2 select-none text-accent">$</span>
          {PROMPT}
        </p>
        <p className="hidden shrink-0 text-[10px] text-muted/70 sm:block">
          tok/s: 130 · kv-cache: on
        </p>
      </div>
      <p className="mt-2 flex-1 overflow-hidden text-muted">
        {shown}
        <span
          className={`ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-accent ${
            finished && !reduced ? "animate-[blink_1s_steps(1)_infinite]" : ""
          }`}
        />
      </p>
      <p className="mt-1 flex justify-between text-[10px] text-muted/50">
        <span>tokens: {reduced ? "—" : state.tokens}</span>
        <span className="sm:hidden">tok/s: 130 · kv-cache: on</span>
      </p>
    </div>
  );
}
