<template>
  <nav class="navbar">
    <RouterLink to="/">Деревья</RouterLink>
    <RouterLink to="/joke">Шутка дня</RouterLink>
    <RouterLink to="/feedback">Отзыв</RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>