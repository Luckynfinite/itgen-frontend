import { ArrowRight, CheckCircle2, Code2 } from "lucide-react"

import { Button } from "@/components/ui/button"

const recruitingPoints = [
  "Profils operationnels rapidement mobilisables",
  "Manager dedie pour fluidifier le suivi",
  "Integration simple dans votre organisation",
]

export function RecruitingSection() {
  return (
    <section className="py-16 md:py-28">
      <div className="page-shell">
        <div className="overflow-hidden rounded-[34px] border border-primary/15 bg-[linear-gradient(135deg,rgba(18,158,119,0.16),rgba(44,123,255,0.12))] p-8 shadow-[0_36px_120px_-65px_rgba(18,158,119,0.52)] md:p-10 xl:p-12">
          <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:items-center">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/80 text-primary shadow-sm">
                <Code2 className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                Besoin de renforcer une equipe ou d&apos;accelerer un chantier critique ?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                ITGEN peut mobiliser des profils adaptes a votre contexte avec
                un cadre de collaboration clair, une communication simple et un
                vrai souci de continute dans le delivery.
              </p>
            </div>

            <div className="rounded-[30px] border border-white/70 bg-white/82 p-7 shadow-[0_28px_90px_-60px_rgba(20,44,88,0.35)] backdrop-blur">
              <div className="space-y-4">
                {recruitingPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm leading-7 text-foreground md:text-base">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-6 shadow-[0_18px_40px_-18px_rgba(18,158,119,0.65)]">
                  <a href="mailto:contact@itgen.mg">
                    Nous contacter
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-white/70 bg-white/80 px-6 shadow-sm backdrop-blur">
                  <a href="tel:+261343246044">Parler de votre besoin</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
