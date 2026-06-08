<template>
  <div class="container">
    <h1>Анекдот дня</h1>
    
    <button class="joke-button" @click="getJoke">Новый анекдот</button>
    
    <div v-if="joke" class="joke-box">
      <p class="joke-question">{{ joke.setup }}</p>
      <p class="joke-answer">{{ joke.punchline }}</p>
    </div>
    
  </div>
</template>

<script setup>
import { useMainStore } from '../store/store'
import { computed, onMounted } from 'vue'

const store = useMainStore()
const joke = computed(() => store.joke)

const getJoke = () => {
  store.fetchJoke()
}

onMounted(() => {
  getJoke()
})
</script>