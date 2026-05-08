<template>
  <!-- Loading -->
  <div v-if="user === undefined" class="loading-page">
    <div class="spinner"></div>
  </div>

  <!-- Login -->
  <LoginPage v-else-if="user === null" />

  <!-- App -->
  <div v-else class="app-shell">

    <!-- Mobile overlay -->
    <div v-if="sidebarOpen" class="sidebar-overlay" @click="sidebarOpen = false"></div>

    <!-- Sidebar -->
    <Sidebar
      :page="page"
      :stripId="stripId"
      :class="{ open: sidebarOpen }"
      @navigate="go"
      @logout="handleLogout"
    />

    <!-- Main -->
    <div class="main">

      <!-- Top bar -->
      <div class="topbar">
        <div class="topbar-left">
          <button class="hamburger" @click="sidebarOpen = !sidebarOpen">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      <!-- Page content -->
      <div class="content">
        <DashboardPage
          v-if="page === 'dashboard'"
          :outlets="outlets"
          :live="live"
          :config="config"
          :safety="safety"
          :period="period"
          @toggle="(i, on) => toggleOutlet(stripId, i, on)"
          @rename="(i, name) => renameOutlet(stripId, i, name)"
          @setAll="(on) => setAllOutlets(stripId, on)"
          @saveRate="(rate) => saveRate(stripId, rate)"
        />
        <HistoryPage
          v-else-if="page === 'history'"
          :stripId="stripId"
        />
        <SafetyPage
          v-else-if="page === 'safety'"
          :stripId="stripId"
          :live="live"
          :safety="safety"
          :outlets="outlets"
          @saveGlobal="(limits) => saveGlobalLimits(stripId, limits)"
        />
        <AboutPage
          v-else-if="page === 'about'"
        />
        <ContactPage
          v-else-if="page === 'contact'"
        />
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import {
  onAuthChange, logout,
  toggleOutlet, renameOutlet, setAllOutlets,
  listenOutlets, listenRealtime, listenConfig, listenSafety,
  saveRate, saveGlobalLimits,
} from './firebase.js'

import LoginPage     from './components/LoginPage.vue'
import Sidebar       from './components/Sidebar.vue'
import DashboardPage from './components/DashboardPage.vue'
import HistoryPage   from './components/HistoryPage.vue'
import SafetyPage    from './components/SafetyPage.vue'
import AboutPage    from './components/AboutPage.vue'
import ContactPage    from './components/ContactPage.vue'

// ── Auth state ──────────────────────────────────────────────────
const user    = ref(undefined)   // undefined = loading, null = logged out, object = logged in
const stripId = ref(null)

onAuthChange(u => {
  user.value    = u ?? null
  stripId.value = u ? u.email.split('@')[0] : null
})

async function handleLogout() {
  await logout()
}

// ── Navigation ──────────────────────────────────────────────────
const page         = ref('dashboard')
const sidebarOpen  = ref(false)

function go(p) {
  page.value        = p
  sidebarOpen.value = false
}

// ── Live data from Firebase ──────────────────────────────────────
const outlets = ref({})
const live    = ref(null)    // { voltage, current, ts }
const config  = ref({ rate: 0.12 })
const safety  = ref({})

let unsubs = []

// Subscribe when strip ID becomes available, unsubscribe when it changes
watch(stripId, (id) => {
  unsubs.forEach(u => u())
  unsubs = []
  if (!id) return
  unsubs.push(
    listenOutlets(id,  data => outlets.value = data ?? {}),
    listenRealtime(id, data => live.value    = data),
    listenConfig(id,   data => { if (data) config.value = data }),
    listenSafety(id,   data => safety.value  = data ?? {}),
  )
}, { immediate: true })

onUnmounted(() => unsubs.forEach(u => u()))
</script>
