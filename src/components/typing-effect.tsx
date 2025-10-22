"use client";

import { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';

type TypingEffectProps = {
  phrases: string[];
  className?: string;
  speed?: number;
  pause?: number;
};

export function TypingEffect({ phrases, className, speed = 50, pause = 2000 }: TypingEffectProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        setDisplayedText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      } else {
        setDisplayedText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }

      // Finished typing a phrase
      if (!isDeleting && charIndex === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), pause);
      }
      
      // Finished deleting a phrase
      else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    };

    const typingTimeout = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(typingTimeout);
  }, [charIndex, isDeleting, phraseIndex, phrases, speed, pause]);

  return (
    <p className={cn("relative min-h-[1.5em]", className)}>
      <span>{displayedText}</span>
      <span className="animate-blink h-[100%] w-[2px] bg-current absolute right-0 top-[10%] translate-x-1" />
    </p>
  );
}
