import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PROJECTS } from '../src/data/projects'
import { PROFILE } from '../src/data/profile'
import { TECH } from '../src/data/tech'
import { answer, MENU } from '../src/data/assistant'

describe('projets', () => {
  it('présente les quatre études de cas, complètes', () => {
    expect(PROJECTS.map((p) => p.id)).toEqual(['kaiju', 'maison-atlas', 'mdt', 'mycodii'])
    for (const p of PROJECTS) {
      expect(p.features.length, p.id).toBeGreaterThan(0)
      expect(p.architecture.length, p.id).toBeGreaterThan(1)
      expect(p.challenges.length, p.id).toBeGreaterThan(0)
      // Une légende par capture.
      expect(p.visual.images.length, p.id).toBe(p.visual.captions.length)
    }
  })

  it('ne lie le code que des dépôts publics', () => {
    expect(PROJECTS.filter((p) => p.links.code).map((p) => p.id)).toEqual(['kaiju'])
  })

  it('connaît chaque technologie citée', () => {
    for (const name of PROJECTS.flatMap((p) => p.stack)) expect(TECH[name], name).toBeDefined()
  })

})

describe('positionnement', () => {
  it('affiche le stage et l’alternance', () => {
    expect(PROFILE.availability).toMatch(/avril à juillet 2027.*2027-2028/)
    expect(PROFILE.openings).toHaveLength(2)
  })

  it('ne se présente jamais comme expert ou senior', () => {
    const texts = JSON.stringify([PROFILE, PROJECTS]) + readFileSync('index.html', 'utf8')
    expect(texts).not.toMatch(/\b(expert|senior|avancée?)\b/i)
  })

  it('ne publie aucun numéro de téléphone', () => {
    const texts = JSON.stringify([PROFILE, PROJECTS]) + readFileSync('index.html', 'utf8')
    expect(texts).not.toMatch(/(\+33|\b0)\s?[67](\s?\d{2}){4}/)
  })
})

describe('assistant', () => {
  it('répond à chaque question du menu', () => {
    for (const { q } of MENU) expect(answer(q).text, q).not.toMatch(/je ne sais pas/)
  })

  it('décrit un projet cité par son nom', () => {
    expect(answer('parle-moi de kaiju').text).toContain('Kaiju')
  })
})
