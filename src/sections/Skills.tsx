import { SKILL_GROUPS } from '../data/skills'
import Section from '../components/Section.tsx'
import SectionTitle from '../components/SectionTitle.tsx'
import LogoLoop from '../components/LogoLoop.tsx'
import { TECH } from '../data/tech'
import useMediaQuery from '../hooks/useMediaQuery.ts'

// Un logo du carrousel : l'image (blanche si le logo d'origine est noir), ou l'initiale ; le nom est
// affiché dessous par LogoLoop (`labels="below"`).
function logoOf(name: string) {
  const tech = TECH[name]
  const node = tech?.logo ? (
    <img src={tech.logo} alt="" draggable={false} className={`h-full w-auto max-w-none object-contain ${tech.invert ? 'brightness-0 invert' : ''}`} />
  ) : (
    <span className="font-anton text-3xl">{name[0]}</span>
  )
  return { node, title: name, ariaLabel: name }
}

const LOGOS = SKILL_GROUPS.flatMap((g) => g.items).map(logoOf)

// Compétences : carrousel de logos (React Bits « Logo Loop »), qui tourne tout seul, se fait glisser et se met en
// pause au survol. La liste est dans data/skills.js.
function Skills() {
  const phone = useMediaQuery('(max-width: 639px)')
  const props = { logoHeight: phone ? 36 : 52, gap: phone ? 44 : 72, labels: 'below' as const, fadeOut: true, fadeOutWidth: 0.1, speed: 70, pauseOnHover: true, scaleOnHover: true }
  return (
    <Section id="skills">
      <SectionTitle level={4}>Compétences</SectionTitle>
      <div data-build="solid" className="border-y border-line py-6 md:py-8">
        <LogoLoop {...props} logos={LOGOS} direction="left" ariaLabel="Compétences" />
      </div>
    </Section>
  )
}

export default Skills
