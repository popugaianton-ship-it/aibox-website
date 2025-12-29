"use client"

import { motion } from "framer-motion"
import { MessageSquare, Search, Lightbulb, Rocket, LifeBuoy, Clock } from "lucide-react"

const stages = [
  {
    icon: MessageSquare,
    title: "Короткое интервью",
    description: "Первичный звонок для понимания ваших задач, текущих болей и желаемых результатов. Нам важно услышать, что именно мешает вашему бизнесу расти.",
  },
  {
    icon: Search,
    title: "Выявление проблемы",
    description: "Проводим аудит текущих процессов, находим узкие места и точки роста. Формируем список задач, которые принесут максимальный эффект при автоматизации.",
  },
  {
    icon: Lightbulb,
    title: "Формирование решения",
    description: "Подбираем стек технологий (LLM, N8n, кастомная разработка) и проектируем архитектуру. Вы получаете четкий план реализации с оценкой сроков и бюджета.",
  },
  {
    icon: Rocket,
    title: "Интеграция",
    description: "Разрабатываем и внедряем решение в вашу инфраструктуру. Настраиваем API, workflow-оркестрацию и обеспечиваем бесшовную работу всех компонентов.",
  },
  {
    icon: LifeBuoy,
    title: "Поддержка",
    description: "Обучаем команду работе с новыми инструментами, осуществляем техническое сопровождение и помогаем масштабировать решение по мере роста бизнеса.",
  },
]

export function WorkStagesSection() {
  return (
    <section className="relative py-10 md:py-24 px-6 overflow-hidden">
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
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/10 -translate-y-12 z-0" />
          
          {stages.map((stage, index) => {
            const Icon = stage.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-primary/20 flex items-center justify-center mb-6 group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 px-2 leading-tight">{stage.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {stage.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 p-6 md:p-8 rounded-3xl bg-primary/5 border-2 border-primary/10 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left"
        >
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h4 className="text-xl font-bold mb-1">Срок реализации</h4>
            <p className="text-muted-foreground">
              Работа от <span className="font-bold text-foreground">2 недель до нескольких месяцев</span> в зависимости от сложности разработки.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
