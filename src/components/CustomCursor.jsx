import { useState, useEffect } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return

    let ringX = -100, ringY = -100
    let animFrame

    const moveCursor = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const animateRing = () => {
      ringX += (pos.x - ringX) * 0.12
      ringY += (pos.y - ringY) * 0.12
      setRingPos({ x: ringX, y: ringY })
      animFrame = requestAnimationFrame(animateRing)
    }

    const onEnter = () => setIsHovering(true)
    const onLeave = () => setIsHovering(false)

    document.addEventListener('mousemove', moveCursor)
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    animFrame = requestAnimationFrame(animateRing)

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(animFrame)
    }
  }, [pos.x, pos.y])

  if (!isVisible) return null

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          left: pos.x,
          top: pos.y,
          width: isHovering ? '40px' : '12px',
          height: isHovering ? '40px' : '12px',
          opacity: isHovering ? 0.3 : 0.9,
        }}
      />
      <div
        className="cursor-ring"
        style={{
          left: ringPos.x,
          top: ringPos.y,
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
          opacity: isHovering ? 0.8 : 0.4,
        }}
      />
    </>
  )
}
