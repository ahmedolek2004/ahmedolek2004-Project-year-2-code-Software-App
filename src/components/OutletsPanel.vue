<template>
  <div class="card">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <div class="card-title" style="margin-bottom:0">Active Outlets</div>
      <div class="outlets-controls">
        <button class="btn btn-primary btn-sm" @click="$emit('setAll', true)">All ON</button>
        <button class="btn btn-ghost btn-sm"   @click="$emit('setAll', false)">All OFF</button>
      </div>
    </div>

    <div class="outlet-list">
      <div
        v-for="i in 8"
        :key="i - 1"
        class="outlet-row"
        :class="{ 'on': isOn(i - 1) }"
      >
        <div class="outlet-name-col">
          <template v-if="editing === i - 1">
            <div class="rename-form">
              <input
                v-model="nameVal"
                @keydown.enter="saveRename(i - 1)"
                @keydown.escape="editing = null"
                maxlength="18"
                autofocus
              />
              <button class="icon-btn" @click="saveRename(i - 1)">✓</button>
              <button class="icon-btn" @click="editing = null">✕</button>
            </div>
          </template>
          <template v-else>
            <div class="outlet-name" @dblclick="startEdit(i - 1)">{{ getName(i - 1) }}</div>
            <div class="outlet-num">Outlet #{{ i }} — double-click to rename</div>
          </template>
        </div>

        <div style="display: flex; align-items: center; gap: 12px;">
          <label class="toggle">
            <input type="checkbox" :checked="isOn(i - 1)" @change="e => $emit('toggle', i - 1, e.target.checked)" />
            <span class="toggle-track"></span>
          </label>

          <span class="badge" :class="isOn(i - 1) ? 'badge-on' : 'badge-off'">
            <span class="dot"></span>
            {{ isOn(i - 1) ? 'ON' : 'OFF' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  outlets: Object,
  live:    Object,
  // safety: Object // Included but no longer used for UI alerts
})

const emit = defineEmits(['toggle', 'rename', 'setAll'])

const editing = ref(null)
const nameVal = ref('')

function isOn(i)    { return props.outlets?.[i]?.on   ?? false }
function getName(i) { return props.outlets?.[i]?.name ?? `Outlet ${i + 1}` }

function startEdit(i) {
  editing.value = i
  nameVal.value = getName(i)
}

function saveRename(i) {
  emit('rename', i, nameVal.value)
  editing.value = null
}
</script>
