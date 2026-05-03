<template>
  <header class="quiz-header">
    <div>
      <p class="label">Apprendre les presidents</p>
      <h1>{{ title }}</h1>
    </div>

    <div class="score" aria-live="polite">
      <span>Score</span>
      <strong>{{ score }}</strong>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  score: number;
}>();
</script>

<style scoped>
.quiz-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.label {
  margin: 0 0 0.35rem;
  color: #5f6368;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-size: clamp(1.8rem, 5vw, 2.7rem);
  line-height: 1.05;
}

.score {
  display: grid;
  min-width: 5rem;
  border: 1px solid #dadce0;
  border-radius: 0.75rem;
  padding: 0.75rem;
  background: #fff;
  text-align: center;
}

.score span {
  color: #5f6368;
  font-size: 0.8rem;
}

.score strong {
  font-size: 1.8rem;
}

@media (max-width: 640px) {
  .quiz-header {
    flex-direction: column;
  }
}
</style>
