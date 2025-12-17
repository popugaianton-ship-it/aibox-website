"use client"

import { motion } from "framer-motion"
import { Database, MessageSquare, TrendingUp, FileText, Brain, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    icon: Database,
    title: "Работа с данными и аналитика",
    description: "Безопасная работа с корпоративными данными",
    features: [
      "Локальная LLM-платформа (on-prem/гибрид)",
      "NL-запросы к бизнес-данным",
      "ETL и очистка данных",
    ],
  },
  {
    icon: MessageSquare,
    title: "Клиентский сервис и продажи",
    description: "Автоматизация поддержки и увеличение конверсии",
    features: [
      "AI-ассистент для поддержки",
      "Анализ обратной связи",
      "Скоринг лидов и маршрутизация",
    ],
  },
  {
    icon: TrendingUp,
    title: "Операционная эффективность",
    description: "Оптимизация процессов и снижение затрат",
    features: [
      "Прогнозирование спроса",
      "Оптимизация запасов",
      "Мониторинг цен конкурентов",
    ],
  },
  {
    icon: FileText,
    title: "Обработка информации",
    description: "Автоматизация документооборота",
    features: [
      "Суммаризация почты",
      "Парсинг данных",
      "Анализ транскриптов встреч",
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function ProductsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Brain className="w-3 h-3 mr-1" />
            Готовые решения
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            Наши <span className="text-primary">продукты</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Конкретные решения для вашего бизнеса — не концепты, а рабочие инструменты
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {products.map((product, index) => {
            const Icon = product.icon
            return (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="group h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 bg-white/90 backdrop-blur">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20"
        >
          <div className="flex items-start gap-4">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold mb-2">Примеры готовых кейсов</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Система авто-квалификации звонков и рекомендаций для агентов</li>
                <li>• Автоматический парсер карточек товара и генератор описаний для маркетплейсов</li>
                <li>• Локальная LLM для внутренней базы знаний и безопасной работы с персональными данными</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
