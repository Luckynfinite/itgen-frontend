"use client"

import Link from "next/link"
import React from "react"
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Menu,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from "lucide-react"

import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"

const menuItems = [
  { name: "Services", href: "#services" },
  { name: "A propos", href: "#about" },
  { name: "Equipe", href: "#team" },
  { name: "Contact", href: "#contact" },
]

const heroHighlights = [
  "Pilotage dedie",
  "Delivery fiable",
  "Equipes adaptables",
]

const focusCards = [
  {
    icon: Workflow,
    title: "Cadre de delivery lisible",
    text: "Chaque mission avance avec des priorites claires, un rythme stable et un suivi concret.",
  },
  {
    icon: ShieldCheck,
    title: "Qualite et securite",
    text: "Nous concevons des solutions robustes, maintenables et alignees avec vos enjeux metier.",
  },
  {
    icon: Globe2,
    title: "Execution locale et internationale",
    text: "Base a Madagascar, ITGEN accompagne des equipes et des projets a differentes echelles.",
  },
  {
    icon: Sparkles,
    title: "UX plus nette",
    text: "Des interfaces plus modernes, plus rassurantes et plus simples a utiliser au quotidien.",
  },
]

export default function HeroSection() {
  const [menuState, setMenuState] = React.useState(false)

  return (
    <>
      <header>
        <nav
          data-state={menuState ? "active" : undefined}
          className="fixed inset-x-0 top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl">
          <div className="page-shell">
            <div className="flex flex-wrap items-center justify-between gap-6 py-4 lg:gap-0">
              <div className="flex w-full items-center justify-between lg:w-auto">
                <Link
                  href="/"
                  aria-label="Accueil"
                  className="flex items-center">
                  <Logo />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuState(!menuState)}
                  aria-label={menuState ? "Fermer le menu" : "Ouvrir le menu"}
                  className="relative z-20 -m-2.5 -mr-3 block rounded-full p-2.5 text-foreground lg:hidden">
                  <Menu className="m-auto size-6 duration-200 in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0" />
                  <X className="absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100" />
                </button>
              </div>

              <div className="bg-background/90 mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-[28px] border border-white/70 p-6 shadow-[0_30px_100px_-55px_rgba(18,158,119,0.45)] backdrop-blur xl:shadow-[0_30px_100px_-55px_rgba(44,123,255,0.35)] in-data-[state=active]:block md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                <div className="lg:pr-4">
                  <ul className="space-y-6 text-base lg:flex lg:gap-8 lg:space-y-0 lg:text-sm">
                    {menuItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuState(false)}
                          className="block text-muted-foreground duration-150 hover:text-foreground">
                          <span>{item.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex w-full flex-col gap-3 sm:flex-row md:w-fit lg:border-l lg:border-border/80 lg:pl-6">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="rounded-full border-white/70 bg-white/75 px-4 shadow-sm backdrop-blur">
                    <Link href="tel:+261343246044">
                      <PhoneCall className="mr-1 h-4 w-4" />
                      <span>Appeler</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className="rounded-full px-4 shadow-lg shadow-primary/20">
                    <Link href="mailto:contact@itgen.mg">
                      <span>Parler a un expert</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute left-[-12rem] top-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-[-10rem] top-24 h-80 w-80 rounded-full bg-secondary/40 blur-3xl" />
        <div className="page-shell pb-18 pt-8 md:pb-24">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
                <Sparkles className="size-3.5" />
                Conseil, build &amp; talent delivery
              </div>

              <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-tight text-foreground md:text-5xl xl:text-7xl">
                ITGEN structure, accelere et securise vos projets digitaux.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                Nous accompagnons les entreprises dans la conception produit,
                le developpement, le cloud, la data et le renfort d&apos;equipe,
                avec une execution claire et une experience utilisateur plus
                exigeante.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  asChild
                  className="h-11 rounded-full px-6 text-sm shadow-[0_20px_50px_-20px_rgba(18,158,119,0.75)]">
                  <Link href="mailto:contact@itgen.mg">
                    Demarrer une discussion
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="h-11 rounded-full border-white/70 bg-white/80 px-6 shadow-sm backdrop-blur">
                  <Link href="#services">Explorer les expertises</Link>
                </Button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_24px_60px_-42px_rgba(20,44,88,0.5)] backdrop-blur">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-x-10 top-6 h-52 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/82 p-7 shadow-[0_40px_130px_-60px_rgba(18,158,119,0.5)] backdrop-blur xl:p-8">
                <div className="inline-flex rounded-full border border-secondary/20 bg-secondary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-secondary-foreground">
                  Vision delivery
                </div>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                  Une execution lisible, avec le bon niveau d&apos;exigence.
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  ITGEN aide vos equipes a avancer plus vite sans perdre en
                  clarte, en qualite ni en experience utilisateur.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {focusCards.map((card) => {
                    const Icon = card.icon
                    return (
                      <div
                        key={card.title}
                        className="rounded-[24px] border border-border/70 bg-background/80 p-5 shadow-[0_24px_50px_-40px_rgba(44,123,255,0.35)]">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-foreground">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {card.text}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-7 rounded-[28px] bg-foreground px-6 py-5 text-background">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-background/70">
                        Base operationnelle
                      </p>
                      <p className="mt-2 text-lg font-semibold">
                        Fianarantsoa, Madagascar
                      </p>
                    </div>
                    <div className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-background/80">
                      Accompagnement local &amp; international
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
