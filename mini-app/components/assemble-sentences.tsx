"use client";

import { useState } from "react";

export default function AssembleSentences() {
  const [sentence, setSentence] = useState("");

  const words = ["The", "quick", "brown", "fox", "jumps", "over", "the", "lazy", "dog"];

  const assemble = () => {
    setSentence(words.join(" "));
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        className="px-4 py-2 rounded bg-primary text-primary-foreground"
        onClick={assemble}
      >
        Assemble Correct Sentences
      </button>
      {sentence && <p className="text-lg font-medium">{sentence}</p>}
    </div>
  );
}
