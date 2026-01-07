"use client"

import { motion } from "framer-motion"
import { MessageSquare, Search, Lightbulb, Rocket, LifeBuoy, ArrowRight } from "lucide-react"

const stages = [
  {
    icon: MessageSquare,
    title: "Интервью",
    duration: "1 день",
    description: "Первичный звонок для понимания ваших задач, текущих болей и желаемых результатов.",
  },
  {
    icon: Search,
    title: "Аудит",
    duration: "3 дня",
    description: "Проводим аудит текущих процессов, находим узкие места и точки роста для ИИ.",
  },
  {
    icon: Lightbulb,
    title: "Решение",
    duration: "7 дней",
    description: "Подбираем стек технологий и проектируем архитектуру будущего решения.",
  },
  {
    icon: Rocket,
    title: "Внедрение",
    duration: "7 дней",
    description: "Разрабатываем и внедряем решение в вашу инфраструктуру. Настраиваем API.",
  },
  {
    icon: LifeBuoy,
    title: "Поддержка",
    duration: "∞",
    description: "Обучаем команду и осуществляем техническое сопровождение системы.",
  },
]

export function WorkStagesSection() {
  return (
    <section id="how-it-works" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            Прозрачный <span className="text-primary">процесс</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            От первого знакомства до готового результата — мы работаем быстро и на результат.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stages.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="h-full p-6 rounded-3xl bg-card border border-divider hover:border-primary/50 transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <stage.icon className="w-6 h-6 text-primary" />
                </div>
                
                <div className="absolute top-4 right-4 text-4xl font-black text-divider/20 group-hover:text-primary/10 transition-colors pointer-events-none">
                  {index + 1}
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-black tracking-tight">{stage.title}</h3>
                  <div className="inline-block px-2 py-0.5 rounded-full bg-muted text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    {stage.duration}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {stage.description}
                  </p>
                </div>
                
                {index < stages.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 translate-x-1/2 -translate-y-1/2 z-20">
                    <ArrowRight className="w-4 h-4 text-divider" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
