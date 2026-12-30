import { createContext, useContext } from 'react'

export const Lang = createContext('de')

/* t({ de, en }) returns the text for the current language. */
export function useT() {
  const lang = useContext(Lang)
  return (text) => (typeof text === 'string' ? text : text[lang])
}
