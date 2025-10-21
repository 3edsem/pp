"use client"

import { useState, useEffect } from "react"

export function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      if (scrollHeight === clientHeight) {
        setWidth(0)
        return
      }
      const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100
      setWidth(scrollPercent)
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50">
      <div
        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-75 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  )
}
