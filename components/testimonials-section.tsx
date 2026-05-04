import { MessagesSquare, Quote, ShieldCheck, TimerReset } from "lucide-react"

import { LogoIcon } from "@/components/logo"

const trustSignals = [
  {
    icon: MessagesSquare,
    title: "Communication claire",
    text: "Des echanges fluides, des attentes clarifiees et peu de bruit inutile dans le projet.",
  },
  {
    icon: TimerReset,
    title: "Suivi regulier",
    text: "Un rythme de travail lisible avec un point d'avancement utile pour les decisionnaires.",
  },
  {
    icon: ShieldCheck,
    title: "Execution responsable",
    text: "Des choix faits pour la stabilite du produit, pas seulement pour aller vite une fois.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-28">
      <div className="page-shell">
        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[34px] border border-white/70 bg-white/84 p-8 shadow-[0_35px_120px_-65px_rgba(18,158,119,0.45)] backdrop-blur md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/12 text-primary">
              <Quote className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              Ce que nos clients retiennent le plus.
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground">
              &quot;ITGEN a su transformer notre besoin en trajectoire de travail
              claire. L&apos;equipe a apporte de la structure, un vrai sens de la
              priorisation et une execution technique fiable.&quot;
            </p>

            <div className="mt-8 flex items-center gap-4">
              <LogoIcon className="size-11" />
              <div>
                <p className="font-semibold text-foreground">Donald Leroc</p>
                <p className="text-sm text-muted-foreground">
                  Direction de projet, Leroc Conseil
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {trustSignals.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-[28px] border border-white/70 bg-white/82 p-6 shadow-[0_24px_80px_-58px_rgba(44,123,255,0.35)] backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/18 text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
