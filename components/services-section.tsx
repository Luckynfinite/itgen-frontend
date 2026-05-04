import {
  AppWindow,
  BrainCircuit,
  Briefcase,
  CloudCog,
  Palette,
  ShieldCheck,
} from "lucide-react"

const services = [
  {
    icon: AppWindow,
    title: "Product engineering",
    description:
      "Applications web, portails metier et plateformes digitales concus pour durer.",
    tag: "Build",
  },
  {
    icon: CloudCog,
    title: "Cloud & DevOps",
    description:
      "Infrastructure, automatisation et fiabilite pour soutenir la croissance de vos produits.",
    tag: "Scale",
  },
  {
    icon: BrainCircuit,
    title: "Data & AI",
    description:
      "Valorisation de la donnee, automatisations et cas d'usage IA utiles au metier.",
    tag: "Intelligence",
  },
  {
    icon: Palette,
    title: "UX / UI design",
    description:
      "Parcours plus fluides, interfaces plus claires et experiences plus credibles.",
    tag: "Experience",
  },
  {
    icon: Briefcase,
    title: "Renfort d'equipe",
    description:
      "Talents selectionnes pour accelerer vos projets avec un cadre de collaboration net.",
    tag: "Talent",
  },
  {
    icon: ShieldCheck,
    title: "Qualite & securite",
    description:
      "Bonnes pratiques, maintenabilite et vigilance sur les sujets critiques de production.",
    tag: "Trust",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-28">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
            Expertises
          </div>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Des expertises concretes pour construire, faire evoluer et fiabiliser vos produits.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
            Nous intervenons au bon niveau, depuis le cadrage jusqu&apos;a la
            mise en production, avec une attention forte sur la clarte
            fonctionnelle et la qualite du delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.title}
                className="group rounded-[30px] border border-white/70 bg-white/82 p-7 shadow-[0_30px_100px_-55px_rgba(20,44,88,0.35)] backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-secondary/20 bg-secondary/15 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-secondary-foreground">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
