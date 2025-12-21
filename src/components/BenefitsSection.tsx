"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Clock, TrendingUp, Users, Lock, Store, Phone, Warehouse, GraduationCap, Briefcase, ChevronRight, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const benefits = [
  {
    icon: Clock,
    title: "Экономия времени",
    description: "Сокращение ручной работы, перевод часов в деньги",
  },
  {
    icon: TrendingUp,
    title: "Рост качества",
    description: "Исключение человеческого фактора, стабильный результат",
  },
  {
    icon: Users,
    title: "Снижение текучки",
    description: "Сотрудники занимаются целевой работой, рутина — автоматом",
  },
  {
    icon: Lock,
    title: "Безопасность",
    description: "Данные остаются у вас, мы настраиваем доступ и валидацию",
  },
]

const niches = [
  { 
    id: "calls",
    icon: Phone, 
    text: "Колл-центры и отделы продаж",
    case: {
      title: "Кейс — Автоматизация рабочих созвонов (ИИ-стартап)",
      problem: "После рабочих созвонов вручную формировались заметки и задачи в системе управления проектами, что отнимало значимое время сотрудников высокой квалификации и приводило к потере контекста.",
      request: "Попросили автоматизировать создание саммари и постановку задач в Jira по результатам встреч.",
      solution: "Интегрировали модуль записи и транскрибирования созвонов, настроили NLP-логику для извлечения ключевых решений и задач, реализовали автоматическое создание задач в Jira с мэппингом по полям: ответственному, дедлайну и приоритету. Добавили ручной этап валидации перед финальным созданием задач.",
      payback: "Точное количественное измерение экономии затруднено; по экспертной оценке эффект заметен сразу после релиза.",
      result: "По экспертной оценке экономия составляет несколько десятков часов труда высококвалифицированных сотрудников в месяц; качество трекинга задач и скорость реакции улучшились. Благодарим за технически аккуратную интеграцию и практическую выгоду — решение быстро вошло в рабочие процессы без перегрузки команды."
    }
  },
  { id: "logistics", icon: Warehouse, text: "Склады и логистика" },
  { 
    id: "marketplaces",
    icon: Store, 
    text: "Продавцы на маркетплейсах",
    case: {
      title: "Кейс — «Контент-завод» для маркетплейса",
      problem: "Ручное создание карточек товара требовало больших временных ресурсов: несколько сотен SKU создавались и правились вручную командой из нескольких сотрудников.",
      request: "Попросили автоматизировать генерацию карточек и контента для большого каталога одежды, сохранив качество заголовков, описаний и атрибутов.",
      solution: "Разработали pipeline: парсинг входных данных → генерация описаний и заголовков через LLM → автоматическое формирование изображений/атрибутов и валидация на соответствие правилам маркетплейса. Внедрили интерфейс контроля и одобрения контента одним человеком.",
      payback: "Окупаемость достигнута в течение 2 месяцев.",
      result: "Один сотрудник стал поддерживать процесс, который ранее выполняла команда из 5 человек; скорость вывода карточек выросла, частота ошибок снизилась. Благодарим за аккуратную интеграцию — решение сразу стало рабочим инструментом, а не экспериментом."
    }
  },
  { 
    id: "edtech",
    icon: GraduationCap, 
    text: "EdTech",
    case: {
      title: "Кейс — Автоматизация контроля качества (Skillbox)",
      problem: "Отдел контроля качества не справлялся с объёмом транскриптов и оценок: ручные проверки были фрагментарны, отчётность — неоперативна, а затраты оставались высокими.",
      request: "Обратились with задачей построить сквозную систему контроля качества с прозрачной отчётностью по отделам, направлениям и каждому сотруднику.",
      solution: "Внедрили автоматизированные дашборды, интегрировали трансскрибирование и скоринг звонков, настроили правила алертинга и периодической валидации качества. Реализовали экспорт отчетов и систему распределения задач.",
      payback: "6 месяцев с начала проекта; 3 месяца с момента полноценного релиза.",
      result: "Оперативность контроля и прозрачность метрик выросли, административные и операционные расходы отдела сокращены до уровня, сопоставимого с оплатой абонентского обслуживания сервиса. Благодарим за системный подход."
    }
  },
  { 
    id: "b2b",
    icon: Briefcase, 
    text: "B2B-услуги с большим потоком запросов",
    case: {
      title: "Кейс — Автоматизация на старом софте (Охрана труда)",
      problem: "На устаревшем ПО большая часть процессов выполнялась вручную: сверки, отчётность и рутинные операции отнимали сотни человекочасов в месяц.",
      request: "Обратились с запросом минимизировать ручной ввод при сохранении текущей логики работы и требований к учёту.",
      solution: "Провели аудит, разработали сценарии автоматизации (макросы, скрипты, оркестрация), внедрили решение для массовых операций без замены софта. Обучили команду.",
      payback: "Окупаемость в первый месяц с момента релиза.",
      result: "Снижение трудозатрат составило сотни часов в месяц; сотрудники получили возможность концентрироваться на анализе, а не на механической обработке данных."
    }
  },
]

