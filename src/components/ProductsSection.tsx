"use client"

import { motion } from "framer-motion"
import { Database, MessageSquare, TrendingUp, FileText, Brain, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const products = [
  {
    icon: Database,
    title: "Работа с данными и аналитика",
    description: "Разбираем ваши данные так, чтобы было понятно",
    details: "Превращаем груды данных в понятную картину. Задаёте вопрос простым языком — получаете ответ.",
    features: [
      "Вопросы к данным на обычном языке",
      "Безопасное хранение внутри компании",
      "Чистка и подготовка данных",
    ],
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/photo_2025-12-20_17-31-45-2-1766243998824.jpg?width=1200&height=1200&resize=contain",
  },
  {
    icon: TrendingUp,
    title: "Операционная эффективность",
    description: "Меньше ручной работы — больше результата",
    details: "Система прогнозирует спрос, оптимизирует склад, следит за конкурентами — вам остаётся только принять решение.",
    features: [
      "Прогноз продаж на основе истории",
      "Умное управление запасами",
      "Мониторинг цен конкурентов",
    ],
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/photo_2025-12-20_17-31-45-3-1766243998825.jpg?width=1200&height=1200&resize=contain",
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
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ProductsSection() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Brain className="w-3 h-3 mr-1" />
            Готовые решения
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4">
            Наши <span className="text-primary">продукты</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Конкретные решения для вашего бизнеса — не концепты, а рабочие инструменты
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-32"
        >
          {products.map((product, index) => {
            const Icon = product.icon
            const isEven = index % 2 === 0
            
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="flex-1 space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-3xl font-black tracking-tight">{product.title}</h3>
                  <p className="text-xl text-foreground font-medium leading-snug">
                    {product.description}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.details}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {product.image && (
                  <div className="flex-1 w-full">
                    <div className="relative group">
                      <div className="absolute -inset-4 bg-primary/20 rounded-[2.5rem] blur-2xl group-hover:bg-primary/30 transition-colors duration-500" />
                      <div className="relative rounded-[2rem] overflow-hidden border-2 border-primary/20 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                        <Image 
                          src={product.image}
                          alt={product.title}
                          width={800}
                          height={600}
                          className="w-full h-auto"
                        />
                      </div>
                    </div>
                  </div>
                )}
                
                {!product.image && (
                  <div className="flex-1 w-full bg-muted/30 rounded-[2rem] border-2 border-dashed border-primary/20 flex items-center justify-center min-h-[300px]">
                    <Icon className="w-20 h-20 text-primary/20" />
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
