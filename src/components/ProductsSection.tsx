"use client"

import { motion } from "framer-motion"
import { MessageSquare, TrendingUp, FileText, Brain, Shield, ChevronRight } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const products = [
  {
    icon: TrendingUp,
    title: "Операционная эффективность",
    description: "Меньше ручной работы — больше результата",
    details: "Система прогнозирует спрос, оптимизирует склад, следит за конкурентами — вам остаётся только принять решение.",
    features: [
      "Прогноз продаж на основе истории",
      "Умное управление запасами",
      "Мониториринг цен конкурентов",
    ],
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/photo_2025-12-20_17-31-45-3-1766243998825.jpg?width=1200&height=1200&resize=contain",
    color: "bg-blue-500",
  },
  {
    icon: MessageSquare,
    title: "Клиентский сервис и продажи",
    description: "Помогаем клиентам быстрее и качественнее закрывать сделки",
    details: "AI-помощник берёт на себя рутину: отвечает на вопросы, находит лучшие решения, подсказывает менеджерам.",
    features: [
      "Автоматические ответы клиентам 24/7",
      "Сортировка и приоритизация обращений",
      "Подсказки для менеджеров в реальном времени",
    ],
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/ChatGPT-Image-21-.-2025-.-17_18_44-1766350492066.png?width=8000&height=8000&resize=contain",
    color: "bg-purple-500",
  },
  {
    icon: FileText,
    title: "Эффективность в рабочих процессах",
    description: "AI анализирует, структурирует и автоматизирует информацию",
    details: "Освобождаем сотрудников от рутины. AI берёт на себя мониторинг коммуникаций и фиксацию договорённостей.",
    features: [
      "Анализ почты, алёрты по ключевым словам",
      "Запись, анализ и саммари встреч",
      "Автоматизация постановки задач по итогам созвонов",
    ],
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/Gemini_Generated_Image_iv0rtyiv0rtyiv0r-1766328372392.png?width=8000&height=8000&resize=contain",
    color: "bg-pink-500",
  },
  {
    icon: Shield,
    title: "Отдел контроля качества",
    description: "АИ анализирует звонки и строит дашборды",
    details: "Помогает полностью или практически полностью автоматизировать работу отдела контроля качества. Транскрибация + чек-листы + оценка менеджера + отчётность.",
    features: [
      "Транскрибация + чек-листы",
      "Автоматическая оценка менеджеров",
      "Отчёт болей пользователей",
    ],
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/photo_2025-12-20_17-31-45-2-1766243998824.jpg?width=1200&height=1200&resize=contain",
    color: "bg-cyan-500",
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-24 px-6 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-24 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 rounded-full bg-muted border border-border text-xs font-black tracking-widest text-primary uppercase"
          >
            Наши продукты
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter"
          >
            Готовые <span className="text-primary">ИИ-инструменты</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            Мы создали базу решений, которые внедряются за считанные дни и приносят результат с первой недели.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full bg-card hover:bg-muted/30 border border-divider rounded-[2.5rem] p-8 transition-all duration-500 overflow-hidden flex flex-col">
                {/* Background glow on hover */}
                <div className={cn(
                  "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-500",
                  product.color
                )} />

                <div className="flex items-start justify-between mb-8">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110",
                    product.color,
                    "bg-opacity-10"
                  )}>
                    <product.icon className={cn("w-7 h-7", product.color.replace('bg-', 'text-'))} />
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>

                <div className="space-y-4 flex-grow">
                  <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.details}
                  </p>
                  
                  <div className="pt-6 space-y-3">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm font-semibold text-foreground/80">
                        <div className={cn("w-1.5 h-1.5 rounded-full", product.color)} />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {product.image && (
                  <div className="mt-10 relative rounded-2xl overflow-hidden border border-divider shadow-inner group-hover:border-primary/20 transition-colors">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    />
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
