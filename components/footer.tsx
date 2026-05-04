import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import { LogoIcon } from "@/components/logo"

const quickLinks = [
  { name: "Services", href: "#services" },
  { name: "A propos", href: "#about" },
  { name: "Equipe", href: "#team" },
  { name: "FAQ", href: "#faq" },
]

const expertiseLinks = [
  "Product engineering",
  "Cloud & DevOps",
  "UX / UI design",
  "Data & AI",
]

export default function FooterSection() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,rgba(16,27,42,0.96),rgba(10,19,32,1))] py-16 text-white md:py-24">
      <div className="absolute left-[-8rem] top-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute right-[-8rem] bottom-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />

      <div className="page-shell relative">
        <div className="mb-12 grid gap-12 border-b border-white/10 pb-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <LogoIcon className="size-11" />
              <div>
                <p className="font-heading text-lg font-semibold tracking-[0.32em]">
                  ITGEN
                </p>
                <p className="text-xs uppercase tracking-[0.28em] text-white/60">
                  Digital Engineering
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 md:text-base">
              ITGEN accompagne les entreprises avec une approche plus claire du
              produit, du delivery et du renfort d&apos;equipe. Nous construisons
              des experiences numeriques plus fiables, plus modernes et mieux
              pilotees.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
              Expertises
            </h4>
            <ul className="mt-5 space-y-3">
              {expertiseLinks.map((item) => (
                <li key={item} className="text-sm text-white/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-8 border-b border-white/10 pb-12 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="font-medium text-white">Base operationnelle</p>
              <p className="mt-1 text-sm leading-6 text-white/70">
                Ankofafa, Fianarantsoa
                <br />
                Madagascar
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="font-medium text-white">Email</p>
              <a
                href="mailto:contact@itgen.mg"
                className="mt-1 block text-sm text-white/70 transition-colors hover:text-white">
                contact@itgen.mg
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="font-medium text-white">Telephone</p>
              <a
                href="tel:+261343246044"
                className="mt-1 block text-sm text-white/70 transition-colors hover:text-white">
                +261 34 32 460 44
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 text-sm text-white/55">
          <p>© {currentYear} ITGEN. Tous droits reserves.</p>
        </div>
      </div>
    </footer>
  )
}
