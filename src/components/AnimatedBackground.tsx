"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

type Particle = {
  id: number
  x: number
  y: number
  size: number
  duration: number
  driftX: number
  driftY: number
}

export function AnimatedBackground() {
  const [particles, setParticles] = useState<Particle[]>([])

    useEffect(() => {
      const isMobile = window.innerWidth < 768
      const count = isMobile ? 10 : 20
      const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 80 + 20,
        duration: Math.random() * 20 + 15,
        driftX: Math.random() * 100 - 50,
        driftY: Math.random() * 100 - 50,
      }))

      setParticles(newParticles)
    }, [])

    return (
      <div
        aria-hidden
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />

        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full blur-3xl"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              background:
                "radial-gradient(circle, oklch(0.78 0.15 85 / 0.22) 0%, transparent 70%)",
              willChange: "transform, opacity",
            }}
          animate={{
            x: [0, particle.driftX, 0],
            y: [0, particle.driftY, 0],
            scale: [1, 1.2, 1],
            opacity: [0.25, 0.55, 0.25],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.06),transparent_55%)]" />
    </div>
  )
}
