<template>
  <div class="login-page">
    <div class="login-box">
      <div class="login-logo">⚡</div>
      <h1 class="login-title">SmartStrip</h1>
      <p class="login-sub">Sign in with your strip credentials</p>

      <form @submit.prevent="submit">
        <div class="field">
          <label>Strip ID</label>
          <input v-model="id" placeholder="e.g. strip001" autocomplete="username" required />
        </div>
        <div class="field">
          <label>Password</label>
          <input type="password" v-model="pass" placeholder="Password" autocomplete="current-password" required />
        </div>
        <p v-if="error" class="error-msg">{{ error }}</p>
        <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
          <span v-if="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
          {{ loading ? 'Signing in…' : 'Sign In' }}
        </button>
      </form>

      <p style="margin-top:16px;font-size:11px;color:var(--faint);text-align:center">
        Strip ID and password are set on the ESP32 during first boot.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { login } from '../firebase.js'

const id      = ref('')
const pass    = ref('')
const error   = ref('')
const loading = ref(false)

async function submit() {
  error.value   = ''
  loading.value = true
  try {
    await login(id.value.trim(), pass.value)
    // App.vue auth listener handles redirect automatically
  } catch (err) {
    const known = ['auth/invalid-credential', 'auth/user-not-found', 'auth/wrong-password']
    error.value = known.includes(err.code) ? 'Wrong Strip ID or password.' : 'Login failed. Check connection.'
  } finally {
    loading.value = false
  }
}
</script>
