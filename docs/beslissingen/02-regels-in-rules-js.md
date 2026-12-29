# Regels in `rules.js`

**Keuze:** De controles en deadline-regels staan apart in `rules.js`.

**Waarom:** Zo staan de regels los van de code die de pagina en taken afhandelt. De regels kunnen apart worden getest.

**Gevolg:** `script.js` gebruikt de regels uit `rules.js`; wijzigingen aan regels hoeven niet door de pagina-code heen.
