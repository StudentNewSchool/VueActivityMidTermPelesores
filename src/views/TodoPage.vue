<template>
  <div class="page">
    <h2>Todo Search</h2>

    <form @submit.prevent="fetchTodo">
      <label for="todoId">Enter Todo ID:</label>
      <input type="number" v-model="todoId" required />
      <button type="submit">Search</button>
    </form>

    <div v-if="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    </div>

    <div v-if="todo">
      <h3>Todo Result:</h3>
      <p><strong>Title:</strong> {{ todo.title }}</p>
      <p><strong>Completed:</strong> {{ todo.completed ? 'Yes' : 'No' }}</p>
    </div>

</template>

<script setup>
import { ref, onMounted } from 'vue'

const todoId = ref('')
const todo = ref(null)
const loading = ref(false)
const error = ref('')

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const fetchTodo = async () => {
  loading.value = true
  error.value = ''
  todo.value = null

  try {
    await delay(1000)
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId.value}`)
    if (!response.ok) {
      throw new Error('Todo not found')
    }
    const data = await response.json()
    todo.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}


onMounted(() => {
  console.log('Component mounted')
})
</script>


<style scoped>
.page {
  padding: 2rem;
}
form {
  margin-bottom: 1rem;
}
.error {
  color: red;
  margin-top: 1rem;
}

</style>