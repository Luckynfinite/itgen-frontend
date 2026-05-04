import { Button } from "@/components/ui/button"
import { CheckCircle2, Gauge, ScanSearch, Users2 } from "lucide-react"

const operatingModel = [
  {
    icon: ScanSearch,
    title: "Cadrage utile",
    description:
      "Nous partons des objectifs, des risques et des dependances avant de lancer la production.",
  },
  {
    icon: Users2,
    title: "Equipe engagee",
    description:
      "Des profils choisis pour la mission, avec un bon niveau d'autonomie et de communication.",
  },
  {
    icon: Gauge,
    title: "Suivi regulier",
    description:
      "Un pilotage propre avec des points d'avancement concrets et des arbitrages rapides.",
  },
]

const pillars = [
  "Base operationnelle a Fianarantsoa",
  "Intervention sur projets locaux et internationaux",
  "Culture produit, design, cloud et engineering",
]

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-28">
      <div className="page-shell">
        <div className="grid gap-8 xl:grid-cols-[1fr_0.9fr] xl:items-center">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
              A propos
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              ITGEN accompagne les entreprises qui veulent une execution plus nette.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Nous croyons a une approche simple : comprendre l&apos;objectif,
              mobiliser les bonnes expertises et faire progresser le projet avec
              un niveau d&apos;exigence constant sur le produit, la technique et
              l&apos;experience utilisateur.
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Base a Madagascar, ITGEN collabore avec des structures qui
              recherchent un partenaire plus responsable, plus lisible et plus
              utile dans la duree.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-full px-6 shadow-[0_18px_40px_-18px_rgba(18,158,119,0.65)]">
                <a href="mailto:contact@itgen.mg">Prendre contact</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/70 bg-white/80 px-6 shadow-sm backdrop-blur">
                <a href="#team">Voir notre fonctionnement</a>
              </Button>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/82 p-7 shadow-[0_35px_100px_-60px_rgba(20,44,88,0.45)] backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
              Ce qui nous distingue
            </p>
            <div className="mt-6 space-y-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/70 px-4 py-4">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground md:text-base">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TeamSection() {
  return (
    <section id="team" className="py-16 md:py-28">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full border border-secondary/20 bg-secondary/15 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-secondary-foreground">
            Mode de collaboration
          </div>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Une equipe organisee pour cadrer, produire et faire avancer.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
            Notre valeur tient autant a la competence des profils mobilises qu&apos;a
            la qualite du cadre de travail pose autour du projet.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {operatingModel.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="rounded-[28px] border border-white/70 bg-white/82 p-6 shadow-[0_24px_80px_-58px_rgba(20,44,88,0.35)] backdrop-blur">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
