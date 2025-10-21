"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type TypingEffectProps = {
  text: string;
  className?: string;
  speed?: number;
};

export function TypingEffect({ text, className, speed = 1000 }: TypingEffectProps) {
  const [displayedText, setDisplayedText] = useState('');
  const phrases = text.split('. ').map((phrase, index, arr) => index < arr.length -1 ? phrase + '.' : phrase);

  useEffect(() => {
    setDisplayedText(''); 
    let phraseIndex = 0;
    
    const intervalId = setInterval(() => {
      if (phraseIndex < phrases.length) {
        setDisplayedText(phrases.slice(0, phraseIndex + 1).join(' '));
        phraseIndex++;
      } else {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed]);

  return (
    <p className={cn("relative min-h-[1.5em]", className)}>
      {displayedText}
      <span className="animate-blink h-[80%] w-[2px] bg-foreground absolute right-0 top-[10%]" />
    </p>
  );
}
