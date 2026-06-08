<template>
  <div class="feedback-container">
    <h1>Поделитесь впечатлениями</h1>
    
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label>Ваше имя:</label>
        <input v-model="form.name" type="text" required>
      </div>
      
      <div class="form-group">
        <label>Ваш отзыв:</label>
        <textarea v-model="form.feedback" required rows="5"></textarea>
      </div>
      
      <button type="submit" class="submit-button">Отправить отзыв</button>
    </form>
    
    <div v-if="store.feedbackSent" class="success-message">
      Спасибо за ваш отзыв
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '../store/store'

const store = useMainStore()

const form = ref({
  name: '',
  feedback: ''
})

const submitForm = async () => {
  await store.sendFeedback(form.value)
  alert('Отзыв отправлен успешно!') 
  form.value = { name: '', feedback: '' }
}
</script>