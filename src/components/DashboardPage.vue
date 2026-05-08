<template>
  <div>
    <!-- Warning banner when a global limit is exceeded -->
    <div v-if="globalAlert" class="alert-banner" :class="globalAlert.level">
      {{ globalAlert.message }}
    </div>

    <!-- Row 1: Gauge | Cost | Live stats -->
    <div class="grid grid-3" style="margin-bottom:16px">
      <PowerGauge :power="power" :limit="safety?.global?.power || 3000" />

      <!-- Cost card -->
      <div class="card">
        <div class="card-title">Cost Overview</div>
        <div class="cost-big">${{ costPerHour.toFixed(4) }}</div>
        <div class="cost-sub">estimated per hour</div>
        <div class="cost-grid">
          <div class="cost-item">
            <div class="val" style="color:var(--amber)">${{ dailyCost.toFixed(2) }}</div>
            <div class="lbl">Daily estimate</div>
          </div>
          <div class="cost-item">
            <div class="val">{{ onCount }} / 8</div>
            <div class="lbl">Outlets active</div>
          </div>
        </div>
        <div class="rate-row">
          <span class="rate-lbl">Rate:</span>
          <template v-if="editRate">
            <input v-model.number="rateInput" type="number" step="0.001" min="0" class="rate-inp" @keydown.enter="saveRateVal" @keydown.escape="editRate = false" autofocus />
            <button class="btn btn-primary btn-sm" @click="saveRateVal">Save</button>
            <button class="btn btn-ghost btn-sm" @click="editRate = false">Cancel</button>
          </template>
          <template v-else>
            <span class="rate-val">${{ (config?.rate ?? 0.12).toFixed(3) }}/kWh</span>
            <button class="btn btn-ghost btn-sm" @click="openRateEdit">Edit</button>
          </template>
        </div>
      </div>

      <!-- Live readings -->
      <div class="card">
        <div class="card-title">Live Readings</div>
        <div class="stats-row">
          <div class="stat-tile">
            <div class="stat-val" :style="{ color: voltWarn ? 'var(--red)' : 'var(--accent)' }">
              {{ voltage > 0 ? voltage.toFixed(1) : '—' }}
            </div>
            <div class="stat-lbl">Voltage (V)</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val" :style="{ color: currWarn ? 'var(--red)' : 'var(--text)' }">
              {{ current.toFixed(2) }}
            </div>
            <div class="stat-lbl">Current (A)</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val" :style="{ color: powWarn ? 'var(--red)' : 'var(--purple)' }">
              {{ power.toFixed(0) }}
            </div>
            <div class="stat-lbl">Power (W)</div>
          </div>
        </div>
        <div style="margin-top:14px;font-size:11px;color:var(--faint)">
          Updated: {{ updated }}
        </div>
      </div>
    </div>

    <!-- Row 2: Outlets (wide) -->
    <OutletsPanel
      :outlets="outlets"
      :live="live"
      :safety="safety"
      @toggle="(i, on) => $emit('toggle', i, on)"
      @rename="(i, name) => $emit('rename', i, name)"
      @setAll="(on) => $emit('setAll', on)"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import PowerGauge   from './PowerGauge.vue'
import OutletsPanel from './OutletsPanel.vue'

const props = defineProps({
  outlets: Object,
  live:    Object,
  config:  Object,
  safety:  Object,
  period:  String,
})

const emit = defineEmits(['toggle', 'rename', 'setAll', 'saveRate'])

// Computed values from live sensor data
const voltage = computed(() => props.live?.voltage ?? 0)
const current = computed(() => props.live?.current ?? 0)
const power   = computed(() => voltage.value * current.value)
const rate    = computed(() => props.config?.rate ?? 0.12)
const costPerHour = computed(() => (power.value / 1000) * rate.value)
const dailyCost   = computed(() => costPerHour.value * 24)
const onCount     = computed(() => Object.values(props.outlets ?? {}).filter(o => o?.on).length)

const updated = computed(() => {
  if (!props.live?.ts) return '—'
  return new Date(props.live.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
})

// Warning checks against global safety limits
const g        = computed(() => props.safety?.global ?? {})
const voltWarn = computed(() => g.value.voltage && voltage.value >= g.value.voltage)
const currWarn = computed(() => g.value.current && current.value >= g.value.current)
const powWarn  = computed(() => g.value.power   && power.value   >= g.value.power)

const globalAlert = computed(() => {
  const msgs = []
  if (voltWarn.value) msgs.push(`Voltage ${voltage.value.toFixed(1)} V exceeds ${g.value.voltage} V limit`)
  if (currWarn.value) msgs.push(`Current ${current.value.toFixed(2)} A exceeds ${g.value.current} A limit`)
  if (powWarn.value)  msgs.push(`Power ${power.value.toFixed(0)} W exceeds ${g.value.power} W limit`)
  if (!msgs.length) return null
  return { level: 'danger', message: msgs.join('  |  ') }
})

// Rate editor local state
const editRate  = ref(false)
const rateInput = ref(0)

function openRateEdit() {
  rateInput.value = props.config?.rate ?? 0.12
  editRate.value  = true
}

function saveRateVal() {
  if (rateInput.value > 0) emit('saveRate', rateInput.value)
  editRate.value = false
}
</script>
