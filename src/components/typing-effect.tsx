"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type TypingEffectProps = {
  text: string;
  className?: string;
  speed?: number;
};

export function TypingEffect({ text, className, speed = 100 }: TypingEffectProps) {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    setDisplayedText(''); // Reset on text change
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i > text.length) {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed]);

  return (
    <p className={cn("relative", className)}>
      {displayedText}
      <span className="animate-blink h-[80%] w-[2px] bg-foreground absolute right-0 top-[10%]" />
    </p>
  );
}
