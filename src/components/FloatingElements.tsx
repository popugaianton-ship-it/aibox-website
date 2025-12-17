"use client"

import { motion } from "framer-motion"
import { Brain, Zap, TrendingUp, Target, Database, BarChart3 } from "lucide-react"
import { useEffect, useState } from "react"

const icons = [Brain, Zap, TrendingUp, Target, Database, BarChart3]

type FloatingIcon = {
  id: number
  iconIndex: number
  left: number
  top: number
  size: number
  driftX: number
  driftY: number
  rotate: number
  duration: number
  delay: number
}

export function FloatingElements() {
  const [items, setItems] = useState<FloatingIcon[]>([])

    useEffect(() => {
      const isMobile = window.innerWidth < 768
      const count = isMobile ? 3 : icons.length
      const nextItems: FloatingIcon[] = Array.from({ length: count }, (_, i) => ({
        id: i,
        iconIndex: i % icons.length,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: isMobile ? Math.random() * 20 + 32 : Math.random() * 40 + 48,
        driftX: Math.random() * 50 - 25,
        driftY: Math.random() * 50 - 25,
        rotate: Math.random() * 24 - 12,
        duration: Math.random() * 15 + 12,
        delay: Math.random() * 3,
      }))

      setItems(nextItems)
    }, [])

    return (
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {items.map((item) => {
          const Icon = icons[item.iconIndex]!

          return (
            <motion.div
              key={item.id}
              className="absolute text-secondary/10"
              style={{
                left: `${item.left}%`,
                top: `${item.top}%`,
                willChange: "transform, rotate",
              }}
              animate={{
                x: [0, item.driftX, 0],
                y: [0, item.driftY, 0],
                rotate: [0, item.rotate, 0],
              }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <Icon size={item.size} strokeWidth={0.5} />
          </motion.div>
        )
      })}
    </div>
  )
}
