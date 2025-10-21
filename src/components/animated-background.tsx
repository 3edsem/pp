"use client";

import React from 'react';
import { cn } from '@/lib/utils';

export function AnimatedBackground() {
  return (
    <div
      className={cn(
        "fixed inset-0 -z-10 h-full w-full",
        "bg-gradient-to-br from-background via-background to-blue-100/30",
        "dark:from-background dark:via-background dark:to-blue-900/20"
      )}
    />
  );
}
