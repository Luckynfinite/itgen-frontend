import { Clock3, Handshake, Layers3, ShieldCheck } from "lucide-react"

const reasons = [
  {
    icon: Layers3,
    title: "Une approche plus structuree",
    description:
      "Nous clarifions le cadre, les priorites et les livrables pour faire gagner du temps a vos equipes.",
  },
  {
    icon: Clock3,
    title: "Un rythme de delivery regulier",
    description:
      "L'avancement est visible, les decisions sont tracees et les arbitrages arrivent au bon moment.",
  },
  {
    icon: ShieldCheck,
    title: "Des fondations plus fiables",
    description:
      "Nous privilegions la qualite technique, la securite et la maintenabilite plutot qu'un effet cosmetique.",
  },
  {
    icon: Handshake,
    title: "Une collaboration claire",
    description:
      "ITGEN s'integre a vos modes de travail sans complexifier inutilement le projet ni la communication.",
  },
]

export function WhyUsSection() {
  return (
    <section className="py-16 md:py-28">
      <div className="page-shell">
        <div className="grid gap-8 xl:grid-cols-[0.78fr_1.22fr] xl:items-start">
          <div className="max-w-2xl">
            <div className="inline-flex rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
              Pourquoi ITGEN
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              Un partenaire operationnel, pas juste un prestataire de plus.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Nous sommes choisis lorsque le projet a besoin de clarte, d&apos;un
              bon niveau d&apos;execution et d&apos;une collaboration capable de tenir la
              distance.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon

              return (
                <div
                  key={reason.title}
                  className="rounded-[28px] border border-white/70 bg-white/82 p-6 shadow-[0_26px_80px_-58px_rgba(20,44,88,0.35)] backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/18 text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">
                    {reason.description}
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
