import React, { useEffect, useRef, useState } from 'react'

export const Cursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false)
  const [cursorText, setCursorText] = useState('')
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)
  const [isHoveringInput, setIsHoveringInput] = useState(false)

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  const mousePos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    // Only enable on fine pointer (mouse/trackpad) and when reduced-motion is not active
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!isFinePointer || prefersReducedMotion) {
      setEnabled(false)
      return
    }

    setEnabled(true)

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX
      mousePos.current.y = e.clientY

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`
      }

      // Check target element
      const target = e.target as HTMLElement | null
      if (target) {
        const isInput = target.closest('input, textarea, select, [contenteditable="true"]')
        setIsHoveringInput(!!isInput)

        const projectCard = target.closest('[data-cursor="view"]')
        if (projectCard) {
          setCursorText('VIEW')
          setIsHoveringInteractive(true)
        } else {
          setCursorText('')
          const isClickable = target.closest('a, button, [role="button"], input[type="submit"]')
          setIsHoveringInteractive(!!isClickable)
        }
      }
    }

    const animate = () => {
      // Smooth ring following
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  if (!enabled || isHoveringInput) return null

  return (
    <>
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#38BDF8] pointer-events-none z-[9999] mix-blend-difference transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      />

      {/* Trailing follower ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 flex items-center justify-center font-mono text-[9px] tracking-widest text-[#38BDF8] ${
          cursorText
            ? 'w-14 h-14 bg-[#38BDF8]/10 border-[#38BDF8] backdrop-blur-[2px]'
            : isHoveringInteractive
            ? 'w-10 h-10 border-[#38BDF8] bg-[#38BDF8]/5 scale-110'
            : 'w-7 h-7 border-white/20'
        }`}
        style={{ willChange: 'transform' }}
      >
        {cursorText}
      </div>
    </>
  )
}

