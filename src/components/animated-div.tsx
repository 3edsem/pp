"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type AnimatedDivProps = {
  children: React.ReactNode
  className?: string
  animation?: "fade-in-up" | "fade-in-down" | "fade-in"
  delay?: string
  once?: boolean
}

export function AnimatedDiv({
  children,
  className,
  animation = "fade-in-up",
  delay = "0s",
  once = true,
}: AnimatedDivProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) {
              observer.unobserve(entry.target)
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [once])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-opacity duration-500 ease-out",
        isVisible ? `animate-${animation}` : "opacity-0",
        className
      )}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  )
}
