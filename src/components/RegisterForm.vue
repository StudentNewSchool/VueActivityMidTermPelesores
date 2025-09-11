<template>
  <form @submit.prevent="handleSubmit" class="register-form">
    <h2>Register</h2>

    <div>
      <label for="name">Full Name:</label>
      <input placeholder="Enter Your Name:" v-model="form.name" type="text" id="name" required />
    </div>

    <div>
      <label for="email">Email:</label>
      <input placeholder="Enter Your Email:" v-model="form.email" type="email" id="email" required />
    </div>

    <div>
      <label for="gender">Gender:</label>
      <select v-model="form.gender" id="gender" required>
        <option disabled value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
    </div>

    <div>
      <label for="password">Password:</label>
      <input placeholder="Enter Your Password" v-model="form.password" type="password" id="password" required />
    </div>

    <div>
      <input type="checkbox" id="agree" v-model="form.agree" required />
      <label for="agree">I agree to the terms and conditions</label>
    </div>

    <button type="submit">Register</button>
  </form>

  <div v-if="submitted">
    <p>✅ Registration submitted!</p>
    <p><strong>Name:</strong> {{ form.name }}</p>
    <p><strong>Email:</strong> {{ form.email }}</p>
    <p><strong>Gender:</strong> {{ form.gender }}</p>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  gender: '',
  password: '',
  agree: false,
})

const submitted = ref(false)

function handleSubmit() {
  if (!form.agree) {
    alert('You must agree to the terms and conditions.')
    return
  }
  alert('Form submitted!')
  submitted.value = true
}
</script>

<style scoped>
.register-form {
  max-width: 400px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.register-form h2 {
  text-align: center;
}

.register-form div {
  margin-bottom: 12px;
}

.register-form label {
  display: flex;
  margin-bottom: 4px;
}

.register-form input,
.register-form select {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

.register-form button {
  width: 100%;
  padding: 10px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}


.register-form input[type="checkbox"] {
  margin-right: 8px;
}
</style>
