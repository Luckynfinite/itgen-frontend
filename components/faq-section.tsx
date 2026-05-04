import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Comment travaillez-vous au debut d'une mission ?",
    answer:
      "Nous commencons par clarifier le contexte, les objectifs, les priorites et les points de risque. Cela permet de lancer la mission sur une base plus propre et d'eviter les malentendus pendant l'execution.",
  },
  {
    question: "Pouvez-vous intervenir en renfort d'une equipe deja en place ?",
    answer:
      "Oui. ITGEN peut intervenir en appui d'une equipe existante, sur un sujet technique cible ou sur un besoin plus global de delivery, avec un mode de collaboration adapte a votre organisation.",
  },
  {
    question: "Quels types d'expertises mobilisez-vous ?",
    answer:
      "Nous intervenons principalement sur le product engineering, le cloud, le DevOps, la data, l'UX / UI et le renfort d'equipe pour les projets numeriques.",
  },
  {
    question: "Comment suivez-vous l'avancement ?",
    answer:
      "Nous privilegions un pilotage simple : points reguliers, visibilite sur les priorites, arbitrages explicites et livrables concrets a chaque etape utile.",
  },
  {
    question: "Travaillez-vous uniquement depuis Madagascar ?",
    answer:
      "Notre base operationnelle est a Fianarantsoa, mais nous accompagnons aussi des projets et des equipes a distance avec un cadre de travail adapte.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-16 md:py-28">
      <div className="page-shell">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <div className="inline-flex rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-primary">
              FAQ
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              Les questions que l&apos;on nous pose le plus souvent.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Quelques reperes pour comprendre notre facon de travailler et le
              type d&apos;accompagnement que nous proposons.
            </p>
          </div>

          <Accordion type="single" collapsible className="mt-10 gap-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="rounded-[26px] border border-white/70 bg-white/82 px-6 shadow-[0_24px_80px_-58px_rgba(20,44,88,0.28)] backdrop-blur">
                <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-7 text-muted-foreground md:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
