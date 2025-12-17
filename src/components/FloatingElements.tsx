"use client"

import { motion } from "framer-motion"
import { Brain, Zap, TrendingUp, Target, Database, BarChart3 } from "lucide-react"

const icons = [Brain, Zap, TrendingUp, Target, Database, BarChart3]

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {icons.map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 40 - 20, 0],
            y: [0, Math.random() * 40 - 20, 0],
            rotate: [0, Math.random() * 20 - 10, 0],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        >
          <Icon size={Math.random() * 60 + 40} strokeWidth={0.5} />
        </motion.div>
      ))}
    </div>
  )
}