export function BenefitsSection() {
  const [selectedNiche, setSelectedNiche] = useState<typeof niches[0] | null>(null)

  return (
    <section className="relative py-10 md:py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4">
            Почему это <span className="text-primary">работает</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            На уровне бизнеса — измеримые результаты
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl bg-white/90 border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h3 className="text-3xl font-black mb-8 text-center">
            Ниши, где <span className="text-primary">быстро виден эффект</span>
          </h3>
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {niches.map((niche, index) => {
              const Icon = niche.icon
              const isSelected = selectedNiche?.id === niche.id
              return (
                <motion.div
                  key={niche.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Badge
                    variant="outline"
                    onClick={() => niche.case && setSelectedNiche(isSelected ? null : niche)}
                    className={`px-4 py-3 text-sm border-2 transition-all group flex items-center gap-2 ${
                      niche.case 
                        ? "cursor-pointer hover:bg-primary/10" 
                        : "cursor-default opacity-60"
                    } ${
                      isSelected 
                        ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90" 
                        : "border-primary/30 hover:border-primary/50"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? "text-primary-foreground" : "text-primary"}`} />
                    {niche.text}
                    {niche.case && !isSelected && (
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                    {isSelected && (
                      <X className="w-3 h-3 ml-1" />
                    )}
                  </Badge>
                </motion.div>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            {selectedNiche?.case && (
              <motion.div
                key={selectedNiche.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-white/90 border-2 border-primary/20 shadow-2xl shadow-primary/5 relative">
                  <button 
                    onClick={() => setSelectedNiche(null)}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-primary/10 transition-colors"
                  >
                    <X className="w-5 h-5 text-muted-foreground" />
                  </button>
                  
                  <div className="mb-6">
                    <Badge className="mb-2 bg-primary/10 text-primary border-none hover:bg-primary/10">Кейс</Badge>
                    <h4 className="text-2xl md:text-3xl font-black text-primary leading-tight">
                      {selectedNiche.case.title}
                    </h4>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h5 className="font-bold text-primary mb-1 uppercase text-xs tracking-wider">Проблема:</h5>
                        <p className="text-foreground leading-relaxed">{selectedNiche.case.problem}</p>
                      </div>
                      <div>
                        <h5 className="font-bold text-primary mb-1 uppercase text-xs tracking-wider">Обращение:</h5>
                        <p className="text-foreground leading-relaxed">{selectedNiche.case.request}</p>
                      </div>
                      <div className="p-5 bg-primary/5 rounded-2xl border border-primary/10">
                        <h5 className="font-bold text-primary mb-1 uppercase text-xs tracking-wider">Срок окупаемости:</h5>
                        <p className="font-bold text-xl text-primary">{selectedNiche.case.payback}</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h5 className="font-bold text-primary mb-1 uppercase text-xs tracking-wider">Решение:</h5>
                        <p className="text-foreground leading-relaxed">{selectedNiche.case.solution}</p>
                      </div>
                      <div>
                        <h5 className="font-bold text-primary mb-1 uppercase text-xs tracking-wider">Итог:</h5>
                        <p className="text-muted-foreground italic leading-relaxed">{selectedNiche.case.result}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
