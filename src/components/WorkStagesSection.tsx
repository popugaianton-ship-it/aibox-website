"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageSquare, Search, Lightbulb, Rocket, LifeBuoy, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const stages = [
  {
    icon: MessageSquare,
    title: "Короткое интервью",
    duration: "1 день",
    description: "Первичный звонок для понимания ваших задач, текущих болей и желаемых результатов. Нам важно услышать, что именно мешает вашему бизнесу расти.",
  },
  {
    icon: Search,
    title: "Выявление проблемы",
    duration: "3 дня",
    description: "Проводим аудит текущих процессов, находим узкие места и точки роста. Формируем список задач, которые принесут максимальный эффект при автоматизации.",
  },
  {
    icon: Lightbulb,
    title: "Формирование решения",
    duration: "7 дней",
    description: "Подбираем стек технологий (LLM, N8n, кастомная разработка) и проектируем архитектуру. Вы получаете четкий план реализации с оценкой сроков и бюджета.",
  },
  {
    icon: Rocket,
    title: "Интеграция",
    duration: "7 дней",
    description: "Разрабатываем и внедряем решение в вашу инфраструктуру. Настраиваем API, workflow-оркестрацию и обеспечиваем бесшовную работу всех компонентов.",
  },
  {
    icon: LifeBuoy,
    title: "Поддержка",
    duration: "∞",
    description: "Обучаем команду работе с новыми инструментами, осуществляем техническое сопровождение и помогаем масштабировать решение по мере роста бизнеса.",
  },
]

export function WorkStagesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const paths = [
    { d: "M 140,32 Q 200,90 260,32", index: 0 },
    { d: "M 340,32 Q 400,0 460,32", index: 1 },
    { d: "M 540,32 Q 600,90 660,32", index: 2 },
    { d: "M 740,32 Q 800,0 860,32", index: 3 },
  ]

  return (
    <section id="how-it-works" className="relative py-10 md:py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6">
            Как мы <span className="text-primary">работаем</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Прозрачный процесс от первого знакомства до готового результата
          </p>
        </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {/* Desktop Wavy Timeline */}
            <div className="hidden md:block absolute top-0 left-0 w-full h-32 -z-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 1000 128" preserveAspectRatio="none">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <path d="M0,0 L10,3.5 L0,7" fill="currentColor" className="text-primary/60" />
                  </marker>
                </defs>
                {paths.map((path, i) => (
                  <g key={i}>
                    {/* Background Path */}
                    <motion.path
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                      d={path.d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="8 6"
                      className="text-primary/20"
                      markerEnd="url(#arrowhead)"
                    />
                    {/* Animated "Whoosh" Path */}
                    <AnimatePresence>
                      {(hoveredIndex === path.index || hoveredIndex === path.index + 1) && (
                        <motion.path
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ 
                            pathLength: { duration: 0.8, ease: "easeInOut" },
                            opacity: { duration: 0.2 }
                          }}
                          d={path.d}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="text-primary"
                        />
                      )}
                    </AnimatePresence>
                    {/* Moving Dot */}
                    <AnimatePresence>
                      {(hoveredIndex === path.index || hoveredIndex === path.index + 1) && (
                        <motion.circle
                          r="4"
                          fill="currentColor"
                          className="text-primary shadow-lg shadow-primary"
                          style={{
                            offsetPath: `path("${path.d}")`,
                            offsetDistance: "var(--path-offset, 0%)",
                          } as any}
                          initial={{ "--path-offset": "0%" } as any}
                          animate={{ "--path-offset": "100%" } as any}
                          exit={{ opacity: 0 }}
                          transition={{ 
                            duration: 0.8, 
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatDelay: 0.5
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </g>
                ))}
              </svg>
            </div>
            
            {stages.map((stage, index) => {
              const Icon = stage.icon
              const isExpanded = expandedIndex === index
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative z-10 flex flex-col items-center text-center group cursor-default"
                >

                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-primary/20 flex items-center justify-center mb-6 group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300 relative bg-white">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                
                <div className="mb-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-bold border border-primary/10">
                  {stage.duration}
                </div>

                <h3 className="text-xl font-bold mb-3 px-2 leading-tight min-h-[3.5rem] flex items-center justify-center">{stage.title}</h3>
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="mb-3 text-primary hover:text-primary hover:bg-primary/10"
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                >
                  {isExpanded ? "Скрыть" : "Подробнее"}
                  {isExpanded ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
                </Button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="text-sm text-muted-foreground leading-relaxed overflow-hidden"
                    >
                      {stage.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

