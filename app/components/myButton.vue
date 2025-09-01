<template>
  <button :disabled="isCounting" @click="startCountdown">{{ count }}</button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps({
  label: {
    type: Number,
    default: 0
  }
});
const emit = defineEmits(['limit']);
const count = ref(props.label);
const isCounting = ref(false);
let intervalId: ReturnType<typeof setInterval> | null = null;

function startCountdown() {
  if (isCounting.value || count.value <= 0) return;
  isCounting.value = true;
  intervalId = setInterval(() => {
    if (count.value > 0) {
      count.value--;
      if (count.value === 0) {
        emit('limit');
        stopCountdown();
      }
    }
  }, 1000);
}

function stopCountdown() {
  isCounting.value = false;
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
</script>


<style scoped>
button {
  background-color: blue;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: darkblue;
}

</style>