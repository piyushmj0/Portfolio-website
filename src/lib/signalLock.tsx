import React, { useEffect, useRef, useState } from 'react'

const CHARS = '0123456789%+-#*<>/ABCDEF'

interface SignalLockProps {
  value: string;
  className?: string;
  delayMs?: number;
}

export const SignalLock: React.FC<SignalLockProps> = ({
  value,
  className = '',
  delayMs = 0
}) => {
  const [display, setDisplay] = useState(value)
  const [hasLocked, setHasLocked] = useState(false)
  const elementRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    // If reduced motion is preferred, render static text immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      setHasLocked(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasLocked) {
          observer.disconnect()
          
          setTimeout(() => {
            let iteration = 0
            const totalIterations = value.length * 3
            const interval = setInterval(() => {
              setDisplay(
                value
                  .split('')
                  .map((char, index) => {
                    if (char === ' ' || char === '\n' || char === '.') return char
                    if (index < iteration / 3) {
                      return value[index]
                    }
                    return CHARS[Math.floor(Math.random() * CHARS.length)]
                  })
                  .join('')
              )

              iteration++

              if (iteration >= totalIterations) {
                clearInterval(interval)
                setDisplay(value)
                setHasLocked(true)
              }
            }, 30)
          }, delayMs)
        }
      },
      { threshold: 0.15 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [value, delayMs, hasLocked])

  return (
    <span ref={elementRef} className={`font-mono-tabular ${className}`}>
      {display}
    </span>
  )
}

