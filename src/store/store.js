import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    joke: null,
    loading: false,
    feedbackSent: false,
    error: null
  }),

  actions: {
    async fetchJoke() {
      this.loading = true
      this.error = null

      try {
        const response = await fetch('https://official-joke-api.appspot.com/jokes/random')
        const data = await response.json()
        this.joke = data
        console.log('Шутка получена:', this.joke)
      } catch (err) {
        this.error = 'Ошибка загрузки шутки'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async sendFeedback(formData) {
      this.loading = true
      this.error = null

      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          body: JSON.stringify({
            title: formData.name,
            body: formData.feedback,
            userId: 1
          }),
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          }
        })

        const result = await response.json()
        console.log('Отзыв отправлен:', result)
        this.feedbackSent = true

        setTimeout(() => {
          this.feedbackSent = false
        }, 3000)

      } catch (err) {
        this.error = 'Ошибка отправки отзыва'
        console.error(err)
      } finally {
        this.loading = false
      }
    }
  }
})