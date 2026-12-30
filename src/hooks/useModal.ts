import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

// Comportement commun aux fenêtres modales : focus placé dans la fenêtre puis rendu à l'élément d'origine,
// Tab qui boucle à l'intérieur, Échap pour fermer, page derrière figée. `ref` se pose sur le panneau.
export default function useModal(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  }, [onClose])

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const items = () => [...(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter((el) => el.offsetParent !== null)
    items()[0]?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close.current()
      if (e.key !== 'Tab') return
      const list = items()
      const first = list[0]
      const last = list[list.length - 1]
      const inside = ref.current?.contains(document.activeElement)
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    // Le verrou se pose sur <html> : un `overflow:hidden` sur <body> casse le `sticky` de l'en-tête.
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      root.style.overflow = prevOverflow
      opener?.focus()
    }
  }, [])

  return ref
}
