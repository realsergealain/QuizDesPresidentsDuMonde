<template>
  <div class="rules">
    <span>+1 bonne reponse</span>
    <span>-1 mauvaise reponse</span>
    <span>Minimum: {{ minimumScore }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  minimumScore: number;
}>();
</script>

<style scoped>
.rules {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  border: 1px solid #dadce0;
  border-radius: 0.9rem;
  padding: 0.75rem;
  background: #fff;
}

.rules span {
  border-radius: 999px;
  padding: 0.35rem 0.65rem;
  color: #3c4043;
  background: #f1f3f4;
  font-size: 0.9rem;
  font-weight: 600;
}
</style>
