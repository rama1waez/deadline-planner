# Deadlineplanner

[Live app](https://rama1waez.github.io/deadline-planner/)  
[Repository](https://github.com/rama1waez/deadline-planner)

## Doel

De app helpt studenten om taken en deadlines per vak bij te houden. Je kunt taken toevoegen, bekijken, bewerken en verwijderen. De taken worden in je browser bewaard, ook als je de pagina opnieuw laadt.

## Sterk punt

De app controleert deadlines. Een lege taak en een datum vóór vandaag zijn niet geldig. Vandaag is wel geldig. Een deadline van vandaag tot en met drie dagen later krijgt het label **DRINGEND**.

## De app starten

Open `index.html` in een webbrowser. De app heeft geen server nodig.

## Testen

Open een terminal in de hoofdmap van het project en voer uit:

```sh
node --test
```

## Bestanden

| Bestand | Taak | Gebruikt |
|---|---|---|
| `README.md` | Legt het project en het gebruik uit. | Informatie uit de projectbestanden en `docs/specificatie.md`. |
| `.gitignore` | Zorgt dat `node_modules/` en `.env` niet door Git worden bijgehouden. | Geen andere projectbestanden. |
| `LICENSE` | Bevat de MIT-licentie. | Geen andere projectbestanden. |
| `index.html` | Bevat de pagina en het formulier voor taken, vakken en datums. | `style.css`, `rules.js` en `script.js`. |
| `rules.js` | Bevat controles voor lege taken, ongeldige datums en dringende deadlines. | Wordt geladen door `index.html` en getest door `tests/rules.test.js`. |
| `script.js` | Voegt taken toe, toont ze, laat ze bewerken en verwijderen, en bewaart ze in de browser. | Elementen uit `index.html` en de regels uit `rules.js`. |
| `style.css` | Bepaalt de vormgeving van de pagina. | Wordt geladen door `index.html`. |
| `docs/specificatie.md` | Beschrijft het doel, de functies, de deadline-regels en wat niet bij de app hoort. | Geen andere projectbestanden. |
| `tests/rules.test.js` | Test de controles uit `rules.js` met Node.js. | `rules.js` en de ingebouwde Node.js-modules `node:assert/strict`, `node:fs`, `node:path`, `node:test` en `node:vm`. |
| `tests/storage.test.js` | Test dat `script.js` niet crasht bij beschadigde opgeslagen gegevens. | `script.js`, `rules.js` en de ingebouwde Node.js-modules `node:assert/strict`, `node:fs`, `node:path`, `node:test` en `node:vm`. |

## Bronnen

- `docs/specificatie.md`
- De projectbestanden en tests in deze repository


## Licentie

Dit project gebruikt de MIT-licentie. Zie `LICENSE`.

## AI-gebruik

GitHub Copilot in VS Code is gebruikt. Daarnaast hielp een andere AI-assistent mij met uitleg en met het schrijven van prompts en teksten.
