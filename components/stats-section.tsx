const stats = [
  {
    value: "15+",
    title: "missions accompagnees",
    detail: "Des projets menes avec une logique de resultat et de lisibilite.",
  },
  {
    value: "4+",
    title: "ans d'accompagnement",
    detail: "Une pratique terrain sur des sujets web, cloud, design et delivery.",
  },
  {
    value: "1",
    title: "pilotage responsable",
    detail: "Un interlocuteur qui suit l'avancement et garde le cap sur la mission.",
  },
  {
    value: "Multi",
    title: "expertises mobilisables",
    detail: "Une equipe capable d'intervenir sur plusieurs couches du produit.",
  },
]

export function StatsSection() {
  return (
    <section id="results" className="py-16 md:py-28">
      <div className="page-shell">
        <div className="overflow-hidden rounded-[34px] border border-primary/15 bg-[linear-gradient(135deg,rgba(18,158,119,0.12),rgba(44,123,255,0.12))] p-8 shadow-[0_35px_120px_-65px_rgba(18,158,119,0.55)] md:p-10 xl:p-12">
          <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <div>
              <div className="inline-flex rounded-full border border-white/70 bg-white/75 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
                Repere
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                Un cadre d&apos;execution rassurant pour vos enjeux digitaux.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                Nous cherchons moins a impressionner qu&apos;a faire avancer les
                projets avec un pilotage propre, des choix techniques solides et
                une relation de travail fluide.
              </p>

              <div className="mt-8 rounded-[28px] border border-white/70 bg-white/82 p-6 shadow-[0_24px_80px_-55px_rgba(20,44,88,0.45)] backdrop-blur">
                <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
                  Notre posture
                </p>
                <blockquote className="mt-4 text-lg leading-8 text-foreground">
                  ITGEN aligne conseil, execution et renfort d&apos;equipe pour
                  transformer une intention digitale en projet livrable,
                  maintenable et utile au metier.
                </blockquote>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-[28px] border border-white/70 bg-white/82 p-6 shadow-[0_24px_80px_-55px_rgba(44,123,255,0.4)] backdrop-blur">
                  <p className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                    {stat.value}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {stat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
