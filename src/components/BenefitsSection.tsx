"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Clock, TrendingUp, Users, Lock, Store, Phone, GraduationCap, Briefcase, ChevronRight, X, Sparkles } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const benefits = [
  {
    icon: Clock,
    title: "Экономия времени",
    description: "Сокращение ручной работы, перевод часов в реальную прибыль.",
    color: "bg-blue-500",
  },
  {
    icon: TrendingUp,
    title: "Рост качества",
    description: "Исключение человеческого фактора, стабильный и точный результат.",
    color: "bg-purple-500",
  },
  {
    icon: Users,
    title: "Снижение текучки",
    description: "Сотрудники занимаются творчеством, рутина — на плечах ИИ.",
    color: "bg-pink-500",
  },
  {
    icon: Lock,
    title: "Безопасность",
    description: "Данные под вашим полным контролем в закрытом контуре.",
    color: "bg-emerald-500",
  },
]

const niches = [
  { 
    id: "calls",
    icon: Phone, 
    text: "Колл-центры",
    case: {
      title: "Автоматизация созвонов",
      problem: "После встреч вручную формировались заметки и задачи, что отнимало до 20% времени сотрудников.",
      solution: "Интегрировали модуль транскрибирования и NLP-логику для извлечения задач напрямую в CRM/Jira.",
      payback: "Экономия сотен часов в месяц.",
    }
  },
  { 
    id: "marketplaces",
    icon: Store, 
    text: "Маркетплейсы",
    case: {
      title: "«Контент-завод»",
      problem: "Ручное создание сотен карточек товара требовало огромной команды контент-менеджеров.",
      solution: "Разработали pipeline генерации описаний и атрибутов через LLM с автоматической валидацией.",
      payback: "Окупаемость за 2 месяца.",
    }
  },
  { 
    id: "edtech",
    icon: GraduationCap, 
    text: "EdTech",
    case: {
      title: "Контроль качества",
      problem: "Отдел контроля не справлялся с объёмом звонков: проверки были фрагментарны и неточны.",
      solution: "Внедрили ИИ-скоринг 100% звонков с автоматическими дашбордами и алертингом.",
      payback: "3 месяца до полной окупаемости.",
    }
  },
  { 
    id: "b2b",
    icon: Briefcase, 
    text: "B2B-услуги",
    case: {
      title: "Оптимизация документооборота",
      problem: "Сотни часов в месяц уходили на механическую сверку данных в устаревшем ПО.",
      solution: "Внедрили ИИ-ассистентов для массовых операций без замены основного софта.",
      payback: "Окупаемость в первый месяц.",
    }
  },
]

export function BenefitsSection() {
  const [selectedNiche, setSelectedNiche] = useState<typeof niches[0] | null>(niches[0])

  return (
    <section id="why-it-works" className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
            <Sparkles className="w-3 h-3 text-secondary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Ценность</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            Почему выбирают <span className="text-primary">AiBox</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-[2.5rem] bg-card border border-divider hover:border-primary/50 transition-all duration-500"
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform",
                benefit.color,
                "bg-opacity-10"
              )}>
                <benefit.icon className={cn("w-6 h-6", benefit.color.replace('bg-', 'text-'))} />
              </div>
              <h3 className="text-xl font-black mb-3 tracking-tight group-hover:text-primary transition-colors">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-3xl md:text-4xl font-black tracking-tight">Кейсы в разных индустриях</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {niches.map((niche) => (
                <button
                  key={niche.id}
                  onClick={() => setSelectedNiche(niche)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-bold transition-all border",
                    selectedNiche?.id === niche.id
                      ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
                      : "bg-muted/50 text-muted-foreground border-divider hover:border-primary/50 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <niche.icon className="w-4 h-4" />
                    {niche.text}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {selectedNiche && (
              <motion.div
                key={selectedNiche.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto"
              >
                <div className="p-8 md:p-12 rounded-[3rem] bg-card border border-divider shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10 group-hover:bg-primary/10 transition-colors" />
                  
                  <div className="flex flex-col md:flex-row gap-12">
                    <div className="flex-grow space-y-8">
                      <div>
                        <div className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-4">Название кейса</div>
                        <h4 className="text-3xl font-black tracking-tight leading-tight">{selectedNiche.case.title}</h4>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Проблема</div>
                          <p className="text-foreground/80 leading-relaxed text-sm">{selectedNiche.case.problem}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Решение</div>
                          <p className="text-foreground/80 leading-relaxed text-sm">{selectedNiche.case.solution}</p>
                        </div>
                      </div>
                    </div>

                    <div className="md:w-64 flex-shrink-0">
                      <div className="h-full p-8 rounded-[2rem] bg-muted/50 border border-divider flex flex-col items-center justify-center text-center space-y-4">
                        <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Результат</div>
                        <div className="text-2xl font-black text-primary leading-tight">
                          {selectedNiche.case.payback}
                        </div>
                        <ChevronRight className="w-6 h-6 text-primary animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
