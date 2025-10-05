// pages/index.tsx
import { useEffect, useRef, useState } from 'react'

interface Bubble {
  id: number
  size: number
  left: number
  delay: number
}

export default function Home() {
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [poppedIds, setPoppedIds] = useState<number[]>([])
  const [score, setScore] = useState(0)

  const popSoundRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const bubbleCount = 20
    const newBubbles = Array.from({ length: bubbleCount }, (_, i) => ({
      id: i,
      size: Math.random() * 40 + 20,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setBubbles(newBubbles)

    // Load the pop sound
    popSoundRef.current = new Audio('/pop.mp3')
  }, [])

  const handlePop = (id: number) => {
    const bubble = document.getElementById(`bubble-${id}`)
    if (bubble) {
      bubble.classList.add('pop')
    }

    // Play sound
    popSoundRef.current?.play()

    // Update score and remove bubble
    setTimeout(() => {
      setPoppedIds((prev) => [...prev, id])
      setScore((prev) => prev + 1)
    }, 300)
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Score Counter */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          color: 'white',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          textShadow: '1px 1px 4px rgba(0,0,0,0.5)',
          zIndex: 10,
        }}
      >
        Score: {score}
      </div>

      {/* Heading */}
      <h1>🎈 Bubble Popper Game 🎉</h1>

      {/* Bubbles */}
      {bubbles
        .filter((bubble) => !poppedIds.includes(bubble.id))
        .map((bubble) => (
          <div
            key={bubble.id}
            id={`bubble-${bubble.id}`}
            className="bubble"
            onClick={() => handlePop(bubble.id)}
            style={{
              width: bubble.size,
              height: bubble.size,
              left: `${bubble.left}%`,
              animationDelay: `${bubble.delay}s`,
            }}
          />
        ))}
    </div>
  )
}


