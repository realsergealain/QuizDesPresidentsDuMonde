<template>
  <section class="quiz">
    <QuizHeader :title="quiz.title" :score="score" />
    <QuizRules :minimum-score="quiz.minimum_score" />
    <Progress :current="progressValue" :max="questions.length" />

    <Transition name="quiz-step" mode="out-in">
      <QuestionCard
        v-if="!isFinished"
        :key="currentQuestion.question"
        :question="currentQuestion"
        :current="currentQuestionIndex + 1"
        :total="questions.length"
        :selected-answer="selectedAnswer"
        :is-locked="isAnswerLocked"
        @answer="selectAnswer"
      />

      <ResultCard
        v-else
        key="result"
        :has-passed="hasPassed"
        :success-message="quiz.success_message"
        :failure-message="quiz.failure_message"
        :score="score"
        :total-questions="questions.length"
        :correct-answers="correctAnswersCount"
        :wrong-answers="wrongAnswersCount"
        :accuracy="accuracy"
        :answer-history="answerHistory"
        @restart="restartQuiz"
      />
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useToast } from 'vue-toastification';
import type { AnswerRecord, QuizData, QuizQuestion } from '../types/quiz';
import Progress from './Progress.vue';
import QuestionCard from './QuestionCard.vue';
import QuizHeader from './QuizHeader.vue';
import QuizRules from './QuizRules.vue';
import ResultCard from './ResultCard.vue';

const props = defineProps<{
  quiz: QuizData;
}>();

const nextQuestionDelay = 1200;
const toast = useToast();
const questions = ref<QuizQuestion[]>(createPlayableQuestions());
const currentQuestionIndex = ref(0);
const selectedAnswer = ref<string | null>(null);
const answerHistory = ref<AnswerRecord[]>([]);
const isAnswerLocked = ref(false);

const isFinished = computed(() => currentQuestionIndex.value >= questions.value.length);
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value]);
const progressValue = computed(() => (isFinished.value ? questions.value.length : currentQuestionIndex.value + 1));
const correctAnswersCount = computed(() => answerHistory.value.filter((answer) => answer.isCorrect).length);
const wrongAnswersCount = computed(() => answerHistory.value.length - correctAnswersCount.value);

const score = computed(() => Math.max(0, correctAnswersCount.value - wrongAnswersCount.value));
const hasPassed = computed(() => score.value >= props.quiz.minimum_score);
const accuracy = computed(() => {
  if (answerHistory.value.length === 0) return 0;
  return Math.round((correctAnswersCount.value / answerHistory.value.length) * 100);
});

function selectAnswer(choice: string) {
  if (isAnswerLocked.value) return;

  const question = currentQuestion.value;
  const isCorrect = choice === question.correct_answer;

  selectedAnswer.value = choice;
  isAnswerLocked.value = true;
  answerHistory.value.push({
    question: question.question,
    selectedAnswer: choice,
    correctAnswer: question.correct_answer,
    explanation: question.explanation,
    isCorrect,
  });

  showAnswerToast(isCorrect, question.explanation);

  window.setTimeout(goToNextQuestion, nextQuestionDelay);
}

function goToNextQuestion() {
  currentQuestionIndex.value += 1;
  selectedAnswer.value = null;
  isAnswerLocked.value = false;
}

function restartQuiz() {
  questions.value = createPlayableQuestions();
  currentQuestionIndex.value = 0;
  selectedAnswer.value = null;
  answerHistory.value = [];
  isAnswerLocked.value = false;
  toast.clear();
}

function showAnswerToast(isCorrect: boolean, explanation: string) {
  toast.clear();

  if (isCorrect) {
    toast.success(`Bonne reponse. +1 point. ${explanation}`);
    return;
  }

  toast.error(`Mauvaise reponse. -1 point. ${explanation}`);
}

function createPlayableQuestions() {
  return props.quiz.questions.map((question) => ({
    ...question,
    choices: shuffle(question.choices),
  }));
}

function shuffle<T>(items: T[]) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}
</script>

<style scoped>
.quiz {
  display: grid;
  gap: 1rem;
  width: min(100%, 48rem);
  margin: 0 auto;
}

.quiz-step-enter-active,
.quiz-step-leave-active {
  transition:
    opacity 260ms ease,
    transform 260ms ease;
}

.quiz-step-enter-from {
  opacity: 0;
  transform: translateY(0.75rem);
}

.quiz-step-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}
</style>
