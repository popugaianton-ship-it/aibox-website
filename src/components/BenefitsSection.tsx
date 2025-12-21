"use client"

import { motion } from "framer-motion"
import { Clock, TrendingUp, Users, Lock, Store, Phone, Warehouse, GraduationCap, Briefcase, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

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
  { icon: Warehouse, text: "Склады и логистика" },
  { 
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
    icon: GraduationCap, 
    text: "EdTech",
    case: {
      title: "Кейс — Автоматизация контроля качества (Skillbox)",
      problem: "Отдел контроля качества не справлялся с объёмом транскриптов и оценок: ручные проверки были фрагментарны, отчётность — неоперативна, а затраты оставались высокими.",
      request: "Обратились с задачей построить сквозную систему контроля качества с прозрачной отчётностью по отделам, направлениям и каждому сотруднику.",
      solution: "Внедрили автоматизированные дашборды, интегрировали трансскрибирование и скоринг звонков, настроили правила алертинга и периодической валидации качества. Реализовали экспорт отчетов и систему распределения задач.",
      payback: "6 месяцев с начала проекта; 3 месяца с момента полноценного релиза.",
      result: "Оперативность контроля и прозрачность метрик выросли, административные и операционные расходы отдела сокращены до уровня, сопоставимого с оплатой абонентского обслуживания сервиса. Благодарим за системный подход."
    }
  },
  { 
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
          <div className="flex flex-wrap gap-4 justify-center">
            {niches.map((niche, index) => {
              const Icon = niche.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  {niche.case ? (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Badge
                          variant="outline"
                          className="px-4 py-3 text-sm border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all cursor-pointer group"
                        >
                          <Icon className="w-4 h-4 mr-2 text-primary" />
                          {niche.text}
                          <ExternalLink className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Badge>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black text-primary">
                            {niche.case.title}
                          </DialogTitle>
                          <DialogDescription className="text-base text-foreground mt-4">
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-bold text-primary mb-1">Проблема:</h4>
                                <p>{niche.case.problem}</p>
                              </div>
                              <div>
                                <h4 className="font-bold text-primary mb-1">Обращение:</h4>
                                <p>{niche.case.request}</p>
                              </div>
                              <div>
                                <h4 className="font-bold text-primary mb-1">Решение:</h4>
                                <p>{niche.case.solution}</p>
                              </div>
                              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                                <h4 className="font-bold text-primary mb-1">Срок окупаемости:</h4>
                                <p className="font-medium text-lg">{niche.case.payback}</p>
                              </div>
                              <div>
                                <h4 className="font-bold text-primary mb-1">Итог:</h4>
                                <p className="italic text-muted-foreground">{niche.case.result}</p>
                              </div>
                            </div>
                          </DialogDescription>
                        </DialogHeader>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Badge
                      variant="outline"
                      className="px-4 py-3 text-sm border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all cursor-default"
                    >
                      <Icon className="w-4 h-4 mr-2 text-primary" />
                      {niche.text}
                    </Badge>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
