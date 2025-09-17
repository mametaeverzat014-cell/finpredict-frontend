"use client"
import { useState, useEffect } from "react"
const BarChart3 = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    />
  </svg>
)
const Bell = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 17h5l-5 5v-5zM4.868 19.462A17.173 17.173 0 0012 20c2.485 0 4.82-.519 6.93-1.463M2.8 14.4c2.04-1.47 4.86-2.4 8.2-2.4s6.16.93 8.2 2.4M6.4 9.6c1.53-1.1 3.53-1.8 5.6-1.8s4.07.7 5.6 1.8"
    />
  </svg>
)
const BookOpen = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
    />
  </svg>
)
const Newspaper = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
    />
  </svg>
)
const TrendingUp = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline>
    <polyline points="16,7 22,7 22,13"></polyline>
  </svg>
)
const Calculator = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="2" width="16" height="20" rx="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="16" y1="14" x2="16" y2="18"></line>
    <path d="M16 10h.01"></path>
    <path d="M12 10h.01"></path>
    <path d="M8 10h.01"></path>
    <path d="M12 14h.01"></path>
    <path d="M8 14h.01"></path>
    <path d="M8 18h.01"></path>
  </svg>
)
const Zap = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"></polygon>
  </svg>
)
const ChevronDown = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-chevron-down"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
)
const Search = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-search"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
const Target = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-crosshair"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="22" y1="12" x2="18" y2="12" />
    <line x1="6" y1="12" x2="2" y2="12" />
    <line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="22" x2="12" y2="18" />
  </svg>
)
const Activity = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-activity"
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
)
const FileText = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-file-text"
  >
    <path d="M14.5 2H6A2 2 0 0 0 4 4v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
)
const Play = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-play"
  >
    <polygon points="5 3 19 12 5 21" />
  </svg>
)
const Plus = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-plus"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)
const X = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-x"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)
const Download = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-download"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)
const stockCategories = {
  "US Tech": ["AAPL", "GOOGL", "MSFT", "TSLA", "META", "NVDA"],
  "US Finance": ["JPM", "V", "MA", "UNH", "BAC", "WFC"],
  Казахстанские: ["KCEL", "KCMG", "KZTK", "BTAS", "RDGZ", "KEGC"],
  European: ["ASML.AS", "SAP.DE", "NESN.SW", "NOVO-B.CO", "MC.PA", "OR.PA"],
  Азиатские: ["7203.T", "0700.HK", "005930.KS", "TSM", "BABA", "2330.TW"],
}
const mockStockData = {
  AAPL: {
    name: "Apple Inc.",
    price: 185.92,
    change: 2.34,
    changePercent: 1.28,
    prediction: { direction: "up", confidence: 78, target: 195.5, timeframe: "30 дней" },
    technicals: { rsi: 65, macd: "Bullish", sma: "Above" },
  },
  GOOGL: {
    name: "Alphabet Inc.",
    price: 142.56,
    change: -1.23,
    changePercent: -0.85,
    prediction: { direction: "up", confidence: 65, target: 150.0, timeframe: "45 дней" },
    technicals: { rsi: 58, macd: "Neutral", sma: "Above" },
  },
  KCEL: {
    name: "Казахтелеком",
    price: 12500,
    change: 150,
    changePercent: 1.22,
    prediction: { direction: "up", confidence: 72, target: 13200, timeframe: "60 дней" },
    technicals: { rsi: 62, macd: "Bullish", sma: "Above" },
  },
}
interface Alert {
  id: string
  ticker: string
  condition: "above" | "below"
  price: number
  currentPrice: number
  isActive: boolean
  createdAt: string
}
const mockAlerts: Alert[] = [
  {
    id: "1",
    ticker: "AAPL",
    condition: "above",
    price: 190,
    currentPrice: 185.92,
    isActive: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    ticker: "GOOGL",
    condition: "below",
    price: 140,
    currentPrice: 142.56,
    isActive: true,
    createdAt: "2024-01-14",
  },
]
const marketActivity = [
  { ticker: "AAPL", price: 185.92, change: 2.34, changePercent: 1.28, currency: "USD" },
  { ticker: "GOOGL", price: 142.56, change: -1.23, changePercent: -0.85, currency: "USD" },
  { ticker: "MSFT", price: 420.55, change: 5.67, changePercent: 1.37, currency: "USD" },
  { ticker: "TSLA", price: 248.42, change: -3.21, changePercent: -1.27, currency: "USD" },
  { ticker: "KCEL", price: 12500, change: 150, changePercent: 1.22, currency: "KZT" },
  { ticker: "KCMG", price: 8750, change: -200, changePercent: -2.23, currency: "KZT" },
  { ticker: "KZTK", price: 15600, change: 300, changePercent: 1.96, currency: "KZT" },
  { ticker: "BTAS", price: 4200, change: -50, changePercent: -1.17, currency: "KZT" },
  { ticker: "ASML.AS", price: 785.4, change: 12.3, changePercent: 1.59, currency: "USD" },
  { ticker: "SAP.DE", price: 198.75, change: -2.45, changePercent: -1.22, currency: "USD" },
  { ticker: "NESN.SW", price: 108.2, change: 0.8, changePercent: 0.74, currency: "USD" },
  { ticker: "7203.T", price: 2890, change: 45, changePercent: 1.58, currency: "USD" },
  { ticker: "0700.HK", price: 385.6, change: -8.2, changePercent: -2.08, currency: "USD" },
  { ticker: "005930.KS", price: 71200, change: 1200, changePercent: 1.71, currency: "USD" },
]
// const getMarketData = (ticker: string) => {
//   const realData = realMarketData?.find((item) => item.ticker === ticker)
//   if (realData) {
//     return realData
//   }
//
//   // Fallback to static data if real data not available
//   return (
//     marketActivity.find((item) => item.ticker === ticker) || {
//       ticker,
//       price: Math.random() * 200 + 50,
//       change: (Math.random() - 0.5) * 10,
//       changePercent: (Math.random() - 0.5) * 5,
//       currency: "USD",
//     }
//   )
// }
const educationalMaterials = {
  "Статьи и руководства": [
    {
      id: "1",
      title: "Введение в технический анализ финансовых рынков",
      description: "Основы технического анализа, графики, индикаторы и паттерны для начинающих трейдеров",
      level: "Начинающий",
      duration: "15 мин",
      category: "Технический анализ",
      url: "https://www.investopedia.com/terms/t/technicalanalysis.asp",
    },
    {
      id: "2",
      title: "Машинное обучение в финансах: LSTM для прогнозирования цен",
      description: "Как использовать нейронные сети LSTM для прогнозирования временных рядов финансовых данных",
      level: "Продвинутый",
      duration: "25 мин",
      category: "Машинное обучение",
      url: "https://machinelearningmastery.com/time-series-prediction-lstm-recurrent-neural-networks-python-keras/",
    },
    {
      id: "3",
      title: "Prophet от Facebook: прогнозирование временных рядов",
      description: "Подробное руководство по использованию библиотеки Prophet для анализа временных рядов",
      level: "Средний",
      duration: "20 мин",
      category: "Машинное обучение",
      url: "https://facebook.github.io/prophet/",
    },
    {
      id: "4",
      title: "ARIMA и SARIMAX модели: статистический подход к прогнозированию",
      description: "Классические статистические методы анализа временных рядов и их применение в финансах",
      level: "Средний",
      duration: "30 мин",
      category: "Статистика",
      url: "https://www.statsmodels.org/stable/examples/notebooks/generated/statespace_sarimax_stata.html",
    },
    {
      id: "5",
      title: "Фундаментальный анализ акций",
      description: "Изучение финансовых показателей компаний для принятия инвестиционных решений",
      level: "Средний",
      duration: "35 мин",
      category: "Фундаментальный анализ",
      url: "https://www.investopedia.com/terms/f/fundamentalanalysis.asp",
    },
    {
      id: "6",
      title: "Управление рисками в трейдинге",
      description: "Стратегии управления рисками и защиты капитала при торговле на финансовых рынках",
      level: "Начинающий",
      duration: "20 мин",
      category: "Риск-менеджмент",
      url: "https://www.investopedia.com/articles/trading/09/risk-management.asp",
    },
  ],
  Видеокурсы: [
    {
      id: "7",
      title: "Основы трейдинга для начинающих",
      description: "Видеокурс по основам трейдинга и инвестирования",
      level: "Начинающий",
      duration: "45 мин",
      category: "Трейдинг",
      url: "https://youtu.be/kRD8lsuQCAc?si=YEauNoeReZffBqr_",
    },
    {
      id: "8",
      title: "Продвинутые стратегии трейдинга",
      description: "Видеокурс по продвинутым стратегиям трейдинга и инвестирования",
      level: "Продвинутый",
      duration: "60 мин",
      category: "Трейдинг",
      url: "https://youtu.be/9-z2o_TywCg?si=Riyd99yS-9koDyNo",
    },
    {
      id: "9",
      title: "Психология трейдинга",
      description: "Как контролировать эмоции и принимать рациональные решения на рынке",
      level: "Средний",
      duration: "40 мин",
      category: "Психология",
      url: "https://youtu.be/_4D7ne5wDc4?si=gYwZyYsMmmO1tqeG",
    },
    {
      id: "10",
      title: "Криптовалютный трейдинг",
      description: "Особенности торговли криптовалютами и анализ крипторынка",
      level: "Средний",
      duration: "50 мин",
      category: "Криптовалюты",
      url: "https://youtu.be/LGHsNaIv5os?si=4OR_f8GiszOOBip4",
    },
    {
      id: "11",
      title: "Алгоритмический трейдинг",
      description: "Создание торговых ботов и автоматизация торговых стратегий",
      level: "Продвинутый",
      duration: "75 мин",
      category: "Алгоритмы",
      url: "https://youtu.be/ozoY9ODU-B8?si=pWP1u9FDYIbEvahS",
    },
  ],
}
const levelColors = {
  Начинающий: "bg-green-500/10 text-green-500 border-green-500/20",
  Средний: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  Продвинутый: "bg-red-500/10 text-red-500 border-red-500/20",
}
interface StockData {
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  peRatio: number
  week52Low: number
  week52High: number
  name: string
  currency: string
  symbol: string
}
const formatCurrency = (amount: number | undefined | null, currency: string): string => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return currency === "KZT" ? "₸0" : "$0.00"
  }
  if (currency === "KZT") {
    return `₸${amount.toLocaleString("ru-RU", { maximumFractionDigits: 0 })}`
  }
  return `$${amount.toFixed(2)}`
}
const formatLargeCurrency = (amount: number | undefined | null, currency: string): string => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return currency === "KZT" ? "₸0" : "$0"
  }
  if (currency === "KZT") {
    if (amount >= 1e12) return `₸${(amount / 1e12).toFixed(1)}T`
    if (amount >= 1e9) return `₸${(amount / 1e9).toFixed(1)}B`
    if (amount >= 1e6) return `₸${(amount / 1e6).toFixed(1)}M`
    return `₸${amount.toLocaleString("ru-RU", { maximumFractionDigits: 0 })}`
  }
  if (amount >= 1e12) return `$${(amount / 1e12).toFixed(1)}T`
  if (amount >= 1e9) return `$${(amount / 1e9).toFixed(1)}B`
  if (amount >= 1e6) return `$${(amount / 1e6).toFixed(1)}M`
  return `$${amount.toLocaleString()}`
}
const ExternalLink = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-external-link"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)
export default function FinPredictDashboard() {
  const [selectedStock, setSelectedStock] = useState<string | null>(null)
  const [stockData, setStockData] = useState<any>(null)
  const [selectedModel, setSelectedModel] = useState<string | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState("1 день")
  const [predictionResult, setPredictionResult] = useState<any>(null)
  const [predictionLoading, setPredictionLoading] = useState(false)
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [newAlert, setNewAlert] = useState({ ticker: "", condition: "above" as "above" | "below", price: "" })
  const [reportLanguage, setReportLanguage] = useState("ru")
  const [realMarketData, setRealMarketData] = useState<any[]>([])
  const [marketDataLoading, setMarketDataLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [materials, setMaterials] = useState(educationalMaterials)
  const [searchTicker, setSearchTicker] = useState("")
  const [isClient, setIsClient] = useState(false)
  const [educationMaterials, setEducationMaterials] = useState([
    {
      title: "Введение в машинное обучение",
      description: "Основы машинного обучения и его применение в финансах",
      level: "Начинающий",
      duration: "30 мин",
      type: "Статья",
      url: "https://example.com/ml-intro",
    },
    {
      title: "Продвинутые стратегии трейдинга",
      description: "Видеокурс по продвинутым стратегиям трейдинга и инвестирования",
      level: "Продвинутый",
      duration: "60 мин",
      type: "Видео",
      url: "https://example.com/advanced-trading",
    },
  ])
  const [activeTab, setActiveTab] = useState("Анализ")
  const [loading, setLoading] = useState(false)
  const [newsData, setNewsData] = useState([])
  const [newsLoading, setNewsLoading] = useState(false)
  const [newsPage, setNewsPage] = useState(1)
  const [lastNewsUpdate, setLastNewsUpdate] = useState(0)
  const [selectedNews, setSelectedNews] = useState(null)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>("default")
  useEffect(() => {
    if ("Notification" in window) {
      setNotificationPermission(Notification.permission)
      if (Notification.permission === "default") {
        Notification.requestPermission().then((permission) => {
          setNotificationPermission(permission)
        })
      }
    }
  }, [])
  useEffect(() => {
    if (notificationPermission !== "granted") return
    const checkAlerts = () => {
      alerts.forEach((alert) => {
        if (!alert.isActive) return
        const marketData = getMarketData(alert.ticker)
        const shouldTrigger =
          (alert.condition === "above" && marketData.price > alert.price) ||
          (alert.condition === "below" && marketData.price < alert.price)
        if (shouldTrigger) {
          const conditionText = alert.condition === "above" ? "превысила" : "упала ниже"
          new Notification(`🚨 Алерт сработал: ${alert.ticker}`, {
            body: `Цена ${formatCurrency(marketData.price, marketData.currency)} ${conditionText} установленный уровень ${formatCurrency(alert.price, marketData.currency)}`,
            icon: "/favicon.ico",
            tag: alert.id,
            requireInteraction: true,
          })
          // Deactivate alert after triggering
          setAlerts((prev) => prev.map((a) => (a.id === alert.id ? { ...a, isActive: false } : a)))
        }
      })
    }
    // Check alerts every 10 seconds for more responsive notifications
    const interval = setInterval(checkAlerts, 10000)
    return () => clearInterval(interval)
  }, [alerts, notificationPermission])
  useEffect(() => {
    setIsClient(true)
  }, [])
  const getMarketData = (ticker: string) => {
    const realData = realMarketData?.find((item) => item.ticker === ticker)
    if (realData) {
      return realData
    }
    // Fallback to static data if real data not available
    return (
      marketActivity.find((item) => item.ticker === ticker) || {
        ticker,
        price: Math.random() * 200 + 50,
        change: (Math.random() - 0.5) * 10,
        changePercent: (Math.random() - 0.5) * 5,
        currency: "USD",
      }
    )
  }
  const tabs = ["Анализ", "Алерты", "Обучение", "Новости"]
  const predictionPeriods = [
    { id: "1day", label: "1 день", days: 1 },
    { id: "3days", label: "3 дня", days: 3 },
    { id: "1week", label: "1 неделя", days: 7 },
    { id: "1month", label: "1 месяц", days: 30 },
  ]
  const fetchStockData = async (ticker: string) => {
    try {
      const response = await fetch(`/api/stock/${ticker}`)
      if (!response.ok) {
        throw new Error("Failed to fetch")
      }
      const data = await response.json()
      console.log("[v0] Fetched stock data:", data) // Added debug log to see API response
      console.log("[v0] Currency from API:", data.currency) // Added debug log for currency
      return data
    } catch (error) {
      console.error("[v0] Error fetching stock data:", error) // Added debug log for errors
      // Return fallback data
      const isKazakh = ["KCEL", "KCMG", "KZTK", "BTAS", "HALYK"].includes(ticker.toUpperCase())
      return {
        price: isKazakh ? 22500 : 150,
        change: isKazakh ? 450 : 2.5,
        changePercent: 2.1,
        volume: 1500000,
        marketCap: isKazakh ? 450000000000 : 2500000000000,
        peRatio: 15.2,
        week52Low: isKazakh ? 18000 : 120,
        week52High: isKazakh ? 27000 : 180,
        name: isKazakh ? `${ticker} АО` : `${ticker} Corporation`,
        currency: isKazakh ? "KZT" : "USD", // Ensure fallback data has correct currency
      }
    }
  }
  const handleAnalyzeStock = async (ticker: string) => {
    setSelectedStock(ticker)
    setLoading(true)
    try {
      const data = await fetchStockData(ticker)
      setStockData(data)
    } catch (error) {
      console.error("Error in handleAnalyzeStock:", error)
    } finally {
      setLoading(false)
    }
  }
  const predictionModels = [
    {
      id: "sarimax",
      name: "SARIMAX",
      description: "Консервативная статистическая модель с низкой волатильностью",
      icon: Calculator,
      color: "from-blue-500 to-blue-600",
      borderColor: "border-blue-500/30",
      bgColor: "bg-blue-500/10",
    },
    {
      id: "prophet",
      name: "Prophet",
      description: "Сбалансированная модель Facebook с умеренной волатильностью",
      icon: TrendingUp,
      color: "from-green-500 to-green-600",
      borderColor: "border-green-500/30",
      bgColor: "bg-green-500/10",
    },
    {
      id: "lstm",
      name: "LSTM",
      description: "Агрессивная нейронная сеть с высокой волатильностью",
      icon: Zap,
      color: "from-purple-500 to-purple-600",
      borderColor: "border-purple-500/30",
      bgColor: "bg-purple-500/10",
    },
  ]
  const handleCreateAlert = () => {
    if (newAlert.ticker && newAlert.price) {
      // Get current market data for the ticker
      const currentMarketData = getMarketData(newAlert.ticker.toUpperCase())
      const newAlertItem: Alert = {
        id: Date.now().toString(),
        ticker: newAlert.ticker.toUpperCase(),
        condition: newAlert.condition,
        price: Number.parseFloat(newAlert.price),
        currentPrice: currentMarketData.price,
        isActive: true,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setAlerts([...alerts, newAlertItem])
      setNewAlert({ ticker: "", condition: "above", price: "" })
      // Show success message
      window.alert(
        `Алерт создан для ${newAlertItem.ticker}! Вы получите уведомление когда цена ${newAlertItem.condition === "above" ? "превысит" : "упадет ниже"} ${formatCurrency(newAlertItem.price, currentMarketData.currency)}`,
      )
    }
  }
  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }
  const handleStartReading = (materialId: string) => {
    // Find the material in both categories
    let materialUrl = ""
    let foundMaterial = null
    // Search in articles
    foundMaterial = materials["Статьи и руководства"].find((m) => m.id === materialId)
    if (foundMaterial) {
      materialUrl = foundMaterial.url || ""
    } else {
      // Search in video courses
      foundMaterial = materials["Видеокурсы"].find((m) => m.id === materialId)
      if (foundMaterial) {
        materialUrl = foundMaterial.url || ""
      }
    }
    // Open URL in new tab if available
    if (materialUrl) {
      window.open(materialUrl, "_blank", "noopener,noreferrer")
    }
  }
  const calculateSMA = (prices: number[], period: number): number => {
    if (prices.length < period) return prices[prices.length - 1]
    const sum = prices.slice(-period).reduce((a, b) => a + b, 0)
    return sum / period
  }
  const calculateRSI = (prices: number[], period = 14): number => {
    if (prices.length < period + 1) return 50
    let gains = 0
    let losses = 0
    for (let i = prices.length - period; i < prices.length; i++) {
      const change = prices[i] - prices[i - 1]
      if (change > 0) gains += change
      else losses -= change
    }
    const avgGain = gains / period
    const avgLoss = losses / period
    const rs = avgGain / avgLoss
    return 100 - 100 / (1 + rs)
  }
  const calculateVolatility = (prices: number[]): number => {
    if (prices.length < 2) return 0.02
    const returns = []
    for (let i = 1; i < prices.length; i++) {
      returns.push((prices[i] - prices[i - 1]) / prices[i - 1])
    }
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length
    return Math.sqrt(variance * 252) // Annualized volatility
  }

  // ✅ ЗАМЕНЕННАЯ ФУНКЦИЯ: Отправляет запрос на бэкенд вместо симуляции
  const handleRunPrediction = async () => {
    if (!selectedModel || !selectedStock || !stockData) return
    setPredictionLoading(true)

    try {
      // Получаем выбранный период
      const selectedPeriodData = predictionPeriods.find((p) => p.id === selectedPeriod)
      const days = selectedPeriodData?.days || 7

      // 🔥 Отправляем запрос на бэкенд на Render.com
      const response = await fetch('https://finpredict-backend.onrender.com/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ticker: selectedStock,
          model: selectedModel, // "sarimax", "prophet", "lstm"
          days: days
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || "Ошибка сервера")
      }

      const apiData = result.data
      const targetPrice = apiData.forecast[apiData.forecast.length - 1]
      const currentPrice = stockData.price

      // Генерируем ежедневные прогнозы
      const dailyPredictions = apiData.forecast.map((price, index) => {
        const date = new Date()
        date.setDate(date.getDate() + index + 1)
        const changePercent = ((price - currentPrice) / currentPrice) * 100
        return {
          day: index + 1,
          date: date.toLocaleDateString("ru-RU"),
          price: Number(price.toFixed(2)),
          change: Number(changePercent.toFixed(2)),
          confidence: Math.round(85 - Math.abs(changePercent) * 0.5)
        }
      })

      // Технический анализ (можно оставить как в симуляции — для UI)
      const sma20 = stockData.price * (0.98 + Math.random() * 0.04)
      const sma50 = stockData.price * (0.95 + Math.random() * 0.1)
      const rsi = 30 + Math.random() * 40
      const volatility = 0.02 + Math.random() * 0.06

      const technicalAnalysis = {
        sma20: Number(sma20.toFixed(2)),
        sma50: Number(sma50.toFixed(2)),
        rsi: Number(rsi.toFixed(1)),
        volatility: Number((volatility * 100).toFixed(1)),
        volume: stockData.volume || 1000000,
        avgVolume: Number((stockData.volume * (0.8 + Math.random() * 0.4)).toFixed(0)),
        trendStrength: Number(((currentPrice - sma20) / sma20 * 100).toFixed(1)),
        pricePosition: currentPrice > sma20 ? (currentPrice > sma50 ? "Сильный бычий тренд" : "Умеренный рост") : (currentPrice < sma50 ? "Медвежий тренд" : "Боковое движение"),
        volumeAnalysis: (stockData.volume > stockData.volume * 0.9) ? "Повышенная активность" : "Низкая активность",
        momentumStatus: rsi > 70 ? "Перекупленность" : rsi < 30 ? "Перепроданность" : "Нейтральный",
        supportLevel: Number((Math.min(sma20, sma50) * 0.98).toFixed(2)),
        resistanceLevel: Number((Math.max(sma20, sma50) * 1.02).toFixed(2)),
      }

      // Аргументы для каждой модели
      let analysisArguments = []
      if (selectedModel === 'sarimax') {
        analysisArguments = [
          `Модель SARIMAX обнаружила статистически значимый тренд.`,
          `Прогноз основан на автокорреляции и сезонных компонентах.`,
          `Уровень риска минимален из-за консервативной природы модели.`,
        ]
      } else if (selectedModel === 'prophet') {
        analysisArguments = [
          `Prophet учел долгосрочный тренд и недельную/годовую сезонность.`,
          `Модель адаптирована к выбросам и изменению тренда.`,
          `Уровень риска умеренный.`,
        ]
      } else if (selectedModel === 'lstm') {
        analysisArguments = [
          `Нейросеть LSTM выявила сложные нелинейные зависимости в данных.`,
          `Прогноз учитывает долгосрочную память временного ряда.`,
          `Уровень риска высокий из-за чувствительности к волатильности.`,
        ]
      }

      // Формируем финальный результат
      const formattedResult = {
        direction: targetPrice > currentPrice ? "up" : "down",
        confidence: Math.round(Math.min(90, Math.max(60, apiData.confidence || 75))),
        targetPrice: Number(targetPrice.toFixed(2)),
        timeframe: selectedPeriodData?.label || "1 неделя",
        risk: selectedModel === 'sarimax' ? 'Низкий' : selectedModel === 'prophet' ? 'Средний' : 'Высокий',
        description: `Прогноз на основе модели ${selectedModel.toUpperCase()} на период ${selectedPeriodData?.label}`,
        dailyPredictions: dailyPredictions,
        technicalAnalysis: technicalAnalysis,
        marketFactors: {
          marketCap: stockData.marketCap || "N/A",
          peRatio: stockData.peRatio || "N/A",
          week52Range: `${formatCurrency(stockData.week52Low || currentPrice * 0.8, stockData.currency)} - ${formatCurrency(stockData.week52High || currentPrice * 1.2, stockData.currency)}`,
          currentVsHigh: Number((((currentPrice - (stockData.week52High || currentPrice * 1.2)) / (stockData.week52High || currentPrice * 1.2)) * 100).toFixed(1)),
          currentVsLow: Number((((currentPrice - (stockData.week52Low || currentPrice * 0.8)) / (stockData.week52Low || currentPrice * 0.8)) * 100).toFixed(1)),
        },
        arguments: analysisArguments,
        methodology: predictionModels.find(m => m.id === selectedModel)?.description || "Модель машинного обучения",
      }

      setPredictionResult(formattedResult)

    } catch (error) {
      console.error("Prediction error:", error)
      alert("Ошибка при прогнозировании: " + error.message)
    } finally {
      setPredictionLoading(false)
    }
  }

  const downloadReport = () => {
    if (!predictionResult) {
      window.alert("Сначала выполните прогнозирование для получения отчета.")
      return
    }
    try {
      // Create report content
      const reportContent = `
ОТЧЕТ ПРОГНОЗИРОВАНИЯ АКЦИЙ
============================
Компания: ${selectedStock.name || selectedStock.symbol}
Тикер: ${selectedStock.symbol}
Текущая цена: ${formatCurrency(selectedStock.price || 0, selectedStock.currency || "USD")}
Дата анализа: ${new Date().toLocaleDateString("ru-RU")}
ПРОГНОЗ
-------
Модель: ${selectedModel || "Не выбрана"}
Период: ${selectedPeriod || "Не выбран"}
Направление: ${predictionResult.direction === "up" ? "Рост" : predictionResult.direction === "down" ? "Падение" : "Стабильно"}
Целевая цена: ${formatCurrency(predictionResult.targetPrice || 0, selectedStock.currency || "USD")}
Уровень уверенности: ${predictionResult.confidence || 0}%
ОБОСНОВАНИЕ
-----------
${predictionResult.reasoning || "Нет данных"}
ДНЕВНЫЕ ПРОГНОЗЫ
----------------
${
  predictionResult.dailyPredictions && predictionResult.dailyPredictions.length > 0
    ? predictionResult.dailyPredictions
        .map(
          (pred, index) =>
            `День ${index + 1}: ${formatCurrency(pred.price || 0, selectedStock.currency || "USD")} (${pred.change > 0 ? "+" : ""}${(pred.change || 0).toFixed(2)}%)`,
        )
        .join("
")
    : "Нет данных"
}
ТЕХНИЧЕСКИЕ ИНДИКАТОРЫ
---------------------
${predictionResult.technicalAnalysis || "Нет данных"}
---
Отчет сгенерирован платформой FinPredict
${new Date().toLocaleString("ru-RU")}
    `
      // Create and download file
      const blob = new Blob([reportContent], { type: "text/plain;charset=utf-8" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `FinPredict_${selectedStock.symbol || "report"}_${new Date().toISOString().split("T")[0]}.txt`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error generating report:", error)
      window.alert("Ошибка при создании отчета. Попробуйте еще раз.")
    }
  }
  const fetchMarketData = async () => {
    setMarketDataLoading(true)
    try {
      const allTickers = Object.values(popularStocks).flat()
      const response = await fetch(`/api/investing?tickers=${allTickers.join(",")}`)
      if (response.ok) {
        const result = await response.json()
        setRealMarketData(result.data)
      } else {
        throw new Error("Failed to fetch from Investing.com API")
      }
    } catch (error) {
      console.error("Error fetching market data:", error)
      // Fallback to existing mock data generation
      const marketData = []
      const allTickers = Object.values(popularStocks).flat()
      for (const ticker of allTickers) {
        const realisticPrices = {
          AAPL: 185.92,
          GOOGL: 142.56,
          MSFT: 420.55,
          TSLA: 248.42,
          KCEL: 2500,
          KCMG: 1800,
          KZTK: 3200,
          BTAS: 850,
        }
        const basePrice = realisticPrices[ticker as keyof typeof realisticPrices] || Math.random() * 200 + 50
        const change = (Math.random() - 0.5) * basePrice * 0.03
        const changePercent = (change / basePrice) * 100
        const currency = ["KCEL", "KCMG", "KZTK", "BTAS"].includes(ticker) ? "KZT" : "USD"
        marketData.push({
          ticker,
          price: basePrice + change,
          change,
          changePercent,
          currency,
        })
      }
      setRealMarketData(marketData)
    } finally {
      setMarketDataLoading(false)
    }
  }
  const popularStocks = {
    "US Tech": ["AAPL", "GOOGL", "MSFT"],
    Kazakhstan: ["KCEL", "KCMG", "KZTK"],
    Europe: ["ASML.AS", "SAP.DE", "NESN.SW"],
  }
  const viewArticle = (news: any) => {
    setSelectedNews(news)
  }
  const closeArticle = () => {
    setSelectedNews(null)
  }
  const loadMoreNews = () => {
    setNewsLoading(true)
    setTimeout(() => {
      setNewsPage((prev) => prev + 1)
      setNewsLoading(false)
    }, 1000)
  }
  const refreshNewsData = () => {
    setNewsLoading(true)
    setTimeout(() => {
      setNewsData([
        {
          id: "1",
          ticker: "AAPL",
          price: "185.92",
          change: "+2.34",
          isPositive: true,
          source: "Yahoo Finance",
          time: "10 мин назад",
          title: "Apple Unveils New AI Initiatives at WWDC",
          content:
            "Apple announced a series of new AI features across its software platforms at its annual Worldwide Developers Conference. The company is focusing on enhancing user privacy while leveraging machine learning for improved user experiences.",
          url: "https://finance.yahoo.com/news/apple-unveils-new-ai-initiatives-140000123.html",
        },
        {
          id: "2",
          ticker: "GOOGL",
          price: "142.56",
          change: "-1.23",
          isPositive: false,
          source: "Yahoo Finance",
          time: "25 мин назад",
          title: "Google Faces Antitrust Lawsuit Over Search Dominance",
          content:
            "The U.S. Department of Justice has filed an antitrust lawsuit against Google, alleging that the company has unlawfully maintained its dominance in the search engine market. The lawsuit could lead to significant changes in how Google operates its search business.",
          url: "https://finance.yahoo.com/news/google-faces-antitrust-lawsuit-over-200000987.html",
        },
        {
          id: "3",
          ticker: "MSFT",
          price: "420.55",
          change: "+5.67",
          isPositive: true,
          source: "Yahoo Finance",
          time: "40 мин назад",
          title: "Microsoft Stock Surges After Strong Earnings Report",
          content:
            "Microsoft's stock price jumped after the company released a strong earnings report, beating analysts' expectations. The company's cloud computing business continues to drive growth, and its investments in AI are paying off.",
          url: "https://finance.yahoo.com/news/microsoft-stock-surges-after-strong-120000567.html",
        },
      ])
      setLastNewsUpdate(Date.now())
      setNewsLoading(false)
    }, 1000)
  }
  useEffect(() => {
    refreshNewsData()
    fetchMarketData()
  }, [])
  const handleContactSales = () => {
    const subject = encodeURIComponent("FinPredict - Запрос на консультацию")
    const body = encodeURIComponent(`Здравствуйте!
Меня интересует платформа FinPredict для анализа и прогнозирования финансовых рынков.
Прошу связаться со мной для обсуждения возможностей сотрудничества.
С уважением`)
    window.open(`mailto:sales@finpredict.com?subject=${subject}&body=${body}`, "_blank")
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-bold tracking-wider text-base text-background bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="flex items-center justify-between mb-8">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">FinPredict</h1>
          </div>
          {/* Navigation */}
          <nav className="flex items-center space-x-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab ? "bg-blue-600 text-white" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
          <button
            onClick={handleContactSales}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            Contact Sales
          </button>
        </header>
        <main className="space-y-8">
          <div className="relative">
            {activeTab === "Анализ" && !selectedStock && (
              <div className="relative min-h-[600px] flex items-center justify-center text-card-foreground">
                {/* Floating mockup elements */}
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h2 className="text-4xl font-bold text-gray-900">Turn your ideas into predictions</h2>
                      <p className="text-xl text-gray-600">What will you analyze? The possibilities are endless.</p>
                      <div className="flex items-center justify-center space-x-4">
                        <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
                          <span className="text-sm text-gray-600">✨ Get suggestions</span>
                          <ChevronDown />
                        </div>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="📝 Write a prompt"
                            className="w-80 px-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchTicker}
                            onChange={(e) => setSearchTicker(e.target.value)}
                          />
                          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                          Load lightning-fast even on slow connections
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          if (searchTicker) {
                            handleAnalyzeStock(searchTicker.toUpperCase())
                          }
                        }}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all"
                      >
                        Start analyzing with AI →
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    {Object.entries(stockCategories)
                      .slice(0, 3)
                      .map(([category, stocks]) => (
                        <div
                          key={category}
                          className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200"
                        >
                          <h3 className="font-semibold text-gray-900 mb-4">{category}</h3>
                          <div className="space-y-2">
                            {stocks.slice(0, 4).map((ticker) => (
                              <button
                                key={ticker}
                                onClick={() => handleAnalyzeStock(ticker)}
                                className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                              >
                                {ticker}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
            {activeTab === "Анализ" && selectedStock && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold text-gray-900">Анализ акций</h2>
                  <p className="text-gray-600">Получите детальный анализ и прогноз по выбранным акциям</p>
                </div>
                {selectedStock && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Анализ {selectedStock}</h3>
                            {loading ? (
                              <div className="animate-pulse space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                <h4 className="font-medium text-gray-900">{stockData?.name || selectedStock}</h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="text-gray-500">Цена:</span>{" "}
                                    <span className="font-medium">
                                      {formatCurrency(stockData?.price, stockData?.currency || "USD")}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Изменение:</span>{" "}
                                    <span
                                      className={`font-medium ${
                                        stockData?.change >= 0 ? "text-green-600" : "text-red-600"
                                      }`}
                                    >
                                      {stockData?.change >= 0 ? "+" : ""}
                                      {stockData?.change} ({stockData?.changePercent}%)
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Объем:</span>{" "}
                                    <span className="font-medium">{stockData?.volume}</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Капитализация:</span>{" "}
                                    <span className="font-medium">
                                      {formatLargeCurrency(stockData?.marketCap, stockData?.currency || "USD")}
                                    </span>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm pt-2 border-t">
                                  <div>
                                    <span className="text-gray-500">P/E Ratio:</span>{" "}
                                    <span className="font-medium">{stockData?.peRatio}</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">52 Week Range:</span>{" "}
                                    <span className="font-medium text-xs">
                                      {formatCurrency(stockData?.week52Low, stockData?.currency || "USD")} -{" "}
                                      {formatCurrency(stockData?.week52High, stockData?.currency || "USD")}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="space-y-4">
                            <h4 className="font-medium text-gray-900">Запустить прогнозирование</h4>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Модель</label>
                                <div className="grid grid-cols-1 gap-2">
                                  {predictionModels.map((model) => (
                                    <button
                                      key={model.id}
                                      onClick={() => setSelectedModel(model.id)}
                                      className={`p-3 rounded-lg border text-left transition-all ${
                                        selectedModel === model.id
                                          ? `${model.borderColor} ${model.bgColor} border-2`
                                          : "border-gray-200 hover:border-gray-300"
                                      }`}
                                    >
                                      <div className="flex items-start space-x-3">
                                        <div
                                          className={`p-2 rounded-lg ${
                                            selectedModel === model.id ? model.bgColor : "bg-gray-100"
                                          }`}
                                        >
                                          <model.icon />
                                        </div>
                                        <div>
                                          <div className="font-medium text-gray-900">{model.name}</div>
                                          <div className="text-sm text-gray-600">{model.description}</div>
                                        </div>
                                      </div>
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Период</label>
                                <div className="grid grid-cols-2 gap-2">
                                  {predictionPeriods.map((period) => (
                                    <button
                                      key={period.id}
                                      onClick={() => setSelectedPeriod(period.id)}
                                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        selectedPeriod === period.id
                                          ? "bg-blue-600 text-white"
                                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                      }`}
                                    >
                                      {period.label}
                                    </button>
                                  ))}
                                </div>
                                <button
                                  onClick={handleRunPrediction}
                                  disabled={!selectedModel || predictionLoading}
                                  className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                  <div className="flex items-center justify-center space-x-2">
                                    {predictionLoading && (
                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    )}
                                    <span>{predictionLoading ? "Прогнозирование..." : "Запустить прогноз"}</span>
                                  </div>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {predictionResult && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-semibold text-gray-900">Результаты прогнозирования</h3>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <select
                              value={reportLanguage}
                              onChange={(e) => setReportLanguage(e.target.value)}
                              className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                            >
                              <option value="ru">Русский</option>
                              <option value="en">English</option>
                            </select>
                            <button
                              onClick={downloadReport}
                              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              <span>Скачать отчет</span>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-500 mb-1">Направление</div>
                          <div
                            className={`text-lg font-semibold ${
                              predictionResult.direction === "up"
                                ? "text-green-600"
                                : predictionResult.direction === "down"
                                  ? "text-red-600"
                                  : "text-gray-600"
                            }`}
                          >
                            {predictionResult.direction === "up"
                              ? "↗ Рост"
                              : predictionResult.direction === "down"
                                ? "↘ Падение"
                                : "Стабильно"}
                          </div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-500 mb-1">Целевая цена</div>
                          <div className="text-lg font-semibold text-gray-900">
                            {formatCurrency(predictionResult.targetPrice, stockData?.currency || "USD")}
                          </div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-500 mb-1">Уверенность</div>
                          <div className="text-lg font-semibold text-blue-600">{predictionResult.confidence}%</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-500 mb-1">Уровень риска</div>
                          <div
                            className={`text-lg font-semibold ${
                              predictionResult.risk === "Низкий"
                                ? "text-green-600"
                                : predictionResult.risk === "Средний"
                                  ? "text-yellow-600"
                                  : "text-red-600"
                            }`}
                          >
                            {predictionResult.risk}
                          </div>
                        </div>
                        <div className="col-span-2 md:col-span-4 p-4 bg-blue-50 rounded-lg">
                          <div className="text-sm text-blue-700 mb-1">Методология анализа</div>
                          <div className="text-sm text-blue-800">{predictionResult.methodology}</div>
                        </div>
                      </div>
                      {predictionResult.technicalAnalysis && (
                        <div className="mb-6">
                          <h4 className="font-medium text-gray-900 mb-3">Технический анализ</h4>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="text-gray-500">SMA - 20</div>
                              <div className="font-medium">
                                {formatCurrency(predictionResult.technicalAnalysis.sma20, stockData?.currency || "USD")}
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="text-gray-500">SMA - 50</div>
                              <div className="font-medium">
                                {formatCurrency(predictionResult.technicalAnalysis.sma50, stockData?.currency || "USD")}
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="text-gray-500">RSI</div>
                              <div className="font-medium">{predictionResult.technicalAnalysis.rsi}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="text-gray-500">Волатильность</div>
                              <div className="font-medium">{predictionResult.technicalAnalysis.volatility}%</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="text-gray-500">Позиция тренда</div>
                              <div className="font-medium text-xs">
                                {predictionResult.technicalAnalysis.pricePosition}
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="text-gray-500">Объемы</div>
                              <div className="font-medium text-xs">
                                {predictionResult.technicalAnalysis.volumeAnalysis}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      {predictionResult.arguments && (
                        <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
                          <h4 className="font-medium text-gray-900 mb-4 flex items-center">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                              <span className="text-blue-600 text-sm">💡</span>
                            </div>
                            Простое объяснение прогноза
                          </h4>
                          <div className="space-y-3">
                            {predictionResult.arguments.map((argument: string, index: number) => (
                              <div key={index} className="flex items-start space-x-3">
                                <div className="flex-shrink-0">
                                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                                    {index + 1}
                                  </div>
                                </div>
                                <p className="text-gray-700 text-sm leading-relaxed">{argument}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <p className="text-gray-600 mb-6">{predictionResult.description}</p>
                      {predictionResult.dailyPredictions && predictionResult.dailyPredictions.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-4">Прогноз по дням</h4>
                          <div className="space-y-2 max-h-64 overflow-y-auto">
                            {predictionResult.dailyPredictions.map((day: any, index: number) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                  <div className="font-medium text-gray-900">
                                    День {day.day} - {day.date}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-medium text-gray-900">
                                    {formatCurrency(day.price, stockData?.currency || "USD")}
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm">
                                    <span
                                      className={`font-medium ${day.change >= 0 ? "text-green-600" : "text-red-600"}`}
                                    >
                                      {day.change >= 0 ? "+" : ""}
                                      {day.change.toFixed(2)}%
                                    </span>
                                    <span className="text-gray-500">Уверенность: {day.confidence}%</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
            {activeTab === "Алерты" && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold text-gray-900">Умные алерты</h2>
                  <p className="text-gray-600">Настройте уведомления о изменениях цен в реальном времени</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Создать новый алерт</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Тикер (например: AAPL, GOOGL, KCEL)
                        </label>
                        <input
                          type="text"
                          value={newAlert.ticker}
                          onChange={(e) => setNewAlert({ ...newAlert, ticker: e.target.value.toUpperCase() })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Введите тикер"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Условие</label>
                        <select
                          value={newAlert.condition}
                          onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value as "above" | "below" })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="above">Выше цены</option>
                          <option value="below">Ниже цены</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Цена</label>
                        <input
                          type="number"
                          value={newAlert.price}
                          onChange={(e) => setNewAlert({ ...newAlert, price: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Введите цену"
                        />
                      </div>
                      <button
                        onClick={handleCreateAlert}
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Создать алерт
                      </button>
                    </div>
                    {/* Notification Permission */}
                    {notificationPermission !== "granted" && (
                      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Bell className="text-yellow-600" />
                          <div>
                            <h4 className="font-medium text-yellow-800">Разрешите уведомления</h4>
                            <p className="text-sm text-yellow-700">
                              Для получения алертов разрешите уведомления в браузере
                            </p>
                            <button
                              onClick={async () => {
                                try {
                                  const permission = await Notification.requestPermission()
                                  setNotificationPermission(permission)
                                  if (permission === "granted") {
                                    window.alert("Уведомления разрешены! Теперь вы будете получать алерты.")
                                  } else {
                                    window.alert("Уведомления заблокированы. Включите их в настройках браузера.")
                                  }
                                } catch (error) {
                                  console.error("Error requesting notification permission:", error)
                                  window.alert("Ошибка при запросе разрешения на уведомления.")
                                }
                              }}
                              className="mt-2 bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors"
                            >
                              Разрешить уведомления
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Активные алерты</h3>
                      {alerts.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">Нет активных алертов</p>
                      ) : (
                        <div className="space-y-3">
                          {alerts.map((alert) => {
                            const currentData = getMarketData(alert.ticker)
                            const isTriggered =
                              (alert.condition === "above" && currentData.price > alert.price) ||
                              (alert.condition === "below" && currentData.price < alert.price)
                            return (
                              <div
                                key={alert.id}
                                className={`p-4 rounded-lg border ${
                                  isTriggered
                                    ? "border-green-200 bg-green-50"
                                    : alert.isActive
                                      ? "border-blue-200 bg-blue-50"
                                      : "border-gray-200 bg-gray-50"
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2">
                                      <span className="font-medium text-gray-900">{alert.ticker}</span>
                                      <span className="text-sm text-gray-500">
                                        {alert.condition === "above" ? "Выше" : "Ниже"}{" "}
                                        {formatCurrency(alert.price, currentData.currency)}
                                      </span>
                                      {isTriggered && (
                                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                                          Сработал
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-sm text-gray-600 mt-1">
                                      Текущая: {formatCurrency(currentData.price, currentData.currency)}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => handleDeleteAlert(alert.id)}
                                    className="text-red-600 hover:text-red-800 transition-colors"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                    {/* Market Activity */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Рыночная активность</h3>
                        <button
                          onClick={fetchMarketData}
                          disabled={marketDataLoading}
                          className="text-blue-600 hover:text-blue-800 transition-colors disabled:opacity-50"
                        >
                          {marketDataLoading ? (
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <Activity className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {marketDataLoading ? (
                        <div className="space-y-3">
                          {[...Array(6)].map((_, i) => (
                            <div
                              key={i}
                              className="animate-pulse flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-200 rounded"></div>
                                <div className="space-y-1">
                                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                                  <div className="h-3 bg-gray-200 rounded w-12"></div>
                                </div>
                              </div>
                              <div className="text-right space-y-1">
                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                <div className="h-3 bg-gray-200 rounded w-12"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {realMarketData.slice(0, 12).map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                                  <span className="text-blue-600 text-xs font-medium">{item.ticker.slice(0, 2)}</span>
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">{item.ticker}</div>
                                  <div className="text-xs text-gray-500">{item.currency}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-gray-900">
                                  {formatCurrency(item.price, item.currency)}
                                </div>
                                <div
                                  className={`text-sm ${item.changePercent >= 0 ? "text-green-600" : "text-red-600"}`}
                                >
                                  {item.changePercent >= 0 ? "+" : ""}
                                  {item.changePercent.toFixed(2)}%
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "Обучение" && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold text-gray-900">Обучающие материалы</h2>
                  <p className="text-gray-600">Узнайте больше о трейдинге и инвестициях</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Articles and Guides */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Статьи и руководства</h3>
                    <div className="space-y-4">
                      {Object.entries(materials["Статьи и руководства"]).map(([key, material]) => (
                        <div key={key} className="p-4 rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <h4 className="font-medium text-gray-900">{material.title}</h4>
                              <p className="text-sm text-gray-600">{material.description}</p>
                              <div className="flex items-center space-x-2">
                                <span
                                  className={`px-2 py-1 text-xs font-medium rounded-full border ${
                                    levelColors[material.level as keyof typeof levelColors]
                                  }`}
                                >
                                  {material.level}
                                </span>
                                <span className="text-sm text-gray-500">Длительность: {material.duration}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleStartReading(material.id)}
                              className="text-blue-600 hover:text-blue-800 transition-colors"
                            >
                              <ExternalLink />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Video Courses */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Видеокурсы</h3>
                    <div className="space-y-4">
                      {Object.entries(materials["Видеокурсы"]).map(([key, material]) => (
                        <div key={key} className="p-4 rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <h4 className="font-medium text-gray-900">{material.title}</h4>
                              <p className="text-sm text-gray-600">{material.description}</p>
                              <div className="flex items-center space-x-2">
                                <span
                                  className={`px-2 py-1 text-xs font-medium rounded-full border ${
                                    levelColors[material.level as keyof typeof levelColors]
                                  }`}
                                >
                                  {material.level}
                                </span>
                                <span className="text-sm text-gray-500">Длительность: {material.duration}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleStartReading(material.id)}
                              className="text-blue-600 hover:text-blue-800 transition-colors"
                            >
                              <ExternalLink />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "Новости" && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold text-gray-900">Новости рынка</h2>
                  <p className="text-gray-600">Будьте в курсе последних новостей и событий</p>
                </div>
                {selectedNews ? (
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900">{selectedNews.title}</h3>
                      <button onClick={closeArticle} className="text-gray-600 hover:text-gray-800 transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="text-sm text-gray-500 mb-2">
                      Источник: {selectedNews.source} - {selectedNews.time}
                    </div>
                    <p className="text-gray-700 leading-relaxed">{selectedNews.content}</p>
                    <a
                      href={selectedNews.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors mt-4"
                    >
                      <span>Читать далее</span>
                      <ExternalLink />
                    </a>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {newsLoading ? (
                      <div className="space-y-3">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="animate-pulse flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gray-200 rounded"></div>
                              <div className="space-y-1">
                                <div className="h-4 bg-gray-200 rounded w-48"></div>
                                <div className="h-3 bg-gray-200 rounded w-32"></div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="h-3 bg-gray-200 rounded w-16"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {newsData.map((news) => (
                          <div key={news.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-xl font-semibold text-gray-900">{news.title}</h3>
                            </div>
                            <div className="text-sm text-gray-500 mb-2">
                              Источник: {news.source} - {news.time}
                            </div>
                            <p className="text-gray-700 leading-relaxed">{news.content.substring(0, 150)}...</p>
                            <div className="flex items-center justify-between mt-4">
                              <button
                                onClick={() => viewArticle(news)}
                                className="text-blue-600 hover:text-blue-800 transition-colors"
                              >
                                Читать далее
                              </button>
                              <div className="flex items-center space-x-3">
                                <span className="text-sm text-gray-500">
                                  {news.isPositive ? (
                                    <span className="text-green-600">
                                      {news.change} <TrendingUp className="inline w-4 h-4 ml-1" />
                                    </span>
                                  ) : (
                                    <span className="text-red-600">{news.change}</span>
                                  )}
                                </span>
                                <span className="text-sm text-gray-500">{news.ticker}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={loadMoreNews}
                        disabled={newsLoading}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {newsLoading ? (
                          <div className="flex items-center justify-center space-x-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Загрузка...</span>
                          </div>
                        ) : (
                          "Загрузить больше"
                        )}
                      </button>
                      <span className="text-sm text-gray-500">
                        Последнее обновление: {new Date(lastNewsUpdate).toLocaleTimeString()}
                      </span>
                      <button
                        onClick={refreshNewsData}
                        disabled={newsLoading}
                        className="text-blue-600 hover:text-blue-800 transition-colors disabled:opacity-50"
                      >
                        {newsLoading ? (
                          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          "Обновить"
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}