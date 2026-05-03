<template>
  <article class="card result">
    <p class="label">Resultat</p>
    <h2>{{ hasPassed ? successMessage : failureMessage }}</h2>

    <div class="final-score">
      <strong>{{ score }}</strong>
      <span>/ {{ totalQuestions }}</span>
    </div>

    <div class="summary">
      <span>{{ correctAnswers }} bonnes</span>
      <span>{{ wrongAnswers }} mauvaises</span>
      <span>{{ accuracy }}% de reussite</span>
    </div>

    <section class="review">
      <h3>Correction</h3>
      <ul>
        <li v-for="answer in answerHistory" :key="answer.question">
          <strong>{{ answer.question }}</strong>
          <p>Ta reponse: {{ answer.selectedAnswer }}</p>
          <p>Bonne reponse: {{ answer.correctAnswer }}</p>
          <small>{{ answer.explanation }}</small>
        </li>
      </ul>
    </section>

    <button class="restart" type="button" @click="$emit('restart')">Recommencer</button>
  </article>
</template>

<script setup lang="ts">
import type { AnswerRecord } from '../types/quiz';

defineProps<{
  hasPassed: boolean;
  successMessage: string;
  failureMessage: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracy: number;
  answerHistory: AnswerRecord[];
}>();

defineEmits<{
  restart: [];
}>();
</script>

<style scoped>
.card {
  min-height: 24rem;
  border: 1px solid #dadce0;
  border-radius: 0.9rem;
  padding: clamp(1rem, 4vw, 1.5rem);
  background: #fff;
  box-shadow: 0 1px 2px rgb(60 64 67 / 15%);
}

.result {
  display: grid;
  gap: 1rem;
}

.label {
  margin: 0;
  color: #5f6368;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
}

h2,
h3,
p {
  margin-top: 0;
}

h2 {
  margin-bottom: 0;
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  line-height: 1.25;
}

.final-score {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.final-score strong {
  font-size: 3rem;
}

.final-score span {
  color: #5f6368;
  font-weight: 700;
}

.summary {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.summary span {
  border-radius: 999px;
  padding: 0.35rem 0.65rem;
  color: #3c4043;
  background: #f1f3f4;
  font-size: 0.9rem;
  font-weight: 600;
}

.review {
  border-top: 1px solid #dadce0;
  padding-top: 1rem;
}

.review ul {
  display: grid;
  gap: 0.75rem;
  max-height: 20rem;
  margin: 0;
  padding: 0;
  overflow: auto;
  list-style: none;
}

.review li {
  border-radius: 0.75rem;
  padding: 0.85rem;
  background: #f8fafd;
}

.review p {
  margin: 0.35rem 0 0;
  color: #3c4043;
}

.review small {
  display: block;
  margin-top: 0.35rem;
  color: #5f6368;
}

.restart {
  justify-self: start;
  border: 1px solid transparent;
  border-radius: 0.65rem;
  padding: 0.85rem 1rem;
  color: white;
  background: #1a73e8;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    transform 160ms ease;
}

.restart:hover {
  background: #185abc;
  transform: translateY(-1px);
}
</style>
