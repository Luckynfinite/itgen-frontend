import { Compass, Rocket, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: Compass,
    title: "Clarte",
    description:
      "Nous privilegions les objectifs lisibles, les decisions explicites et les livrables comprenables.",
  },
  {
    icon: Rocket,
    title: "Efficacite",
    description:
      "La rapidite compte, mais elle doit s'appuyer sur une execution propre et soutenable.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilite",
    description:
      "Nous cherchons des solutions solides, utiles et maintenables plutot qu'un simple effet de surface.",
  },
]

export function ValuesSection() {
  return (
    <section className="py-16 md:py-28">
      <div className="page-shell">
        <div className="overflow-hidden rounded-[34px] border border-white/70 bg-white/82 p-8 shadow-[0_32px_100px_-62px_rgba(44,123,255,0.45)] backdrop-blur md:p-10 xl:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
              Valeurs
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              Une facon de travailler plus exigeante, plus calme et plus durable.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="rounded-[28px] border border-border/70 bg-background/80 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/18 text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">
                    {value.description}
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
