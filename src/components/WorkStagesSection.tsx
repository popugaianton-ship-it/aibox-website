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
              {/* Path 1-2 (Curve Down) */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                d="M 140,32 Q 200,90 260,32"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="8 6"
                className="text-primary/20"
                markerEnd="url(#arrowhead)"
              />
              {/* Path 2-3 (Curve Up) */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.7 }}
                d="M 340,32 Q 400,0 460,32"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="8 6"
                className="text-primary/20"
                markerEnd="url(#arrowhead)"
              />
              {/* Path 3-4 (Curve Down) */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.9 }}
                d="M 540,32 Q 600,90 660,32"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="8 6"
                className="text-primary/20"
                markerEnd="url(#arrowhead)"
              />
              {/* Path 4-5 (Curve Up) */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 1.1 }}
                d="M 740,32 Q 800,0 860,32"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="8 6"
                className="text-primary/20"
                markerEnd="url(#arrowhead)"
              />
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
                className="relative z-10 flex flex-col items-center text-center group"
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

