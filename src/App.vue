<template>
  <main class="app-shell">
    <Transition name="fade" mode="out-in">
      <section v-if="state === 'loading'" key="loading" class="status-panel">
        <span class="loader" aria-hidden="true"></span>
        <p>Chargement du quiz...</p>
      </section>

      <section v-else-if="state === 'error'" key="error" class="status-panel status-panel--error">
        <p>Erreur lors du chargement du quiz.</p>
        <button type="button" @click="loadQuiz">Reessayer</button>
      </section>

      <Quiz v-else-if="quiz" key="quiz" :quiz="quiz" />
    </Transition>
  </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { QuizData } from './types/quiz';
import Quiz from './components/Quiz.vue';

type LoadingState = 'loading' | 'loaded' | 'error';

const quiz = ref<QuizData | null>(null);
const state = ref<LoadingState>('loading');

const loadQuiz = async () => {
  state.value = 'loading';

  try {
    const response = await fetch('/quiz.json');

    if (!response.ok) {
      throw new Error('Impossible de contacter le serveur');
    }

    quiz.value = await response.json();
    state.value = 'loaded';
  } catch (error) {
    console.error('Error fetching quiz:', error);
    state.value = 'error';
  }
};

onMounted(loadQuiz);
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  padding: clamp(1rem, 4vw, 3rem);
  color: #202124;
  background: #fff;
  font-family:
    Roboto, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
}

.status-panel {
  display: grid;
  place-items: center;
  gap: 1rem;
  width: min(100%, 32rem);
  min-height: 18rem;
  margin: 3rem auto;
  border: 1px solid #dadce0;
  border-radius: 0.9rem;
  padding: 2rem;
  background: #fff;
  box-shadow: 0 1px 2px rgb(60 64 67 / 15%);
  text-align: center;
}

.status-panel--error {
  border-color: rgb(220 38 38 / 28%);
}

.loader {
  width: 2.5rem;
  height: 2.5rem;
  border: 0.25rem solid #e8f0fe;
  border-top-color: #1a73e8;
  border-radius: 999px;
  animation: spin 800ms linear infinite;
}

button {
  border: 0;
  border-radius: 999px;
  padding: 0.75rem 1rem;
  color: white;
  background: #1a73e8;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition:
    box-shadow 180ms ease,
    transform 180ms ease,
    background-color 180ms ease;
}

button:hover {
  background: #185abc;
  box-shadow: 0 8px 18px rgb(26 115 232 / 18%);
  transform: translateY(-1px);
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 220ms ease,
    transform 220ms ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(0.75rem);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
