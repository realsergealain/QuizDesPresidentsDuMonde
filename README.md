# Quiz des presidents du monde

Application de quiz construite avec Vue 3, TypeScript et Vite. Le but est d'apprendre a reconnaitre les presidents actuels de plusieurs pays du monde.

## Fonctionnalites

- Quiz de 10 questions sur les presidents dans le monde.
- Questions chargees depuis `public/quiz.json`.
- Reponses melangees aleatoirement a chaque nouvelle partie.
- Score en temps reel.
- Systeme de points :
  - bonne reponse : `+1`
  - mauvaise reponse : `-1`
  - score minimum requis : defini dans `quiz.json`
- Progression visible question par question.
- Messages flash avec `vue-toastification` :
  - toast de succes pour une bonne reponse
  - toast d'erreur pour une mauvaise reponse
- Transition fluide entre les questions.
- Ecran de resultat final.
- Correction complete a la fin :
  - reponse choisie
  - bonne reponse
  - explication
- Bouton pour recommencer le quiz.
- Interface simple, claire et responsive.

## Structure du projet

```txt
src/
  App.vue
  main.ts
  style.css
  components/
    Progress.vue
    QuestionCard.vue
    Quiz.vue
    QuizHeader.vue
    QuizRules.vue
    ResultCard.vue
  types/
    quiz.ts
public/
  quiz.json
```

## Role des composants

- `App.vue` : charge le fichier `quiz.json` et gere les etats loading/error.
- `Quiz.vue` : contient la logique principale du quiz.
- `QuizHeader.vue` : affiche le titre et le score.
- `QuizRules.vue` : affiche les regles de points.
- `Progress.vue` : affiche la progression du quiz.
- `QuestionCard.vue` : affiche une question et ses reponses.
- `ResultCard.vue` : affiche le score final et la correction.
- `types/quiz.ts` : centralise les types TypeScript du quiz.

## Donnees du quiz

Les questions sont dans `public/quiz.json`.

Chaque question contient :

```json
{
  "question": "Qui est le president de la France ?",
  "category": "Europe",
  "difficulty": "Facile",
  "choices": ["Emmanuel Macron", "Gabriel Attal", "Francois Hollande", "Nicolas Sarkozy"],
  "correct_answer": "Emmanuel Macron",
  "explanation": "Emmanuel Macron est president de la Republique francaise et a ete reelu en 2022."
}
```

## Commandes

Installer les dependances :

```bash
pnpm install
```

Lancer le serveur de developpement :

```bash
pnpm dev
```

Verifier TypeScript et construire l'application :

```bash
pnpm build
```

Previsualiser la version de production :

```bash
pnpm preview
```

## Technologies utilisees

- Vue 3
- TypeScript
- Vite
- vue-toastification
- pnpm
