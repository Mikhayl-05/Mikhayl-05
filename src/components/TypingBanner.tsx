import { useEffect, useState } from 'react';
import { TYPING_LINES } from '../data/profileData';

export function TypingBanner() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentLine = TYPING_LINES[lineIndex];

    if (!isDeleting && charCount === currentLine.length) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1400);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setLineIndex((prev) => (prev + 1) % TYPING_LINES.length);
      }, 280);
      return () => clearTimeout(nextTimer);
    }

    const stepTimer = setTimeout(
      () => {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? 32 : 62
    );

    return () => clearTimeout(stepTimer);
  }, [charCount, isDeleting, lineIndex]);

  const displayed = TYPING_LINES[lineIndex].slice(0, charCount);

  return (
    <div className="font-mono-space flex min-h-[28px] items-center justify-center text-sm font-semibold tracking-wide text-[#42D1E5] sm:text-base">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-[#42D1E5]"
      />
    </div>
  );
}
