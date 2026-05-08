<template>
  <div>
    <div v-if="exceeded.length" class="alert-banner danger">
      {{ exceeded.join('  |  ') }}
    </div>

    <div class="safety-grid">
      <div class="card">
        <div class="card-title">Global Limits</div>
        <table class="limits-table">
          <tbody>
            <tr v-for="row in globalRows" :key="row.field">
              <td style="color:var(--muted)">{{ row.label }}</td>
              <td>
                <div class="limit-row">
                  <input v-model.number="globalInputs[row.field]" type="number" class="limit-inp" :placeholder="row.placeholder" min="0" />
                  <span class="limit-unit">{{ row.unit }}</span>
                </div>
              </td>
              <td>
                <button class="btn btn-primary btn-sm" @click="saveGlobal(row.field)">Save</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title">Current Safety Status</div>
        <div v-if="!hasGlobalLimits" class="empty">No global limits set yet.</div>
        <div v-else class="status-list">
          <div v-for="row in globalRows" :key="row.field" class="status-row">
            <span class="status-label">{{ row.label }}</span>
            <div class="status-vals">
              <span style="font-size:12px;color:var(--muted)">{{ row.liveDisplay }} / {{ row.limitDisplay }}</span>
              <span class="badge" :class="row.exceeded ? 'badge-danger' : 'badge-on'">
                <span class="dot"></span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  stripId: String,
  live: Object,
  safety: Object,
  outlets: Object,
})
const emit = defineEmits(['saveGlobal', 'saveOutlet'])

// 1. Static Configuration (Keep UI text separate from logic)
const FIELDS = [
  { field: 'voltage', label: 'Voltage', unit: 'V', placeholder: 'e.g. 240', decimals: 1 },
  { field: 'current', label: 'Current', unit: 'A', placeholder: 'e.g. 13',  decimals: 2 },
  { field: 'power',   label: 'Power',   unit: 'W', placeholder: 'e.g. 3000', decimals: 0 },
]

// 2. State & Live Calculations
const globalInputs = ref({ voltage: '', current: '', power: '' })

const liveValues = computed(() => ({
  voltage: props.live?.voltage ?? 0,
  current: props.live?.current ?? 0,
  power: (props.live?.voltage ?? 0) * (props.live?.current ?? 0)
}))

// 3. Sync inputs when safety props change
watch(() => props.safety?.global, (g) => {
  if (g) Object.assign(globalInputs.value, g)
}, { immediate: true })

// 4. Computed Rows for the UI
const globalRows = computed(() => {
  return FIELDS.map(f => {
    const liveVal = liveValues.value[f.field]
    const limitVal = props.safety?.global?.[f.field]
    const isExceeded = limitVal && liveVal >= limitVal

    return {
      ...f,
      exceeded: isExceeded,
      liveDisplay: liveVal > 0 ? `${liveVal.toFixed(f.decimals)} ${f.unit}` : '—',
      limitDisplay: limitVal ? `${limitVal} ${f.unit}` : '—'
    }
  })
})

const hasGlobalLimits = computed(() => Object.keys(props.safety?.global ?? {}).length > 0)
const exceeded = computed(() =>
  globalRows.value.filter(r => r.exceeded).map(r => `${r.liveDisplay} ${r.label} limit exceeded`)
)

function saveGlobal(field) {
  const val = parseFloat(globalInputs.value[field])
  if (val > 0) emit('saveGlobal', { [field]: val })
}
</script>
