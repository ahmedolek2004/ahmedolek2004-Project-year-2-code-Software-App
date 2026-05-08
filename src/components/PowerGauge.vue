<template>
  <div class="card gauge-card">
    <div class="card-title">Total Power</div>
    <div class="gauge-wrap">
      <canvas ref="canvas"></canvas>
      <div class="gauge-center">
        <div class="gauge-value">{{ power.toFixed(0) }}</div>
        <div class="gauge-unit">Watts</div>
      </div>
    </div>
    <div style="text-align:center;margin-top:8px">
      <span style="font-size:12px;color:var(--muted)">
        {{ pct.toFixed(0) }}% of {{ limit }} W limit
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { Chart, DoughnutController, ArcElement, Tooltip } from 'chart.js'

Chart.register(DoughnutController, ArcElement, Tooltip)

const props  = defineProps({ power: Number, limit: Number })
const canvas = ref(null)
let chart    = null

const pct  = computed(() => Math.min((props.power / props.limit) * 100, 100))
const used = computed(() => props.power)
const rest = computed(() => Math.max(props.limit - props.power, 0))

// Color transitions: teal → amber → red based on usage %
const barColor = computed(() => {
  if (pct.value >= 90) return '#ef4444'
  if (pct.value >= 70) return '#f59e0b'
  return '#2dd4bf'
})

function buildChart() {
  if (!canvas.value) return
  chart = new Chart(canvas.value, {
    type: 'doughnut',
    data: {
      datasets: [{
        data:            [used.value, rest.value],
        backgroundColor: [barColor.value, 'rgba(255,255,255,0.05)'],
        borderWidth:     0,
        hoverOffset:     0,
      }],
    },
    options: {
      cutout:    '72%',
      animation: { duration: 400 },
      plugins:   { legend: { display: false }, tooltip: { enabled: false } },
    },
  })
}

function updateChart() {
  if (!chart) return
  chart.data.datasets[0].data            = [used.value, rest.value]
  chart.data.datasets[0].backgroundColor = [barColor.value, 'rgba(255,255,255,0.05)']
  chart.update('none')
}

onMounted(buildChart)
onUnmounted(() => chart?.destroy())

watch([() => props.power, () => props.limit], updateChart)
</script>
