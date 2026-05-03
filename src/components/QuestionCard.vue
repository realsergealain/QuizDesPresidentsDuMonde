<template>
  <article class="card">
    <div class="meta">
      <span>{{ question.category }}</span>
      <span>{{ question.difficulty }}</span>
      <span>Question {{ current }} / {{ total }}</span>
    </div>

    <h2>{{ question.question }}</h2>

    <div class="answers">
      <button
        v-for="choice in question.choices"
        :key="choice"
        class="answer"
        :class="getAnswerClass(choice)"
        type="button"
        :disabled="isLocked"
        @click="$emit('answer', choice)"
      >
        {{ choice }}
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { QuizQuestion } from '../types/quiz';

const props = defineProps<{
  question: QuizQuestion;
  current: number;
  total: number;
  selectedAnswer: string | null;
  isLocked: boolean;
}>();

defineEmits<{
  answer: [choice: string];
}>();

function getAnswerClass(choice: string) {
  if (!props.selectedAnswer) return '';

  if (choice === props.question.correct_answer) return 'correct';
  if (choice === props.selectedAnswer) return 'incorrect';

  return 'muted';
}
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

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.meta span {
  border-radius: 999px;
  padding: 0.35rem 0.65rem;
  color: #3c4043;
  background: #f1f3f4;
  font-size: 0.9rem;
  font-weight: 600;
}

h2 {
  margin: 0 0 1.25rem;
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  line-height: 1.25;
}

.answers {
  display: grid;
  gap: 0.75rem;
}

.answer {
  border: 1px solid #dadce0;
  border-radius: 0.65rem;
  padding: 0.85rem 1rem;
  color: #202124;
  background: #fff;
  font: inherit;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    opacity 160ms ease,
    transform 160ms ease;
}

.answer:not(:disabled):hover {
  border-color: #1a73e8;
  background: #f8fbff;
  transform: translateY(-1px);
}

.answer:focus-visible {
  outline: 3px solid rgb(26 115 232 / 22%);
  outline-offset: 2px;
}

.answer.correct {
  border-color: #188038;
  color: #137333;
  background: #e6f4ea;
}

.answer.incorrect {
  border-color: #d93025;
  color: #a50e0e;
  background: #fce8e6;
}

.answer.muted {
  opacity: 0.55;
}
</style>
