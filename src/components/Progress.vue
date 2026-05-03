<template>
  <div class="progress-card" aria-live="polite">
    <div class="progress-meta">
      <span>Question {{ current }} / {{ max }}</span>
      <span>{{ percent }}%</span>
    </div>

    <div class="progress-track" role="progressbar" :aria-valuenow="current" :aria-valuemin="0" :aria-valuemax="max">
      <span class="progress-fill" :style="{ width: `${percent}%` }"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  current: number;
  max: number;
}>();

const percent = computed(() => {
  if (props.max === 0) return 0;
  return Math.round((props.current / props.max) * 100);
});
</script>

<style scoped>
.progress-card {
  display: grid;
  gap: 0.5rem;
  border: 1px solid #dadce0;
  border-radius: 0.9rem;
  padding: 0.85rem;
  background: #fff;
  box-shadow: 0 1px 2px rgb(60 64 67 / 15%);
}

.progress-meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: #5f6368;
  font-size: 0.9rem;
  font-weight: 800;
}

.progress-track {
  height: 0.55rem;
  overflow: hidden;
  border-radius: 999px;
  background: #e8eaed;
}

.progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: #1a73e8;
  transition: width 260ms ease;
}
</style>
