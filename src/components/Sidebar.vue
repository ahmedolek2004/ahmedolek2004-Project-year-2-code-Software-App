<template>
  <aside class="sidebar">
    <div class="sidebar-brand">
      <div class="brand-name">PlanB</div>
      <div class="brand-sub">SMARTSTRIP</div>
    </div>

    <nav class="sidebar-nav">
      <button
        v-for="item in navItems"
        :key="item.page"
        class="nav-item"
        :class="{ active: page === item.page }"
        @click="$emit('navigate', item.page)"
      >
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path :d="item.icon" />
        </svg>
        {{ item.label }}
      </button>
    </nav>

    <div class="sidebar-footer">
      <div style="font-size:11px;color:var(--faint);margin-bottom:10px;padding:0 4px">
        {{ stripId ? '#' + stripId : '' }}
      </div>
      <button class="nav-item" @click="$emit('logout')">
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
        </svg>
        Sign Out
      </button>
    </div>
  </aside>
</template>

<script setup>
defineProps({ page: String, stripId: String })
defineEmits(['navigate', 'logout'])

const navItems = [
  {
    page: 'dashboard',
    label: 'Dashboard',
    icon: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  },
  {
    page: 'history',
    label: 'History',
    icon: 'M18 20V10M12 20V4M6 20v-6',
  },
  {
    page: 'safety',
    label: 'Safety',
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
  // --- الصفحات الجديدة المضافة ---
  {
    page: 'about',
    label: 'About Project',
    icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', 
  },
  {
    page: 'contact',
    label: 'Contact Us',
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
]
</script>
