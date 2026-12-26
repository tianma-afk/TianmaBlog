<script setup lang="ts">
defineProps<{ label?: string }>()
</script>

<template>
  <section class="z-field">
    <h2 class="z-field-label">
      <slot name="label">
        {{ label }}
      </slot>
    </h2>
    <div class="z-field-body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.z-field {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 1rem 1.5rem;
  margin: 2.8em 0.5rem 1em;
}

.z-field-label {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--c-text);
  text-align: end;
}

.z-field-body {
  min-width: 0;
}

@media (max-width: 768px) {
  .z-field {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
    margin: 2.2em 0 1em;
  }

  .z-field-label {
    text-align: start;
  }
}
</style>
