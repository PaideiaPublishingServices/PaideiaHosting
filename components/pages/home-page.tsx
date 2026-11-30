import Link from "next/link"
import Image from "next/image"
import { Check, Server, Database, BookOpen, Code, Shield, Palette, Award, Calendar, ArrowRight, ExternalLink } from "lucide-react"
import { DomainSearch } from "@/components/domain-search"
import { ServiceCard } from "@/components/service-card"
import { TestimonialCard } from "@/components/testimonial-card"
import type { Locale } from "@/lib/i18n/config"
import type { Messages } from "@/lib/i18n/messages"
import { localizedHref } from "@/lib/i18n/routes"
import { formatDate, type PostMeta } from "@/lib/posts"

// Same date formats as the blog index.
const dateLocale: Record<Locale, string> = { en: "es-AR", es: "es-AR", pt: "pt-BR" }

// Names as listed on paideiastudio.net.
const institutions = [
  "UNAM",
  "CONICET",
  "UNED España",
  "Universidad Católica Argentina",
  "Universidad Nacional de Tucumán",
  "Universidad de Piura",
  "PUCMM",
  "Hospital Italiano",
  "El Colegio de Tlaxcala",
  "Editorial CLIE",
]

interface HomePageProps {
  locale: Locale
  t: Messages["home"]
  posts: PostMeta[]
}

export function HomePage({ locale, t, posts }: HomePageProps) {
  const { items } = t.services
  const services = [
    { ...items.ojs, icon: BookOpen, link: localizedHref("ojsHosting", locale) },
    { ...items.omp, icon: BookOpen, link: localizedHref("ompHosting", locale) },
    { ...items.repository, icon: Database, link: localizedHref("repositoryHosting", locale) },
    { ...items.atom, icon: Server, link: localizedHref("atomHosting", locale) },
    { ...items.vps, icon: Server, link: localizedHref("vpsForInstitutions", locale) },
    { ...items.custom, icon: Code, link: localizedHref("customSolutions", locale) },
    { ...items.backup, icon: Shield, link: localizedHref("backupSolutions", locale) },
    { ...items.plugins, icon: Palette, link: "/plugins" },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-blue-50 to-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_500px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    {t.hero.title}
                  </h1>
                  {t.hero.brandLine && (
                    <p className="text-lg font-medium text-gray-600 dark:text-gray-300">{t.hero.brandLine}</p>
                  )}
                  <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    {t.hero.subtitle}
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href="#services"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {t.hero.exploreServices}
                  </Link>
                  <Link
                    href={localizedHref("contact", locale)}
                    className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {t.hero.contactSales}
                  </Link>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <div className="relative">
                  <Image
                    src="/banner-home.jpg?height=400&width=500"
                    width={500}
                    height={400}
                    alt={t.hero.imageAlt}
                    className="rounded-lg object-cover"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1 self-end">
                  {t.hero.photoCredit}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials & Stats */}
        <section className="w-full border-y bg-white py-10">
          <div className="container px-4 md:px-6">
            <ul aria-label={t.credentials.label} className="flex flex-wrap items-center justify-center gap-2">
              {t.credentials.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-blue-50 px-3 py-1 text-xs font-medium text-primary sm:text-sm"
                >
                  <Award className="h-4 w-4 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <dl className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-6 text-center lg:grid-cols-4">
              {t.stats.map((stat) => (
                <div key={stat.value} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</dt>
                  <dd className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t.services.title}</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  {t.services.subtitle}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
              {services.map(({ title, description, icon: Icon, link }) => (
                <ServiceCard
                  key={link}
                  title={title}
                  description={description}
                  icon={<Icon className="h-10 w-10 text-primary" />}
                  link={link}
                  learnMoreLabel={t.services.learnMore}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Open Standards Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-2 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t.standards.title}</h2>
              <p className="max-w-[800px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                {t.standards.subtitle}
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
              {t.standards.items.map((item) => (
                <div key={item.title} className="rounded-lg border bg-background p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  {t.features.title}
                </h2>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                                  {t.features.description}
                </p>
                <ul className="grid gap-4">
                  {t.features.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href={localizedHref("about", locale)}
                    className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {t.features.learnMore}
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=400&fit=crop"
                  width={500}
                  height={400}
                  alt={t.features.imageAlt}
                  className="rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Paideia Studio Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-2 text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">{t.studio.eyebrow}</p>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t.studio.title}</h2>
              <p className="max-w-[800px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                {t.studio.subtitle}
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
              {t.studio.items.map((item) => (
                <div key={item.title} className="flex flex-col rounded-lg border bg-background p-6 shadow-sm">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col items-center gap-1">
              <a
                href="https://paideiastudio.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {t.studio.cta}
                <ExternalLink className="h-4 w-4" />
              </a>
              {t.studio.note && <p className="text-xs text-gray-500">{t.studio.note}</p>}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t.testimonials.title}</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  {t.testimonials.subtitle}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
              {t.testimonials.items.map((item) => (
                <TestimonialCard
                  key={item.author}
                  quote={item.quote}
                  author={item.author}
                  institution={item.institution}
                  country={item.country}
                />
              ))}
            </div>
            {t.testimonials.translatedNote && (
              <p className="-mt-6 mb-6 text-center text-xs text-gray-500">{t.testimonials.translatedNote}</p>
            )}
            {/* Nota de atribución y enlace a Trustpilot */}
          <div 
              className="trustpilot-widget" 
              data-locale="en-US" 
              data-template-id="5419b6a8b0d04a076446a9ad" 
              data-businessunit-id="636a9800c5c1c21fb560f7ee" 
              data-style-height="24px" 
              data-style-width="100%" 
              data-min-review-count="0" 
              data-style-alignment="center"
            >
              <a 
                href="https://www.trustpilot.com/review/paideiastudio.net" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                {t.testimonials.trustpilot}
              </a>
            </div>
            <div className="mx-auto mt-16 max-w-5xl text-center">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">{t.clients.title}</h3>
              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                {institutions.map((name) => (
                  <li key={name} className="text-lg font-semibold text-gray-400 dark:text-gray-500">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Latest Posts Section */}
        {posts.length > 0 && (
          <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-2 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t.blog.title}</h2>
                <p className="max-w-[800px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  {t.blog.subtitle}
                </p>
              </div>
              <div className="mx-auto grid max-w-5xl gap-8 py-12 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col rounded-lg border bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary"
                  >
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.date}>{formatDate(post.date, dateLocale[locale])}</time>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm flex-1 line-clamp-3">{post.description}</p>
                    <span className="mt-4 text-sm font-medium text-primary">{t.blog.readMore}</span>
                  </Link>
                ))}
              </div>
              <div className="flex justify-center">
                <Link
                  href={localizedHref("blog", locale)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  {t.blog.viewAll}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Domain Search Section */}
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{t.domain.title}</h2>
              <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                {t.domain.subtitle}
              </p>
              <DomainSearch
                texts={t.domainSearch}
                pricingHref={localizedHref("pricing", locale)}
                contactHref={localizedHref("contact", locale)}
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t.cta.title}</h2>
                <p className="max-w-[900px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t.cta.subtitle}
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link
                  href={localizedHref("contact", locale)}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-white text-primary px-8 text-sm font-medium shadow transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {t.cta.contact}
                </Link>
                <Link
                  href={localizedHref("pricing", locale)}
                  className="inline-flex h-10 items-center justify-center rounded-md border border-white bg-transparent px-8 text-sm font-medium text-white shadow-sm transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {t.cta.pricing}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

