// ============================================================
// accordi-stato-regioni-sicurezza-lavoro
// Indice TypeScript dei principali Accordi Stato-Regioni SSL.
// Le schede di sintesi (con frontmatter YAML) sono nei file Markdown
// della cartella /accordi. Non sono i testi integrali degli atti:
// per quelli vale esclusivamente la fonte ufficiale indicata in linkFonte.
// ============================================================

import accordiJson from '../data/accordi.json';

export interface AccordoIndex {
  /** Slug stabile uguale al nome file Markdown senza estensione. */
  id: string;
  /** Numero di repertorio Conferenza Stato-Regioni (es. "59/CSR"). */
  numeroAccordo: string;
  /** Data di sottoscrizione in formato ISO YYYY-MM-DD. */
  data: string;
  /** Materia / oggetto sintetico. */
  materia: string;
  /** Soggetti coinvolti (lavoratori, preposti, ecc.). */
  soggettiCoinvolti: string[];
  /** Riferimento alla pubblicazione in Gazzetta Ufficiale. */
  pubblicazioneGU: string;
  /** URL alla fonte ufficiale (statoregioni.it o gazzettaufficiale.it). */
  linkFonte: string;
  /** Percorso relativo del file Markdown con il testo strutturato. */
  fileMd: string;
  /** True se l’accordo è ancora vigente. */
  vigente: boolean;
  /** ID dell’accordo che lo sostituisce (null se nessuno). */
  supersedutoDa: string | null;
  /** Data di entrata in vigore in formato ISO, quando determinata. */
  entrataInVigore?: string;
  /** Data ISO da cui l’accordo è abrogato (null se vigente). */
  abrogatoDal?: string | null;
  /** Nota che indica da quale atto e a che titolo è stato abrogato. */
  notaAbrogazione?: string | null;
  /** Numeri di repertorio degli accordi che questo atto abroga. */
  abroga?: string[];
  /** URL della pagina ministeriale, quando disponibile. */
  linkMinistero?: string;
}

export const ACCORDI: ReadonlyArray<AccordoIndex> = accordiJson as AccordoIndex[];

export function getAccordoById(id: string): AccordoIndex | undefined {
  return ACCORDI.find((a) => a.id === id);
}

export function getAccordiBySoggetto(soggetto: string): AccordoIndex[] {
  return ACCORDI.filter((a) =>
    a.soggettiCoinvolti.some((s) => s.toLowerCase() === soggetto.toLowerCase()),
  );
}

export function getAccordiVigenti(): AccordoIndex[] {
  return ACCORDI.filter((a) => a.vigente);
}

export function getAccordiAbrogati(): AccordoIndex[] {
  return ACCORDI.filter((a) => !a.vigente);
}
