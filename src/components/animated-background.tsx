"use client";
import { useEffect, useState } from 'react';

const NUM_PARTICLES = 25;

const Particle = ({ id }: { id: number }) => {
  const [style, setStyle] = useState({});

  useEffect(() => {
    const duration = Math.random() * 8 + 6; // 6-14 seconds
    const delay = Math.random() * 10; // 0-10 seconds
    const size = Math.random() * 4 + 1; // 1-5px
    const startX = Math.random() * 100; // 0-100vw
    const endX = (Math.random() - 0.5) * 50; // -25vw to +25vw

    setStyle({
      animationName: 'particle-float',
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
      animationTimingFunction: 'linear',
      animationIterationCount: 'infinite',
      '--particle-end-x': `${endX}vw`,
      width: `${size}px`,
      height: `${size}px`,
      left: `${startX}%`,
      top: '110%', // Start from below the viewport
    });
  }, [id]);

  return <div className="absolute rounded-full bg-accent/50 will-change-transform" style={style} />;
};


export function AnimatedBackground() {
  const particles = Array.from({ length: NUM_PARTICLES }, (_, i) => i);

  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-gradient-to-br from-background via-blue-900/50 to-background dark:from-secondary dark:via-blue-900/80 dark:to-secondary">
      {particles.map((id) => <Particle key={id} id={id} />)}
    </div>
  );
}
