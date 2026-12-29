# Specificatie: deadlineplanner

## Doel
Studenten houden taken en deadlines per vak bij.
Sterk punt: de deadline-regels.

## Functies
- Een taak met vak en deadline toevoegen.
- Taken bekijken, bewerken en verwijderen.
- Taken bewaren in de browser, ook na herladen.

## Deadline-regels
- Een lege taak wordt geweigerd. Spaties tellen ook als leeg: `"   "` is ongeldig.
- Een lege datum of een datum vóór vandaag wordt geweigerd. Vandaag is geldig.
- Een deadline van vandaag tot en met 3 dagen later is **DRINGEND**.
  - Vandaag, morgen en over 3 dagen: DRINGEND.
  - Over 4 dagen: niet DRINGEND.

## Niet in scope
Geen login, server of meldingen.
