# Portfolio — Ibrahim Konaté

Portfolio de développeur full stack, en français et en anglais.

Tout tient sur un seul écran : un panneau de verre dépoli, piloté au clavier comme un lanceur d'applications, posé sur des lumières qui prennent les vraies couleurs du projet sélectionné.

- **Projets** : Kairos, Spot, Trame et Motif, avec captures, points clés, stack et liens GitHub.
- **Parcours** : une frise de 2021 à aujourd'hui, formation et expérience sur deux pistes, au mois près.
- **À propos** : présentation, centres d'intérêt, stack et activité GitHub.

## Stack

Next.js 16 (App Router, pages statiques), React 19, TypeScript. Aucune bibliothèque d'interface : CSS écrit à la main (`app/globals.css`), polices Host Grotesk et Martian Mono servies par `next/font`.

## Développer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run typecheck
```

`/` redirige vers `/en` si le navigateur demande l'anglais, sinon vers `/fr`.

## Modifier le contenu

Tout le contenu est dans `lib/content.ts`, en français et en anglais :

- `PROJECTS` : projets, captures (dans `public/projets/`), couleurs, liens ;
- `PATH` : étapes du parcours (dates au format `AAAA-MM`, `to: null` pour une étape en cours) ;
- `UI` : textes de l'interface ;
- `CV_PATH` : chemin d'un CV dans `public/` (le bouton CV n'apparaît que s'il est renseigné).

## Accessibilité

Navigation complète au clavier (`/` pour rechercher, flèches, Entrée, Échap), focus visible, contrastes AA mesurés, et `prefers-reduced-motion` respecté : l'animation de lancement, la dérive des lumières et l'inclinaison du verre sont alors désactivées.
