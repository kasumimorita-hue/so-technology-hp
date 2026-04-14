import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  Cpu,
  Globe,
  Menu,
  X,
  Zap,
} from 'lucide-react'

const navItems = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Service', href: '#message' },
  { label: 'Case', href: '#news' },
  { label: 'Careers', href: '#footer' },
  { label: 'Company', href: '#footer' },
]

const newsItems = [
  {
    date: '2024.05.15',
    category: 'Product',
    title: 'Lisketの新機能「AIレポート生成アシスタント」をリリースしました。',
  },
  {
    date: '2024.05.10',
    category: 'Event',
    title: 'DXサミット2024に出展いたします。',
  },
  {
    date: '2024.04.28',
    category: 'Release',
    title: 'ATOMがInstagram広告の最新APIに対応しました。',
  },
]

const stats = [
  { label: 'Founded', value: '2013' },
  { label: 'Partner Companies', value: '2,000+' },
  { label: 'Employees', value: '150+' },
  { label: 'Growth Rate', value: '145%' },
]

const services = [
  {
    icon: BarChart3,
    title: 'Lisket',
    description:
      'リスティング広告の運用を劇的に効率化。レポート作成から運用管理まで、一気通貫でサポートするSaaSプラットフォーム。',
    tags: ['Ad Operations', 'Efficiency', 'SaaS'],
  },
  {
    icon: Cpu,
    title: 'ATOM',
    description:
      '広告運用の自動化を実現。多媒体のデータを集約し、最適なパフォーマンス管理を可能にするシステムソリューション。',
    tags: ['Automation', 'Data Analysis', 'Enterprise'],
  },
  {
    icon: Globe,
    title: 'DX Support',
    description:
      '地方企業のDX化を伴走型で支援。ITスキルの教育からシステム導入まで、持続可能な成長基盤を構築します。',
    tags: ['DX Consulting', 'Regional Growth', 'Education'],
  },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 py-3 shadow-sm backdrop-blur-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-indigo-900">
            <span className="text-xs font-bold text-white">SO</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-indigo-950">
            SO Technology
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#footer"
            className="rounded-full bg-indigo-900 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-800"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-4 border-t border-slate-100 bg-white p-6 shadow-xl md:hidden">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-lg font-bold text-slate-800"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#footer"
            className="rounded-xl bg-indigo-900 py-4 text-center font-bold text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            お問い合わせ
          </a>
        </div>
      )}
    </nav>
  )
}

const Hero = () => (
  <section
    id="top"
    className="relative flex min-h-screen items-center overflow-hidden bg-slate-50 pt-20"
  >
    <div className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-10">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>
    </div>

    <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
      <div className="max-w-3xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          <Zap className="h-3 w-3" />
          <span>Marketing x Technology</span>
        </div>
        <h1 className="mb-8 text-5xl leading-[1.1] font-black text-indigo-950 md:text-7xl">
          テクノロジーで、
          <br />
          挑戦のインフラを。
        </h1>
        <p className="mb-10 max-w-xl text-lg leading-relaxed text-slate-600">
          日本全国の企業の成長を加速させるために。
          <br />
          最先端のアドテクノロジーとDXソリューションを提供し、マーケティングの可能性を広げ続けます。
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="#solutions"
            className="group flex items-center justify-center gap-2 rounded-full bg-indigo-900 px-8 py-4 font-bold text-white transition-all hover:bg-indigo-800"
          >
            サービスを見る
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#message"
            className="rounded-full border border-slate-200 bg-white px-8 py-4 text-center font-bold text-indigo-900 transition-all hover:bg-slate-50"
          >
            会社概要
          </a>
        </div>
      </div>
    </div>

    <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
      <div className="h-12 w-px bg-gradient-to-b from-indigo-900/50 to-transparent" />
    </div>
  </section>
)

const ServiceCard = ({ icon: Icon, title, description, tags }) => (
  <div className="group rounded-3xl border border-slate-100 bg-white p-8 transition-all hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100/50">
    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 transition-colors group-hover:bg-indigo-600">
      <Icon className="h-7 w-7 text-indigo-900 transition-colors group-hover:text-white" />
    </div>
    <h3 className="mb-3 text-xl font-bold text-indigo-950">{title}</h3>
    <p className="mb-6 text-sm leading-relaxed text-slate-500">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded bg-slate-50 px-2 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
)

const Solutions = () => (
  <section id="solutions" className="bg-white py-24">
    <div className="mx-auto max-w-7xl px-6">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="mb-4 text-xs font-black tracking-widest text-indigo-600 uppercase">
            Our Solutions
          </h2>
          <p className="text-3xl font-bold text-indigo-950 md:text-4xl">
            ビジネスの成長を支援する
            <br />
            強力なプラットフォーム
          </p>
        </div>
        <p className="mb-2 max-w-md text-sm text-slate-500">
          私たちは現場の課題に寄り添い、実効性の高いツールを開発しています。煩雑な業務を自動化し、クリエイティブな時間を創出します。
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </div>
  </section>
)

