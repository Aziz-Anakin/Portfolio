// Identité et liens : une seule source pour l'en-tête, l'accueil, le contact et le pied de page.
export const PROFILE = {
  name: 'Yanis Mdoughy',
  role: 'Développeur Full-Stack Junior',
  city: 'Paris',
  email: 'yanis.mdoughy@outlook.fr',
  github: { label: 'Aziz-Anakin', href: 'https://github.com/Aziz-Anakin' },
  linkedin: { label: 'yanis-mdoughy', href: 'https://linkedin.com/in/yanis-mdoughy-558a1028b/' },
  school: { label: 'Epitech Paris', href: 'https://www.epitech.eu/ecole-informatique-paris/' },
  availability: 'Stage de 4 mois, avril à juillet 2027, puis alternance en 2027-2028',
  // Technologies mises en avant sur l'accueil (noms définis dans data/tech.js).
  mainStack: ['React', 'TypeScript', 'Node.js', 'NestJS', 'Vue.js', 'PostgreSQL'],
  // Les deux recherches, affichées sur l’accueil et le contact.
  openings: [
    { label: 'Stage · 4 mois', when: 'Avril à juillet 2027' },
    { label: 'Alternance', when: '2027 – 2028' },
  ],
}
