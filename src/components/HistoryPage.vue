<template>
  <div>
    <div v-if="months.length > 0" class="card">
      <div class="card-title">All Months</div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Energy (kWh)</th>
              <th>Cost ($)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in months" :key="m">
              <td>{{ fmtMonth(m) }}</td>
              <td style="color:var(--accent)">
                {{ (monthly[m]?.kwh_total ?? 0).toFixed(4) }}
              </td>
              <td style="color:var(--amber)">
                ${{ (monthly[m]?.cost ?? 0).toFixed(4) }}
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td>Total</td>
              <td style="color:var(--accent)">{{ totalKwh.toFixed(4) }}</td>
              <td style="color:var(--amber)">${{ totalCost.toFixed(4) }}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <div v-else-if="loading" class="empty">
      <div class="spinner"></div>
    </div>

    <div v-else class="empty">
      No history data found for this device.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { listenHistory } from '../firebase.js'

const props = defineProps({ stripId: String })

const monthly = ref({})
const loading = ref(true)
let unsub     = null

// Subscribe to monthly data when strip ID is available
watch(() => props.stripId, id => {
  if (unsub) unsub()
  if (!id) {
    loading.value = false
    return
  }

  loading.value = true
  unsub = listenHistory(id, data => {
    monthly.value = data ?? {}
    loading.value = false
  })
}, { immediate: true })

onUnmounted(() => {
  unsub?.()
})

const months    = computed(() => Object.keys(monthly.value).sort().reverse())
const totalKwh  = computed(() => Object.values(monthly.value).reduce((s, v) => s + (v.kwh_total ?? 0), 0))
const totalCost = computed(() => Object.values(monthly.value).reduce((s, v) => s + (v.cost ?? 0), 0))

function fmtMonth(key) {
  if (!key) return ''
  const [y, m] = key.split('-')
  return new Date(+y, +m - 1).toLocaleString('default', { month: 'long', year: 'numeric' })
}
</script>
