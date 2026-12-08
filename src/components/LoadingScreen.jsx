import { useEffect, useState } from "react";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const fullText = "<Jeneesha />";

  useEffect(() => {
    let index = 0;
    let doneTimer;
    const interval = setInterval(() => {
      index++;
      setText(fullText.substring(0, index));
      if (index >= fullText.length) {
        clearInterval(interval);
        doneTimer = setTimeout(onComplete, 500);
      }
    }, 70);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-ink text-gray-100 flex flex-col items-center justify-center">
      <div className="mb-5 text-3xl sm:text-4xl font-mono font-semibold">
        <span className="text-gradient">{text}</span>
        <span className="animate-blink ml-1 text-accent-2">|</span>
      </div>
      <div className="w-[200px] h-[2px] bg-white/10 rounded relative overflow-hidden">
        <div className="w-[40%] h-full bg-gradient-to-r from-accent to-accent-2 animate-loading-bar" />
      </div>
    </div>
  );
};