const Stats = () => (
  <section className="relative overflow-hidden bg-indigo-950 py-20 text-white">
    <div className="absolute inset-0 opacity-5">
      <div className="h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
    </div>
    <div className="relative z-10 mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="mb-2 text-3xl font-black md:text-5xl">{stat.value}</div>
            <div className="text-xs font-bold tracking-widest text-indigo-300 uppercase">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const Footer = () => (
  <footer id="footer" className="bg-slate-50 pb-10 pt-20">
    <div className="mx-auto max-w-7xl px-6">
      <div className="mb-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-6 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-indigo-900">
              <span className="text-xs font-bold text-white">SO</span>
            </div>
            <span className="text-xl font-bold tracking-tighter text-indigo-950">
              SO Technology
            </span>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-slate-500">
            ソウルドアウトグループ
            <br />
            テクノロジーで、日本の隅々まで、
            <br />
            挑戦のインフラを。
          </p>
          <div className="flex gap-4">
            <div className="h-8 w-8 cursor-pointer rounded-full bg-slate-200 transition-colors hover:bg-indigo-600" />
            <div className="h-8 w-8 cursor-pointer rounded-full bg-slate-200 transition-colors hover:bg-indigo-600" />
          </div>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-indigo-950">Services</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li>
              <a href="#solutions" className="hover:text-indigo-600">
                Lisket
              </a>
            </li>
            <li>
              <a href="#solutions" className="hover:text-indigo-600">
                ATOM
              </a>
            </li>
            <li>
              <a href="#solutions" className="hover:text-indigo-600">
                DX Consulting
              </a>
            </li>
            <li>
              <a href="#solutions" className="hover:text-indigo-600">
                Marketing Support
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-indigo-950">Company</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li>
              <a href="#message" className="hover:text-indigo-600">
                About Us
              </a>
            </li>
            <li>
              <a href="#message" className="hover:text-indigo-600">
                Message
              </a>
            </li>
            <li>
              <a href="#news" className="hover:text-indigo-600">
                News
              </a>
            </li>
            <li>
              <a href="#footer" className="hover:text-indigo-600">
                Careers
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-indigo-950">Contact</h4>
          <p className="mb-4 text-sm text-slate-500">
            サービスに関するお問い合わせや、採用についてはこちらから。
          </p>
          <a
            href="mailto:hello@example.com"
            className="flex items-center gap-2 font-bold text-indigo-600 transition-all hover:gap-3"
          >
            Contact Form <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-10 md:flex-row">
        <p className="text-xs text-slate-400">
          © 2024 SO Technology Inc. All rights reserved.
        </p>
        <div className="flex gap-6 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Information Security</a>
        </div>
      </div>
    </div>
  </footer>
)

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <Hero />
      <Solutions />

      <section id="message" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-[3rem] border border-slate-100 bg-white p-10 shadow-sm md:p-20">
            <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-50" />
            <div className="relative z-10 grid items-center gap-12 md:grid-cols-2">
              <div>
                <h2 className="mb-8 text-3xl leading-tight font-bold text-indigo-950 md:text-5xl">
                  地方・中堅企業の
                  <br />
                  デジタル変革を、
                  <br />
                  加速させる。
                </h2>
                <p className="mb-10 leading-relaxed text-slate-600">
                  私たちは、テクノロジーの力を信じています。どんな場所にいても、どんな規模の企業でも、等しく挑戦できる社会を創るために、使いやすく、強力なソリューションを開発し続けます。
                </p>
                <a
                  href="#footer"
                  className="inline-flex items-center gap-2 border-b-2 border-indigo-600 pb-1 font-bold text-indigo-600"
                >
                  私たちのビジョンについて
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-40 rounded-3xl bg-indigo-900" />
                  <div className="h-60 rounded-3xl bg-slate-100" />
                </div>
                <div className="space-y-4 pt-12">
                  <div className="h-60 rounded-3xl bg-slate-100" />
                  <div className="h-40 rounded-3xl bg-indigo-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      <section id="news" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-indigo-950">News</h2>
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-bold text-slate-400 transition-colors hover:text-indigo-600"
            >
              VIEW ALL <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-0 border-t border-slate-100">
            {newsItems.map((news) => (
              <a
                key={`${news.date}-${news.title}`}
                href="#footer"
                className="group flex flex-col border-b border-slate-100 py-8 transition-all md:flex-row md:items-center"
              >
                <div className="mb-2 flex flex-shrink-0 items-center gap-4 md:mb-0 md:w-64">
                  <span className="font-mono text-sm text-slate-400">{news.date}</span>
                  <span className="rounded border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-400 uppercase transition-colors group-hover:border-indigo-200 group-hover:text-indigo-600">
                    {news.category}
                  </span>
                </div>
                <h3 className="flex-1 font-medium text-slate-800 transition-colors group-hover:text-indigo-600">
                  {news.title}
                </h3>
                <ChevronRight className="hidden h-5 w-5 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-indigo-600 md:block" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
