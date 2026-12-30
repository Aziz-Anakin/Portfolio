import { useState } from 'react'
import { motion } from 'motion/react'
import { PARCOURS } from '../data/parcours'
import Section from '../components/Section.tsx'
import SectionTitle from '../components/SectionTitle.tsx'
import Stack from '../components/Stack.tsx'
import { CardLabel } from '../components/ui/card.tsx'

// Du plus récent au plus ancien : le Bachelor est la première carte, celle du dessus.
const FORMATIONS = PARCOURS.filter((step) => step.kind === 'Formation')
const pad = (n: number) => String(n).padStart(2, '0')

// Une carte de la pile : logo de l'école sur pastille blanche, diplôme, école, précisions.
function FormationCard({ f }: { f: (typeof FORMATIONS)[number] }) {
  return (
    <div className="card-glow flex h-full flex-col border border-line bg-panel p-5 sm:p-7">
      <CardLabel aside={f.current && <span className="bg-azure px-2 py-0.5 text-white">En cours</span>}>{f.years}</CardLabel>
      <div className="mt-4 flex min-h-0 flex-1 items-center justify-center">
        <img src={f.logo} alt="" loading="lazy" decoding="async" draggable={false} className={`h-3/4 object-contain ${f.logoOnLight ? 'bg-white p-3' : 'w-3/4 brightness-0 invert'}`} />
      </div>
      <h3 className="mt-5 font-anton text-3xl uppercase leading-tight tracking-wide">{f.title}</h3>
      <p className="mt-2 font-mono text-xs uppercase tracking-wider">{f.place}</p>
      <ul className="mt-4 space-y-1.5 text-sm leading-relaxed">
        {f.points.map((point: string) => (
          <li key={point} className="flex gap-3">
            <span aria-hidden="true" className="text-bright">—</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

// La formation en pile de cartes (React Bits « Stack ») : on touche ou on fait glisser la carte du dessus.
function Formation() {
  const [active, setActive] = useState(0)
  const current = FORMATIONS[active]

  return (
    <Section id="formation">
      <SectionTitle level={5}>Formation</SectionTitle>
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div data-build="skip" className="flex items-center gap-4 lg:col-span-4 lg:block">
          <p className="shrink-0 font-anton text-[clamp(2.5rem,9vw,7rem)] leading-none tracking-wide">
            <motion.span key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-block">
              {pad(active + 1)}
            </motion.span>
            <span className="ml-3 align-top font-mono text-xs tracking-widest">/ {pad(FORMATIONS.length)}</span>
          </p>
          <motion.p key={current.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lg font-semibold lg:mt-4 lg:text-xl leading-snug">
            {current.title}
          </motion.p>
          <p className="mt-6 hidden font-mono text-xs uppercase tracking-widest lg:block">Touche ou fais glisser la carte</p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {/* La taille vient du conteneur : Stack remplit 100 % de sa largeur et de sa hauteur */}
          <div data-build="solid" className="mx-auto h-[25rem] w-full sm:h-[clamp(27rem,62vh,31rem)] max-w-[36rem]">
            <Stack
              cards={FORMATIONS.map((f) => (
                <FormationCard key={f.years + f.title} f={f} />
              ))}
              layout="fan"
              visible={FORMATIONS.length}
              spread={0.6}
              radius={0}
              shadow={false}
              sendToBackOnClick
              onChange={setActive}
            />
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Formation
