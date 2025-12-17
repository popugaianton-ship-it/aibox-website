"use client"

import { motion } from "framer-motion"
import { Database, MessageSquare, TrendingUp, FileText, Brain, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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
    screenshot: "/screenshots/data-analytics.jpg",
  },
  {
    icon: MessageSquare,
    title: "Клиентский сервис и продажи",
    description: "Помогаем клиентам быстрее, закрываем больше сделок",
    details: "AI-помощник берёт на себя рутину: отвечает на вопросы, находит лучшие решения, подсказывает менеджерам.",
    features: [
      "Автоматические ответы клиентам 24/7",
      "Сортировка и приоритизация обращений",
      "Подсказки для менеджеров в реальном времени",
    ],
    screenshot: "/screenshots/customer-service.jpg",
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
    screenshot: "/screenshots/operations.jpg",
  },
  {
    icon: FileText,
    title: "Обработка информации",
    description: "Никакой возни с документами вручную",
    details: "AI читает, обрабатывает и структурирует документы. Вы получаете суть за секунды.",
    features: [
      "Краткие выжимки из писем и отчётов",
      "Извлечение данных из документов",
      "Анализ записей встреч и звонков",
    ],
    screenshot: "/screenshots/document-processing.jpg",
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
                  <Card className="group h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 bg-white/90 backdrop-blur overflow-hidden">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="text-base font-medium">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {product.details}
                    </p>
                    
                    <div className="relative w-full h-64 rounded-lg overflow-hidden border border-primary/20 bg-gradient-to-br from-slate-50 to-slate-100 shadow-inner">
                      <img 
                        src={product.screenshot} 
                        alt={`Скриншот интерфейса ${product.title}`}
                        className="w-full h-full object-contain p-4"
                      />
                    </div>

                    <ul className="space-y-2 pt-2">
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
          className="mt-12 p-8 rounded-3xl bg-white/80 backdrop-blur border-2 border-primary/30"
        >
          <div className="flex items-start gap-4">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold mb-3">Реальные кейсы</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border-l-2 border-primary">
                  <p className="text-sm font-medium text-foreground">Квалификация звонков для колл-центра</p>
                  <p className="text-sm text-muted-foreground mt-1">AI слушает звонок и сразу подсказывает агенту, как лучше ответить</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border-l-2 border-primary">
                  <p className="text-sm font-medium text-foreground">Описания товаров для маркетплейса</p>
                  <p className="text-sm text-muted-foreground mt-1">Система читает карточки и сама пишет SEO-тексты за секунды</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border-l-2 border-primary">
                  <p className="text-sm font-medium text-foreground">Внутренняя база знаний</p>
                  <p className="text-sm text-muted-foreground mt-1">Сотрудники задают вопросы AI вместо поиска в документах</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
