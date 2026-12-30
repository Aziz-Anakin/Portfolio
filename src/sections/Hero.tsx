import { useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import ShapeGrid from '../components/ShapeGrid.tsx'
import SnakeGrid from '../components/game/SnakeGrid.tsx'
import { Button } from '../components/ui/button.tsx'
import useMediaQuery from '../hooks/useMediaQuery.ts'
import cvPdf from '../assets/documents/CV_Yanis_Mdoughy.pdf'

// Accueil : grande bannière en dégradé avec une grille de carrés (React Bits « Shape Grid ») et un serpent qui joue dessus.
function Hero() {
  const reduce = useReducedMotion()
  // Téléphone et tablette : grille plus fine et serpent dans la bande sous les boutons.
  const narrow = useMediaQuery('(max-width: 1023px)')
  const phone = useMediaQuery('(max-width: 639px)')
  const cell = phone ? 32 : narrow ? 40 : 56

  return (
    <section id="home">
      <div className="relative overflow-hidden bg-brand-gradient">
        <div className="absolute inset-0" aria-hidden="true">
          <ShapeGrid
            shape="square"
            cellSize={cell}
            direction="none"
            speed={0}
            lineColor="rgba(255,255,255,0.16)"
            hoverColor="#ffffff"
            fillOpacity={0.22}
            glow={0.2}
            intro={!reduce}
          />
        </div>

        <SnakeGrid cell={cell} below={narrow} />
        <div className="pointer-events-none relative mx-auto max-w-6xl px-5 pb-40 pt-8 sm:pt-12 md:pb-64 md:pt-20 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pb-20 lg:pt-10">
          <div>
          <div data-avoid>
            <h1 className="mt-4 font-anton text-[clamp(3.5rem,min(11vw,14vh),8rem)] uppercase leading-[0.92] tracking-wide">
              Yanis{' '}
              <br />
              Mdoughy
            </h1>
            <p className="mt-5 font-anton text-2xl uppercase tracking-wide sm:text-3xl">{PROFILE.role}</p>
            <p className="mt-4 max-w-2xl font-mono text-xs uppercase leading-relaxed tracking-wider">
              <span className="sr-only">Technologies que j’utilise : </span>
              {PROFILE.mainStack.join(' · ')}
            </p>
          </div>
          <ul data-avoid aria-label="Disponibilités" className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {PROFILE.openings.map((o) => (
              <li key={o.label} data-build="box" className="border border-white/50 bg-black/25 px-3 py-3 sm:px-4">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                  <span aria-hidden="true" className="h-2 w-2 bg-white motion-safe:animate-pulse" />
                  {o.label}
                </span>
                <span className="mt-1 block font-anton text-base sm:text-xl uppercase tracking-wide">{o.when}</span>
              </li>
            ))}
          </ul>
          <div>
            <p className="mt-8 hidden font-mono sm:block text-xs uppercase tracking-widest">
              <span aria-hidden="true" className="animate-blink">▶</span> Press start
            </p>
            <div data-below className="pointer-events-auto mt-6 grid grid-cols-2 gap-3 sm:mt-3 sm:flex sm:flex-wrap">
              <Button asChild variant="light" size="lg" className="col-span-2">
                <a href="#projects">Voir mes projets</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={cvPdf} target="_blank" rel="noreferrer" download="CV_Yanis_Mdoughy.pdf">Mon CV</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </div>
          </div>
          {/* Aperçu immédiat des projets (ordinateur) : une fenêtre qui renvoie vers les études de cas. */}
          <nav data-avoid aria-label="Aperçu des projets" className="pointer-events-auto mt-10 hidden border border-white/40 bg-ink/80 shadow-[12px_12px_0_rgba(20,17,31,0.35)] backdrop-blur lg:mt-0 lg:block">
            <p className="flex items-center justify-between border-b border-white/20 px-4 py-2.5 font-mono text-xs uppercase tracking-widest">
              <span>Mes projets</span>
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="h-2.5 w-2.5 bg-azure" />
                <span className="h-2.5 w-2.5 bg-brand" />
                <span className="h-2.5 w-2.5 bg-pink" />
              </span>
            </p>
            <ul>
              {PROJECTS.map((p) => (
                <li key={p.id} className="border-b border-white/10 last:border-0">
                  <a href="#projects" className="group flex items-center gap-4 px-4 py-3 transition-colors hover:bg-white/10">
                    <img src={p.logo} alt="" width="44" height="44" className="h-11 w-11 shrink-0 object-contain" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-anton text-xl uppercase leading-none tracking-wide">{p.title}</span>
                      <span className="mt-1.5 block truncate font-mono text-xs text-bright">{p.stack.slice(0, 3).join(' · ')}</span>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

    </section>
  )
}

export default Hero
