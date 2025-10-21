"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const Shape = ({ id, style, className }: { id: number; style: React.CSSProperties; className: string }) => (
  <div
    style={{
      ...style,
      animationDelay: `${id * 1.5}s`,
      animationDuration: `${10 + id * 2}s`
    }}
    className={cn(
      "absolute rounded-full bg-primary/10 dark:bg-primary/20 animate-float",
      className
    )}
  />
);

export function AnimatedBackground() {
  const [shapes, setShapes] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generateShapes = () => {
      const newShapes = Array.from({ length: 10 }).map((_, i) => {
        const size = Math.random() * 150 + 50;
        const top = Math.random() * 100;
        const left = Math.random() * 100;

        return (
            <Shape
                key={i}
                id={i}
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    top: `${top}%`,
                    left: `${left}%`,
                }}
                className=""
            />
        );
      });
      setShapes(newShapes);
    };

    generateShapes();
  }, []);

  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden">
      <div className="relative h-full w-full">
        {shapes}
      </div>
    </div>
  );
}
