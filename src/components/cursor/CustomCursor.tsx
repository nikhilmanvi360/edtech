import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null)
    const [pos, setPos] = useState({ x: -100, y: -100 })
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        let raf: number
        let target = { x: -100, y: -100 }
        const current = { x: -100, y: -100 }

        const onMove = (e: MouseEvent) => {
            target = { x: e.clientX, y: e.clientY }
            if (!visible) setVisible(true)
        }

        const onLeave = () => setVisible(false)
        const onEnter = () => setVisible(true)

        const animate = () => {
            // Smooth easing towards target
            current.x += (target.x - current.x) * 0.12
            current.y += (target.y - current.y) * 0.12
            setPos({ x: current.x, y: current.y })
            raf = requestAnimationFrame(animate)
        }

        document.addEventListener('mousemove', onMove)
        document.addEventListener('mouseleave', onLeave)
        document.addEventListener('mouseenter', onEnter)
        raf = requestAnimationFrame(animate)

        return () => {
            document.removeEventListener('mousemove', onMove)
            document.removeEventListener('mouseleave', onLeave)
            document.removeEventListener('mouseenter', onEnter)
            cancelAnimationFrame(raf)
        }
    }, [visible])

    return (
        <div
            ref={cursorRef}
            style={{
                position: 'fixed',
                left: pos.x,
                top: pos.y,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
                zIndex: 9999,
                opacity: visible ? 1 : 0,
                transition: 'opacity 200ms ease-out',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#8B5CF6',
                    color: '#ffffff',
                    borderRadius: '100px',
                    padding: '6px 14px 6px 10px',
                    fontSize: '12px',
                    fontWeight: 500,
                    fontFamily: 'var(--font-sans)',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 20px rgba(139, 92, 246, 0.35)',
                    userSelect: 'none',
                }}
            >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Nikhil
            </div>
        </div>
    )
}
